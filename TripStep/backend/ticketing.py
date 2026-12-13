"""The V6.1 ticket dialogue, independent of models and other chat scenarios."""

from datetime import date, datetime, timedelta, timezone
import re
from typing import Literal

from pydantic import BaseModel, Field

from .ticket_venues import booking_info, detect_attraction


_BEIJING = timezone(timedelta(hours=8))
_WEEKDAYS = ("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")
_MONTHS = ("jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec")
_MONTH = r"(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?"
_RELATIVE = re.compile(r"后天|明天|今天|今晚|\b(?:the )?day after tomorrow\b|\btomorrow\b|\btoday\b|\btonight\b", re.I)
_ISO_DAY = re.compile(r"(?<!\d)(\d{4})\s*[-/年]\s*(\d{1,2})\s*[-/月]\s*(\d{1,2})(?:[日号])?(?!\d)")
_LOCAL_DAY = re.compile(r"(?<![\d/])(\d{1,2})\s*月\s*(\d{1,2})\s*[日号]?|(?<![\d/])(\d{1,2})/(\d{1,2})(?![\d/])")
_DAY_ONLY = re.compile(r"(?<!\d)(\d{1,2})\s*[号日](?!线)")
_NAMED_DAY = re.compile(
    rf"\b(?:(?P<month1>{_MONTH})\s+(?P<day1>\d{{1,2}})(?:st|nd|rd|th)?"
    rf"|(?P<day2>\d{{1,2}})(?:st|nd|rd|th)?\s+(?:of\s+)?(?P<month2>{_MONTH}))"
    r"(?:\s*,?\s*(?P<year>\d{4}))?\b", re.I)
_WEEKDAY = re.compile(
    r"(?:(下下周|下周|本周|这周|周|星期|礼拜)([一二三四五六日天])|"
    r"\b(?:(next|this)\s+)?(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b)", re.I)
_DATE_QUESTION = re.compile(r"(?:今天|明天|后天)(?:是)?(?:几[号日]|星期几|周几)|\bwhat (?:day|date)\b", re.I)

_SLOTS = {
    "morning": ("Morning", "上午"),
    "afternoon": ("Afternoon", "下午"),
    "evening": ("Evening", "晚上"),
}
_SLOT_WORDS = re.compile(r"上午|早上|下午|中午|晚上|今晚|夜场|凌晨|日场|\b(?:morning|afternoon|evening|tonight|night|noon)\b", re.I)
_CLOCK = re.compile(
    r"(?<!\d)(?:(上午|早上|下午|中午|晚上|凌晨)\s*)?(\d{1,2})"
    r"(?:(?:[:：](\d{2}))|[点时](?:(半)|\s*(\d{1,2})\s*分)?)\s*(a\.?m\.?|p\.?m\.?)?(?!\d)", re.I)
_AM_PM = re.compile(r"(?<!\d)(\d{1,2})\s*(a\.?m\.?|p\.?m\.?)\b", re.I)
_TYPE_WORDS = re.compile(r"成人(?:票)?|学生(?:票)?|儿童(?:票)?|小孩(?:票)?|\b(?:adult|student|child|children)\b", re.I)
_DOC_WORDS = re.compile(r"护照|身份证|\bpassport\b|\b(?:national\s+)?id(?:\s+card)?\b", re.I)
_BUY_WORDS = re.compile(r"门票|买票|购票|订票|票务|入场券|参观票|成人票|学生票|儿童票|张票|的票|\btickets?\b|\badmission\b", re.I)
_VISIT_WORDS = re.compile(r"想去|要去|想看|预约|参观|入场|游览|购票|买票|订票|\b(?:visit|book|reserve|admission|entry)\b", re.I)
_DIRECTIONS = re.compile(r"怎么走|怎么去|如何去|怎么到|如何到达|坐什么车|\b(?:directions|how (?:do|can|should) i get to|how to get to)\b", re.I)
_TRAIN = re.compile(
    r"火车票|高铁票|动车票|铁路票|(?:买|订|预订)(?:一张|两张|\d+张|明天的)?(?:高铁|火车|动车)"
    r"|\b(?:train|rail(?:way)?)\s+tickets?\b|\b(?:book|reserve)\s+(?:(?:a|the)\s+)?train\b", re.I)
_FLIGHT = re.compile(r"机票|\b(?:flight|plane|airline)\s+tickets?\b|\b(?:book|reserve)\s+(?:(?:a|the)\s+)?flight\b", re.I)
_TOWER = re.compile(r"shanghai tower|上海中心|上海之巅", re.I)
_TYPE_REPLY = re.compile(r"(?:(?:我)?(?:想|要|需要|想要))?\s*(?:成人票|学生票|儿童票|小孩票)[。！？!?.]*$|"
                         r"(?:i (?:would like|want|need)\s+)?(?:an?\s+)?(?:adult|student|child)\s+ticket(?:,?\s+please)?[.!?]*$", re.I)
_EN_VENUE = re.compile(
    r"\b(?:tickets?|admission)\s+(?:for|to|at)\s+(.+?)(?=[,.;!?]|\s+(?:on|at|with|for|and|tomorrow|today|tonight)\b|$)", re.I)
_ZH_VENUE = re.compile(r"(?:买|要|订)\s*(?:[一两二三四五六七八九十\d]+张\s*)?([^，。！？,!?]{2,60}?)(?:的(?:成人票|学生票|儿童票|门票|票)|门票)")


class TicketDetails(BaseModel):
    day: date | None = None
    session: str | None = Field(default=None, max_length=16)
    category: Literal["adult", "student", "child"] | None = None
    document: Literal["passport", "id"] | None = None
    venue: str | None = Field(default=None, max_length=80)


def travel_ticket(text):
    if _TRAIN.search(text):
        return "train"
    if _FLIGHT.search(text):
        return "flight"
    return None


def navigation_request(text):
    return bool(_DIRECTIONS.search(text))


def starts_ticket(text, attraction):
    if navigation_request(text):
        return False
    return bool(
        travel_ticket(text)
        or attraction and (_BUY_WORDS.search(text) or _VISIT_WORDS.search(text))
        or _BUY_WORDS.search(text)
    )


def is_tower_request(text):
    return bool(_TOWER.search(text))


def is_ticket_type_reply(text):
    return bool(_TYPE_REPLY.fullmatch(text.strip()))


def _venue_name(request, today):
    match = _EN_VENUE.search(request) or _ZH_VENUE.search(request)
    if not match:
        return None
    name = match[1].strip()
    if len(name) > 80 or _visit_day(name, today) or _visit_session(name):
        return None
    return name


def _choice(en, zh, value=None):
    choice = {"en": en, "zh": zh}
    if value is not None:
        choice["value"] = value
    return choice


def _visit_day(text, today):
    if _DATE_QUESTION.search(text):
        return None
    match = list(_ISO_DAY.finditer(text))
    if match:
        return _valid_date(*(int(part) for part in match[-1].groups()))
    match = list(_RELATIVE.finditer(text))
    if match:
        relative = match[-1].group().lower()
        offset = 2 if relative in {"后天", "day after tomorrow", "the day after tomorrow"} else int(relative in {"明天", "tomorrow"})
        return today + timedelta(days=offset)
    match = _LOCAL_DAY.search(text)
    if match:
        month, day = (int(match[1] or match[3]), int(match[2] or match[4]))
        return _valid_date(today.year, month, day)
    for match in _NAMED_DAY.finditer(text):
        month_code = (match["month1"] or match["month2"] or "").lower()[:3]
        if month_code in _MONTHS:
            return _valid_date(int(match["year"] or today.year), _MONTHS.index(month_code)+1, int(match["day1"] or match["day2"]))
    match = _DAY_ONLY.search(text)
    if match:
        return _valid_date(today.year, today.month, int(match[1]))
    match = _WEEKDAY.search(text)
    if match:
        prefix = match[1] or (match[3] or "").lower()
        weekday = ("一二三四五六日".index(match[2].replace("天", "日")) if match[2]
                   else _WEEKDAYS.index(match[4][:3].title()))
        if prefix in {"下周", "next", "下下周"}:
            return today + timedelta(days=weekday - today.weekday() + (14 if prefix == "下下周" else 7))
        return today + timedelta(days=(weekday-today.weekday()) % 7)
    return None


def _valid_date(year, month, day):
    try:
        return date(year, month, day)
    except ValueError:
        return None


def _visit_session(text):
    clock = _CLOCK.search(text)
    marker = _AM_PM.search(text) if not clock else None
    if clock or marker:
        hour = int(clock[2] if clock else marker[1])
        minute = int(clock[3] or clock[5] or (30 if clock[4] else 0)) if clock else 0
        zh = clock[1] if clock else None
        meridiem = (clock[6] if clock else marker[2]) or ""
        if meridiem and 1 <= hour <= 12:
            hour = hour % 12 + (12 if meridiem.lower().startswith("p") else 0)
        elif zh in {"下午", "晚上", "中午"} and 1 <= hour < 12:
            hour += 12
        elif zh == "凌晨" and hour == 12:
            hour = 0
        if (not meridiem or 1 <= int(clock[2] if clock else marker[1]) <= 12) and 0 <= hour < 24 and 0 <= minute < 60:
            return f"{hour:02d}:{minute:02d}"
    matches = {match.group().lower() for match in _SLOT_WORDS.finditer(text)}
    if matches & {"下午", "中午", "afternoon", "noon", "日场"}:
        return "afternoon"
    if matches & {"晚上", "今晚", "夜场", "evening", "tonight", "night"}:
        return "evening"
    if matches & {"上午", "早上", "凌晨", "morning"}:
        return "morning"
    return None


def _specific_values(text, details, today):
    day = _visit_day(text, today)
    if day:
        details.day = day if day >= today else None
    session = _visit_session(text)
    if session:
        details.session = session
    kind = _TYPE_WORDS.search(text)
    if kind:
        label = kind.group().lower()
        details.category = ("student" if "学生" in label or label == "student"
                            else "child" if label.startswith(("儿童", "小孩", "child")) else "adult")
    document = _DOC_WORDS.search(text)
    if document:
        mention = document.group().lower()
        before = text[max(0, document.start()-15):document.start()].lower()
        if not re.search(r"(?:没有|没带|无|no\s+|without\s+(?:an?\s+)?)\s*$", before):
            details.document = "passport" if mention in {"护照", "passport"} else "id"


def _question(field, en, zh, choices):
    return {"awaiting": field, "message_en": en, "message_zh": zh, "quick_replies": choices}


def ticket_step(text, request, details, attraction=None, *, today=None):
    """Return only the next question, official channel, or staff card for this ticket."""
    today = today or datetime.now(_BEIJING).date()
    service = travel_ticket(text) or travel_ticket(request)
    if service:
        is_train = service == "train"
        return {
            "awaiting": None,
            "message_en": "Use Trip.com to check availability and complete your booking.",
            "message_zh": "可前往 Trip.com 查询余票并完成预订。",
            "booking": {
                "name_en": "Train tickets" if is_train else "Flight tickets",
                "name_zh": "火车票" if is_train else "机票",
                "url": "https://www.trip.com/trains/china/" if is_train else "https://www.trip.com/flights/",
                "link_label_en": "Open Trip.com", "link_label_zh": "前往 Trip.com",
                "facts_en": ["Select your route and date on Trip.com."],
                "facts_zh": ["请在 Trip.com 选择出发地、目的地和日期。"],
            },
        }
    if attraction:
        return {
            "awaiting": None,
            "message_en": "Check the venue's booking channels and visitor requirements.",
            "message_zh": "请查看该景点的官方预约渠道和参观要求。",
            "booking": booking_info(attraction),
        }
    _specific_values(text, details, today)
    if not details.day or details.day < today:
        labels = (("Today", "今天"), ("Tomorrow", "明天"), ("Day after tomorrow", "后天"))
        choices = []
        for offset, (en, zh) in enumerate(labels):
            day = today + timedelta(days=offset)
            choices.append(_choice(f"{en} ({day.month}/{day.day} {_WEEKDAYS[day.weekday()]})",
                                   f"{zh}（{day.month}月{day.day}日）", day.isoformat()))
        return _question("ticket_date", "Which date is the ticket for?", "请问你想买哪一天的票？", choices)
    if not details.session:
        return _question("ticket_session", "Which time slot would you like?", "你希望预订哪个时间段？",
                         [_choice(en, zh) for en, zh in _SLOTS.values()])
    if not details.category:
        return _question("ticket_category", "Which ticket type do you need?", "你需要哪种票？",
                         [_choice("Adult ticket", "成人票"), _choice("Student ticket", "学生票"), _choice("Child ticket", "儿童票")])
    if not details.document:
        return _question("ticket_document", "Which type of ID will you use? You can enter the type only.",
                         "请问你使用哪一类证件？只需填写证件类型。",
                         [_choice("Passport", "护照"), _choice("ID card", "身份证")])
    en_slot, zh_slot = _SLOTS.get(details.session, (details.session, details.session))
    en_type, zh_type = {"adult": ("an adult", "成人"), "student": ("a student", "学生"), "child": ("a child", "儿童")}[details.category]
    en_document, zh_document = ("passport", "护照") if details.document == "passport" else ("ID card", "身份证")
    name = _venue_name(request, today)
    en_venue, zh_venue = (f" for {name}", f"{name}的") if name else ("", "")
    return {
        "awaiting": None,
        "message_en": "Your ticket request is ready to show to staff. Please check availability, price and eligibility with the venue.",
        "message_zh": "可以把下面的购票需求给工作人员看，请现场确认余票、价格和票种适用条件。",
        "ticket_card": {
            "zh": f"你好，我想购买{zh_venue} {details.day.isoformat()} {zh_slot}的{zh_type}票，使用{zh_document}。请问还有票吗？谢谢。",
            "en": f"Hello, I would like {en_type} ticket{en_venue} for {details.day.isoformat()}, {en_slot.lower()}, using my {en_document}. Is a ticket available? Thank you.",
        },
    }
