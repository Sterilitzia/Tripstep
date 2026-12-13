"""An incremental, optional planning layer around the unchanged travel tools.

The caller carries explicit constraint memory between tasks. Rules make a plan
without an LLM; only /check calls maps. A checked estimate is neither a booking
nor a guarantee of future traffic, restaurant availability, or opening hours.
"""
from concurrent.futures import ThreadPoolExecutor, TimeoutError as FutureTimeout
from datetime import date, datetime, timedelta, timezone
import hashlib
import importlib
import json
import math
import re
import threading
import time

from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel, Field
from urllib.parse import urlsplit
from .config import settings


def _guard_origin(request: Request):
    """Protect only this additive router; leave collaborator middleware intact."""
    if request.headers.get("sec-fetch-site", "").lower() == "cross-site":
        raise HTTPException(403, detail="cross_origin_request")
    origin = request.headers.get("origin")
    if not origin:
        return
    try:
        parsed = urlsplit(origin)
        allowed = (
            parsed.scheme == request.url.scheme
            and parsed.netloc.lower() == request.url.netloc.lower()
            and parsed.path in {"", "/"}
            and not parsed.query and not parsed.fragment
            and parsed.username is None and parsed.password is None
        )
    except ValueError:
        allowed = False
    if not allowed:
        raise HTTPException(403, detail="cross_origin_request")


router = APIRouter(prefix="/api/trip-agent", tags=["trip-agent"], dependencies=[Depends(_guard_origin)])
CHINA_TIME = timezone(timedelta(hours=8))
TOOL_TIMEOUT_SECONDS = 10
CHECK_TIMEOUT_SECONDS = 45
MAX_TOOL_CALLS = 11
_pool = ThreadPoolExecutor(max_workers=4, thread_name_prefix="tripstep-maps")
_tool_slots = threading.BoundedSemaphore(8)
_REQUIRED = ("date", "people", "city", "origin", "destination", "arrival_time", "departure_time")
_QUESTIONS = {
    "date": "哪一天出行？", "people": "一共几个人？", "city": "在哪个城市？",
    "origin": "从哪里出发？", "destination": "最终要到哪里？",
    "arrival_time": "最晚几点到达？", "departure_time": "计划几点出发？",
}
_MEMORY_KEYS = ("date", "people", "city", "budget_cny", "transport")
_LABELS = {"date":"日期", "people":"人数", "city":"城市", "origin":"出发地", "destination":"目的地", "arrival_time":"到达时间", "departure_time":"出发时间"}


class AgentRequest(BaseModel):
    goal: str = Field(min_length=1, max_length=2000)
    constraints: dict = Field(default_factory=dict)
    parse_goal: bool = True


class CheckRequest(AgentRequest):
    parse_goal: bool = False


def _now():
    return datetime.now(CHINA_TIME)


def _backend():
    # The collaborator's final app has no classic package. These adapters call
    # its public map helpers without duplicating HTTP, retry or cache logic.
    return _LiveMapAdapter()


def _live():
    return importlib.import_module(f"{__package__}.live")


def _location(point):
    return f"{point['lon']:.6f},{point['lat']:.6f}"


def _compact_name(value):
    value=str(value or "").lower().replace("国际", "").replace("international", "")
    value=re.sub(r"(?:terminal\s*|t\s*)([1-9])|([1-9])\s*号?航站楼",lambda m:"terminal"+(m[1] or m[2]),value)
    return re.sub(r"[\W_]+", "", value)


def _convert_place(value,city=""):
    if not isinstance(value,dict) or not isinstance(value.get("location"),str):
        return None
    try:
        lon,lat=(float(part) for part in value["location"].split(","))
    except (ValueError,TypeError):
        return None
    result={**value,"lon":lon,"lat":lat,"city":value.get("city") or city,
            "formatted_address":value.get("name") or value.get("address") or ""}
    return result if _valid_place(result) else None


def _same_city(left,right):
    aliases={"shanghai":"上海","beijing":"北京","guangzhou":"广州","shenzhen":"深圳","hangzhou":"杭州",
             "nanjing":"南京","chengdu":"成都","chongqing":"重庆","wuhan":"武汉","tianjin":"天津","suzhou":"苏州"}
    def normalise(value):
        name=str(value or "").strip().lower().removesuffix("市")
        return aliases.get(name,name)
    return normalise(left)==normalise(right)


class _LiveMapAdapter:
    def amap_search_place(self,keywords,city=None):
        result=_live().search_places(keyword=keywords,city=city or "",user=None,lang="zh")
        if not isinstance(result,dict):
            return None
        places=[_convert_place(value,city or "") for value in result.get("places",[])]
        places=[place for place in places if place]
        if not places:
            return None
        query=_compact_name(keywords)
        matching=[]
        for place in places:
            labels=(_compact_name(place.get("name")),_compact_name(place.get("name_en")),_compact_name(place.get("address")))
            place["matched"]=bool(query and any(label and (query in label or label in query) for label in labels))
            if place["matched"]:
                matching.append(place)
        selected=(matching or places)[0]
        # A generic airport query must not quietly choose a terminal for a user.
        if result.get("terminals") and len([p for p in places if p.get("terminal")])>1 and not re.search(r"航站楼|terminal|(?<![a-z])t\s*\d",keywords,re.I):
            selected["matched"]=False
        selected["source"]=result.get("source","AMap Web Service")
        selected["retrieved_at"]=result.get("retrieved_at")
        return selected

    def amap_search_nearby(self,keywords,center,limit=3):
        result=_live().search_nearby(keyword=keywords,location=_location(center),lang="zh")
        if not isinstance(result,dict):
            return []
        places=[_convert_place(value,center.get("city","")) for value in result.get("places",[])]
        return [place for place in places if place][:limit]

    def _directions(self,origin,destination,city,mode):
        live=_live()
        request=live.RouteRequest(origin=_location(origin),destination=_location(destination),city=city,mode=mode,language="zh")
        result=live.directions(req=request,user=None)
        if not isinstance(result,dict):
            return None
        options=[]
        for route in result.get("routes",[]):
            if not isinstance(route,dict):
                continue
            value={**route,"source":result.get("source","AMap Web Service"),"retrieved_at":result.get("retrieved_at"),"gate":result.get("gate")}
            distance=route.get("distance_m")
            value["distance_km"]=distance/1000 if isinstance(distance,(int,float)) and math.isfinite(distance) else None
            options.append(value)
        return {"route_options":options}

    def amap_route(self,origin,destination,city):
        return self._directions(origin,destination,city,"transit")

    def amap_walking_directions(self,origin,destination):
        return self._directions(origin,destination,origin.get("city") or destination.get("city") or "未知城市","walk")


def _planned_alerts(legs,departure):
    return importlib.import_module(f"{__package__}.transit").route_alerts(legs,now=departure)


def capabilities():
    # Configuration is shared with the collaborator app. Reading readiness must
    # not initialize a classic LLM client or make an external request.
    configured = settings()
    key = (configured.get("LLM_API_KEY") or "").strip()
    return {
        "map_configured": bool(configured.get("AMAP_KEY")),
        "llm_configured": bool(key and key != "local-time-only"),
        "llm_used": False,
        "planning_mode": "rules",
    }


@router.get("/capabilities")
def get_capabilities():
    return capabilities()


def _invalid(field):
    raise HTTPException(400, detail={"code":"invalid_constraints", "field":field})


def _normalise(values):
    if len(values) > 30:
        _invalid("constraints")
    result = {}
    for key in ("city", "origin", "destination", "meal_place"):
        value = values.get(key)
        if value is None or value == "":
            continue
        if not isinstance(value, str) or len(value) > 160 or any(ord(c)<32 for c in value):
            _invalid(key)
        if value.strip():
            result[key] = value.strip()
    for key in ("date",):
        if values.get(key) not in (None, ""):
            try:
                value = values[key]
                if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
                    raise ValueError
                date.fromisoformat(value)
                result[key] = value
            except ValueError:
                _invalid(key)
    for key in ("arrival_time", "departure_time"):
        if values.get(key) not in (None, ""):
            value = values[key]
            if not isinstance(value, str) or not re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", value):
                _invalid(key)
            result[key] = value
    ranges = {"people":(1,20), "meal_minutes":(0,240), "travel_minutes":(1,1440), "budget_cny":(0,1_000_000)}
    for key,(minimum,maximum) in ranges.items():
        value = values.get(key)
        if value is None or value == "":
            continue
        if isinstance(value, bool) or not isinstance(value, (int,float)) or not math.isfinite(value) or not minimum <= value <= maximum:
            _invalid(key)
        if key != "budget_cny" and int(value) != value:
            _invalid(key)
        result[key] = value if key == "budget_cny" else int(value)
    for key in ("include_meal", "arrival_next_day"):
        if key in values:
            if not isinstance(values[key], bool):
                _invalid(key)
            result[key] = values[key]
    if values.get("transport") not in (None, ""):
        if not isinstance(values["transport"],str) or values["transport"] not in {"transit", "walking"}:
            _invalid("transport")
        result["transport"] = values["transport"]
    return result


def _parse_goal(goal, today):
    """Conservative slot extraction, never arbitrary claims about venues."""
    lower = goal.lower()
    result = {}
    dates = re.findall(r"(?<!\d)\d{4}-\d{2}-\d{2}(?!\d)", goal)
    if dates:
        try:
            result["date"] = date.fromisoformat(dates[-1]).isoformat()
        except ValueError:
            pass
    else:
        relative=list(re.finditer(r"day after tomorrow|后天|明天|tomorrow|今天|today",lower))
        if relative:
            word=relative[-1].group()
            offset=2 if word in {"后天","day after tomorrow"} else 1 if word in {"明天","tomorrow"} else 0
            result["date"]=(today+timedelta(days=offset)).isoformat()
    people = re.findall(r"(?<!\d)(\d{1,2})\s*(?:个人|人|people|persons?)(?![a-z])", goal, flags=re.I)
    if people:
        number = int(people[-1])
        if 1 <= number <= 20:
            result["people"] = number
    else:
        for word,number in (("两个人",2),("两人",2),("一个人",1),("一人",1),("三个人",3),("三人",3),("四个人",4)):
            if word in goal:
                result["people"] = number
                break
        english_numbers={"one":1,"two":2,"three":3,"four":4,"five":5,"six":6,"seven":7,"eight":8,"nine":9,"ten":10}
        words=re.findall(r"\b(one|two|three|four|five|six|seven|eight|nine|ten)\s+(?:people|persons?|travellers?|travelers?)\b",lower)
        if words:
            result["people"]=english_numbers[words[-1]]
    cities = re.findall(r"上海|北京|广州|深圳|杭州|南京|成都|重庆|西安|苏州|武汉|天津|青岛|厦门|长沙", goal)
    if len(set(cities)) == 1:
        result["city"] = cities[0]
    english_cities = {"shanghai":"上海","beijing":"北京","guangzhou":"广州","shenzhen":"深圳","hangzhou":"杭州"}
    for name,city in english_cities.items():
        if re.search(r"\b"+name+r"\b", lower):
            result.setdefault("city",city)
    # Pair each role marker with one clock; do not reuse the previous time in
    # strings such as "出发12:00 到达14:00" or "12:00出发14:00到达".
    markers=list(re.finditer(r"出发|depart|leave|到达|抵达|赶到|arriv(?:e|al)|\bby\b",lower))
    used=set()
    for clock in re.finditer(r"(?<!\d)(?:[01]?\d|2[0-3])[:：][0-5]\d(?!\d)",lower):
        options=[]
        for index,marker in enumerate(markers):
            if index in used:
                continue
            if marker.end()<=clock.start():
                gap=lower[marker.end():clock.start()]
                priority=0
            elif clock.end()<=marker.start():
                gap=lower[clock.end():marker.start()]
                priority=1
            else:
                continue
            if len(gap)<=10 and not re.search(r"[\d，,。；;]|出发|到达|depart|arrive",gap):
                options.append((len(gap),priority,index,marker))
        if options:
            _,_,index,marker=min(options,key=lambda item:(item[1],item[0]))
            used.add(index)
            key="departure_time" if re.fullmatch(r"出发|depart|leave",marker.group()) else "arrival_time"
            hour,minute=re.split(r"[:：]",clock.group())
            result[key]=f"{int(hour):02}:{minute}"
    if re.search(r"次日|隔天|next day|overnight", lower):
        result["arrival_next_day"] = True
    if re.search(r"取消(?:午餐|吃饭|用餐)|不(?:吃饭|吃午饭|用餐)|skip (?:lunch|meal)", lower):
        result["include_meal"] = False
    elif re.search(r"午餐|午饭|吃饭|用餐|lunch|meal", lower):
        result["include_meal"] = True
    # Keep free-form places out unless the sentence clearly labels both ends.
    pair = re.search(r"从\s*(.{1,60}?)\s*(?:出发)?\s*(?:前往|去|到)\s*(.{1,60}?)(?=[，,。；;]|$)", goal)
    if pair:
        origin, destination = pair.groups()
        if not re.search(r"\d[:：]|[，,。；;]|出发|到达|吃饭|午餐", origin+destination):
            result["origin"],result["destination"] = origin.strip(),destination.strip()
    return result


def _merge(goal, explicit, today, parse_goal=True):
    provided = _normalise(explicit)
    inferred = _parse_goal(goal,today) if parse_goal else {}
    # parse_goal is only enabled for a newly submitted instruction. Its explicit
    # statements supersede remembered fields and UI defaults. Rechecks disable it.
    merged = {**provided, **inferred}
    observations = []
    for key,value in inferred.items():
        if key in provided and value != provided[key]:
            message = f"按本次目标更新{_LABELS.get(key,key)}：{provided[key]} → {value}；其他记住的约束继续保留。"
            observations.append({"source":"user_input", "message":message, "field":key})
    merged.setdefault("include_meal",False)
    merged.setdefault("meal_minutes",45)
    merged.setdefault("transport","transit")
    merged.setdefault("arrival_next_day",False)
    return merged,observations


def _task_list(constraints,missing,status,verified=False):
    tasks = [{"id":"constraints","label":"汇总并核对跨任务约束","status":"needs_input" if missing else "done","depends_on":[],"detail":"保留明确日期、人数和城市；新任务单独确认起终点与时间。"},
             {"id":"destination","label":"定位并核对起终点","status":"done" if verified else "pending","depends_on":["constraints"]}]
    previous="destination"
    if constraints["include_meal"]:
        tasks.append({"id":"meal","label":"查找午餐地点并核验绕行时间","status":"done" if verified else "pending","depends_on":["destination"]})
        previous="meal"
    tasks += [{"id":"route","label":"根据工具反馈检查时间并重规划","status":"done" if verified else status,"depends_on":[previous]},
              {"id":"confirm","label":"执行前确认日期、地点、预算与估算来源","status":"needs_confirmation" if status=="checked" else "blocked","depends_on":["route"]},
              {"id":"itinerary","label":"确认后生成行程文件并验收","status":"blocked","depends_on":["confirm"],"detail":"生成行程不等于已预订或已完成出行。"}]
    return tasks


def _fingerprint(plan):
    snapshot = {key:plan.get(key) for key in ("goal","constraints","status","schedule","source","verification","selected_meal","direct_route","tool_trace","conflicts","observations","warnings")}
    return hashlib.sha256(json.dumps(snapshot,ensure_ascii=False,sort_keys=True,separators=(",",":")).encode()).hexdigest()[:24]


def _finish(plan):
    plan["plan_id"] = _fingerprint(plan)
    return plan


def build_plan(goal,constraints,now=None,parse_goal=True):
    if not isinstance(goal,str) or not goal.strip() or len(goal)>2000:
        raise HTTPException(400,detail={"code":"invalid_goal"})
    goal=goal.strip()
    now = now or _now()
    normal,observations = _merge(goal,constraints,now.date(),parse_goal=parse_goal)
    missing = [key for key in _REQUIRED if key not in normal]
    available = capabilities()
    status = "needs_input" if missing else "ready_to_check"
    config = []
    if not missing and not available["map_configured"] and "travel_minutes" not in normal:
        status,config = "needs_configuration",["AMAP_KEY"]
    conflicts=[]
    if "date" in normal and date.fromisoformat(normal["date"]) < now.date():
        conflicts.append({"code":"past_date","message":"出行日期已经过去，请更正日期。"})
        status="conflict"
    elif "date" in normal and "departure_time" in normal:
        departure=datetime.fromisoformat(normal["date"]+"T"+normal["departure_time"]).replace(tzinfo=CHINA_TIME)
        if departure<now:
            conflicts.append({"code":"past_departure","message":"计划出发时间已经过去，请更新出发时间后重新核验。"})
            status="conflict"
    warnings=["规则生成的计划尚未核验实际路线；确认前请检查营业时间、预约和预算。"]
    if "budget_cny" in normal:
        warnings.append("已保留预算，但餐价、门票和最终交通费尚未完整核验，不能承诺总价达标。")
    result={"goal":goal,"constraints":normal,"memory":{key:normal[key] for key in _MEMORY_KEYS if key in normal},
            "tasks":_task_list(normal,missing,status),"missing":missing,"questions":[_QUESTIONS[key] for key in missing],
            "status":status,"observations":observations,"conflicts":conflicts,"alternatives":[],
            "configuration_required":config,"generated_at":now.isoformat(),"source":"rules",
            "verification":"not_checked","warnings":warnings,"tool_trace":[],"capabilities":available}
    if config:
        result["questions"].append("配置 AMAP_KEY 后核验真实路线，或填写交通总时长作为明确的手动估算。")
    return _finish(result)


class _Tools:
    def __init__(self,trace):
        self.trace=trace
        self.deadline=time.monotonic()+CHECK_TIMEOUT_SECONDS

    def call(self,name,*args):
        remaining=self.deadline-time.monotonic()
        labels={"amap_search_place":"live.search_places","amap_search_nearby":"live.search_nearby",
                "amap_route":"live.directions:transit","amap_walking_directions":"live.directions:walk"}
        item={"tool":labels.get(name,name),"source":"amap","status":"pending"}
        self.trace.append(item)
        if len(self.trace)>MAX_TOOL_CALLS or remaining<=0:
            item["status"]="budget_exhausted"
            return None
        if not _tool_slots.acquire(blocking=False):
            item["status"]="busy"
            return None
        try:
            function=getattr(_backend(),name)
            future=_pool.submit(function,*args)
            future.add_done_callback(lambda _: _tool_slots.release())
        except Exception:
            _tool_slots.release()
            item["status"]="unavailable"
            return None
        try:
            result=future.result(timeout=min(TOOL_TIMEOUT_SECONDS,remaining))
            item["status"]="ok" if result else "no_result"
            return result
        except FutureTimeout:
            future.cancel()
            item["status"]="timeout"
        except HTTPException as error:
            item["http_status"]=error.status_code
            item["status"]="unavailable" if error.status_code==503 else "invalid_input" if error.status_code==422 else "failed"
        except Exception:
            item["status"]="failed"
        return None


def _route(tools,origin,destination,c,offset_minutes=0):
    data=tools.call("amap_walking_directions",origin,destination) if c["transport"]=="walking" else tools.call("amap_route",origin,destination,c["city"])
    if not isinstance(data,dict):
        return None
    options=data.get("route_options",[data])
    if not isinstance(options,list):
        return None
    departure=datetime.fromisoformat(c["date"]+"T"+c["departure_time"]).replace(tzinfo=CHINA_TIME)+timedelta(minutes=offset_minutes)
    usable=[]
    for option in options:
        if not isinstance(option,dict):
            continue
        minutes=option.get("duration_min")
        if isinstance(minutes,bool) or not isinstance(minutes,(int,float)) or not math.isfinite(minutes) or not 0<minutes<=1440:
            continue
        value={**option,"duration_min":math.ceil(minutes)}
        legs=value.get("legs")
        if isinstance(legs,list) and legs:
            try:
                value["alerts"]=_planned_alerts(legs,departure)
            except Exception:
                # Retain the route, but never claim its timetable was checked.
                value["alerts"]=[{"severity":"warn","zh":"无法复核计划时刻的首末班车，请手动核实运营时间。"}]
            if any(isinstance(alert,dict) and alert.get("severity")=="stop" for alert in value.get("alerts") or []):
                continue
        usable.append(value)
    if not usable:
        if tools.trace:
            tools.trace[-1]["status"]="no_usable_route"
        return None
    return min(usable,key=lambda value:value["duration_min"])


def _valid_place(place):
    return isinstance(place,dict) and all(
        not isinstance(place.get(key),bool) and isinstance(place.get(key),(int,float))
        and math.isfinite(place[key]) and minimum<=place[key]<=maximum
        for key,minimum,maximum in (("lon",-180,180),("lat",-90,90)))


def _schedule(c,travel_minutes):
    departure=datetime.fromisoformat(c["date"]+"T"+c["departure_time"]).replace(tzinfo=CHINA_TIME)
    deadline=datetime.fromisoformat(c["date"]+"T"+c["arrival_time"]).replace(tzinfo=CHINA_TIME)
    if c.get("arrival_next_day"):
        deadline+=timedelta(days=1)
    total=travel_minutes+(c["meal_minutes"] if c["include_meal"] else 0)
    arrival=departure+timedelta(minutes=total)
    return {"departure_at":departure.isoformat(),"arrival_at":arrival.isoformat(),"deadline_at":deadline.isoformat(),
            "travel_minutes":travel_minutes,"meal_minutes":c["meal_minutes"] if c["include_meal"] else 0,
            "total_minutes":total,"slack_minutes":math.floor((deadline-arrival).total_seconds()/60)}


def _earlier_patch(c,schedule):
    deadline=datetime.fromisoformat(schedule["deadline_at"])
    earlier=deadline-timedelta(minutes=schedule["total_minutes"]+10)
    date_offset=(deadline.date()-earlier.date()).days
    if date_offset not in (0,1):
        return None
    return {"date":earlier.date().isoformat(),"departure_time":earlier.strftime("%H:%M"),"arrival_next_day":bool(date_offset)}


def _time_conflicts(plan,c,schedule,source):
    conflicts=[]
    if datetime.fromisoformat(schedule["deadline_at"])<=datetime.fromisoformat(schedule["departure_at"]):
        conflicts.append({"code":"time_order","message":"最晚到达时间不晚于出发时间；如跨午夜，请明确选择次日到达。"})
        plan["alternatives"].append({"id":"next-day","label":"按次日到达重新核验","patch":{"arrival_next_day":True},"verified":False,"detail":"只更改日期关系，需再次核验。"})
    elif schedule["slack_minutes"]<0:
        conflicts.append({"code":"arrival_deadline","message":f"当前计划预计晚到 {-schedule['slack_minutes']} 分钟，需要调整出发时间或用餐安排。"})
        patch=_earlier_patch(c,schedule)
        if patch:
            plan["alternatives"].append({"id":"earlier","label":f"提前至 {patch['departure_time']} 出发，留 10 分钟余量","patch":patch,"verified":False,"detail":"基于本次时长推算；改时间后仍需重新核验路线。"})
    if schedule["slack_minutes"]<0 and c["include_meal"]:
        plan["alternatives"].append({"id":"skip-meal","label":"取消午餐后重新核验","patch":{"include_meal":False},"verified":False,"detail":"取消绕行会改变路线；不能直接沿用旧的两段交通时长。"})
    plan["conflicts"].extend(conflicts)
    plan["status"]="conflict" if conflicts else "checked"
    plan["verification"]=source


def _tool_failure(plan,message):
    plan["status"]="needs_configuration" if plan["configuration_required"] else "needs_input"
    plan["verification"]="unavailable"
    plan["observations"].append({"source":"amap","message":message})
    plan["questions"].append("请核对地点、地图服务配置后重试；也可以主动填写手动交通估算。")
    return _finish(plan)


def check_plan(goal,constraints,now=None,parse_goal=False):
    plan=build_plan(goal,constraints,now,parse_goal=parse_goal)
    c=plan["constraints"]
    if plan["missing"] or plan["conflicts"]:
        return plan
    if not plan["capabilities"]["map_configured"]:
        if "travel_minutes" not in c:
            plan["verification"]="unavailable"
            plan["observations"].append({"source":"unavailable","message":"未配置地图 API，没有发起地图请求，也没有虚构路线。"})
            return _finish(plan)
        plan["schedule"]=_schedule(c,c["travel_minutes"])
        plan["source"]="user_estimate"
        plan["observations"].append({"source":"user_estimate","message":f"按你提供的交通总时长 {c['travel_minutes']} 分钟检查；含餐时须包含两段交通，未经地图验证。"})
        plan["warnings"].append("手动估算不验证地点、餐厅或实际路线；请确认两段交通是否都已计入。")
        _time_conflicts(plan,c,plan["schedule"],"user_estimate")
        # The route task is checked numerically, but the locations are not verified.
        plan["tasks"]=_task_list(c,[],plan["status"],False)
        for task in plan["tasks"]:
            if task["id"]=="route":
                task["status"]="estimated"
        return _finish(plan)
    tools=_Tools(plan["tool_trace"])
    origin=tools.call("amap_search_place",c["origin"],c["city"])
    destination=tools.call("amap_search_place",c["destination"],c["city"])
    for label,place in (("出发地",origin),("目的地",destination)):
        if not _valid_place(place):
            return _tool_failure(plan,f"地图未能定位{label}，尚未核验路线。")
        if place.get("matched") is False:
            plan["conflicts"].append({"code":"place_unconfirmed","message":f"{label}匹配结果与输入名称不一致，请确认具体地址。"})
            candidate=place.get("formatted_address") or place.get("name")
            if candidate:
                field="origin" if label=="出发地" else "destination"
                plan["observations"].append({"source":"amap","message":f"{label}地图候选：{candidate}；尚未确认它就是你要的地点。"})
                plan["alternatives"].append({"id":"confirm-"+field,"label":f"确认{label}为 {candidate}","patch":{field:candidate},"verified":False,"detail":"只确认地点名称；仍需重新核验路线。"})
        place_city=place.get("city")
        if place_city and not _same_city(place_city,c["city"]):
            plan["conflicts"].append({"code":"cross_city","message":f"{label}位于 {place_city}，与所选城市不一致；本规划仅支持同城交通。"})
    if plan["conflicts"]:
        plan["status"]="conflict"
        return _finish(plan)
    plan["observations"].append({"source":"amap","message":f"已定位 {origin.get('formatted_address',c['origin'])} → {destination.get('formatted_address',c['destination'])}。"})
    direct=_route(tools,origin,destination,c)
    if not direct and not c["include_meal"]:
        return _tool_failure(plan,"地图未返回有效的直达路线时长，不能确认准时到达。")
    if direct:
        plan["direct_route"]=direct
    else:
        plan["observations"].append({"source":"amap","message":"直达方案当前未通过核验，继续独立检查用餐地点的两段路线，不把直达失败当作所有方案失败。"})
    chosen=None
    route_minutes=direct["duration_min"] if direct else 0
    if c["include_meal"]:
        if c.get("meal_place"):
            place=tools.call("amap_search_place",c["meal_place"],c["city"])
            candidates=[{**place,"name":place.get("formatted_address",c["meal_place"])}] if _valid_place(place) and place.get("matched") is not False and (not place.get("city") or _same_city(place["city"],c["city"])) else []
        else:
            candidates=tools.call("amap_search_nearby","餐厅",origin,3) or []
        if not isinstance(candidates,list) or not candidates:
            return _tool_failure(plan,"地图没有返回可验证的餐厅，不能把午餐步骤当成已完成。")
        checked=[]
        for candidate in candidates[:3]:
            if not _valid_place(candidate):
                continue
            first=_route(tools,origin,candidate,c)
            second=_route(tools,candidate,destination,c,offset_minutes=(first["duration_min"]+c["meal_minutes"]) if first else 0)
            if not first or not second:
                continue
            minutes=first["duration_min"]+second["duration_min"]
            candidate_schedule=_schedule(c,minutes)
            item={"name":candidate.get("name") or candidate.get("formatted_address") or "地图餐厅", "travel_minutes":minutes,
                  "source":"amap","routes":[first,second],"schedule":candidate_schedule}
            checked.append(item)
            plan["observations"].append({"source":"amap","message":f"{item['name']}：两段交通合计 {minutes} 分钟，连同用餐预计余量 {candidate_schedule['slack_minutes']} 分钟。"})
        if not checked:
            return _tool_failure(plan,"餐厅候选的两段交通未能完成核验，没有用直线距离替代真实交通时长。")
        chosen=min(checked,key=lambda item:item["travel_minutes"])
        route_minutes=chosen["travel_minutes"]
        plan["selected_meal"]=chosen
        if chosen is not checked[0]:
            plan["observations"].append({"source":"amap","message":"已根据两段交通反馈改选绕行更少的餐厅，不沿用最初候选。"})
            plan["replanned"]=True
        for index,item in enumerate(checked):
            if item is chosen:
                continue
            plan["alternatives"].append({"id":f"meal-{index}","label":item["name"],"patch":{"meal_place":item["name"]},
                                         "verified":item["schedule"]["slack_minutes"]>=0,"detail":f"本次地图估计两段交通 {item['travel_minutes']} 分钟；应用后重新核验。"})
    plan["schedule"]=_schedule(c,route_minutes)
    plan["source"]="amap"
    plan["travel_minutes"]=route_minutes
    checked_routes=chosen["routes"] if chosen else [direct]
    for checked_route in checked_routes:
        for notice in (checked_route.get("alerts") or [])+(checked_route.get("notices") or []):
            if isinstance(notice,dict) and (notice.get("zh") or notice.get("en")):
                plan["warnings"].append(str(notice.get("zh") or notice.get("en"))[:600])
    _time_conflicts(plan,c,plan["schedule"],"map_estimate")
    plan["warnings"]=[message for message in plan["warnings"] if not message.startswith("规则生成")]
    plan["warnings"].append("路线为地图当前估计；未核验未来拥堵、餐厅营业/排队、订位、门票及最终价格。")
    plan["tasks"]=_task_list(c,[],plan["status"],True)
    return _finish(plan)


@router.post("/plan")
def plan_endpoint(data: AgentRequest):
    return build_plan(data.goal.strip(),data.constraints,parse_goal=data.parse_goal)


@router.post("/check")
def check_endpoint(data: CheckRequest):
    return check_plan(data.goal.strip(),data.constraints,parse_goal=data.parse_goal)
