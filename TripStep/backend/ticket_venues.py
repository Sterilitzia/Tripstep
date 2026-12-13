"""Bilingual official visitor channels from the V6.1 attraction catalog."""

import re


_VENUES = (
    {
        "zh": "故宫博物院", "en": "Forbidden City (Palace Museum)", "city": "北京",
        "aliases_zh": ("故宫",), "aliases_en": ("forbidden city", "palace museum", "gugong"),
        "url": "https://bookingticket.dpm.org.cn/", "wechat": "故宫博物院",
        # Published booking instructions: https://www.dpm.org.cn/subject_booking/
        "facts_zh": ("官方购票说明：须提前实名预约，最多提前7天，每天北京时间20:00放票，不售当日票。",),
        "facts_en": ("Official instructions require advance booking in your real name. Tickets open up to seven days ahead at 20:00 Beijing time. Same-day tickets are unavailable.",),
    },
    {
        "zh": "天安门广场", "en": "Tiananmen Square", "city": "北京",
        "aliases_zh": ("天安门",), "aliases_en": ("tiananmen square", "tiananmen"),
        "url": "https://yuyue2026.tamgw.beijing.gov.cn/web/index.html#/index", "wechat": "天安门广场预约参观",
        # https://tamgw.beijing.gov.cn/zhengwugongkai/tzgg/202111/t20211119_2541156.html
        # https://tamgw.beijing.gov.cn/zhengwugongkai/tzgg/202609/t20260924_4880476.html
        "facts_zh": ("广场免费参观，个人和旅游团须提前1至7天实名预约。",),
        "facts_en": ("Admission is free. Individuals and tour groups must make a real-name reservation one to seven days ahead.",),
    },
    {
        "zh": "中国国家博物馆", "en": "National Museum of China", "city": "北京",
        "aliases_zh": ("国家博物馆", "国博"), "aliases_en": ("national museum of china", "national museum"),
        "url": "https://pcticket.chnmuseum.cn/", "wechat": "中国国家博物馆",
        # https://www.chnmuseum.cn/zx/gbxw/202609/t20260923_282658.shtml
        "facts_zh": ("通过官方渠道实名预约，按所选时段入馆。官方预约说明为最多提前7天，每天北京时间17:00放票。",),
        "facts_en": ("Book through the official channel in your real name and arrive during your reserved slot. The official booking notice lists reservations up to seven days ahead, opening at 17:00 Beijing time.",),
    },
    {
        "zh": "毛主席纪念堂", "en": "Chairman Mao Memorial Hall", "city": "北京",
        "aliases_zh": (), "aliases_en": ("chairman mao memorial hall", "mao memorial hall", "mao mausoleum", "mao's mausoleum"),
        "url": None, "wechat": "毛主席纪念堂",
    },
    {
        "zh": "天坛公园", "en": "Temple of Heaven", "city": "北京",
        "aliases_zh": ("天坛",), "aliases_en": ("temple of heaven", "tiantan"),
        "url": None, "wechat": "天坛公园",
    },
    {
        "zh": "颐和园", "en": "Summer Palace", "city": "北京",
        "aliases_zh": (), "aliases_en": ("summer palace", "yiheyuan"),
        "url": None, "wechat": "颐和园",
    },
    {
        "zh": "八达岭长城", "en": "Badaling Great Wall", "city": "北京",
        "aliases_zh": ("八达岭",), "aliases_en": ("badaling great wall", "badaling"),
        "url": None, "wechat": "八达岭长城",
    },
    {
        "zh": "上海博物馆", "en": "Shanghai Museum", "city": "上海",
        "aliases_zh": ("上博",), "aliases_en": ("shanghai museum",),
        "url": "https://www.shanghaimuseum.cn/mu/frontend/pg/en/index", "wechat": "上海博物馆",
        # https://www.shanghaimuseum.cn/mu/frontend/pg/service/visit-east
        "facts_zh": ("东馆常设展面向散客免预约。互动空间、特展和人民广场馆请分别查看官网，先确认馆址与展览。",),
        "facts_en": ("Individual visitors can visit the East Museum's regular galleries without a reservation. Check the site separately for interactive spaces, special exhibitions and the People's Square Museum.",),
    },
    {
        "zh": "陕西历史博物馆", "en": "Shaanxi History Museum", "city": "西安",
        "aliases_zh": ("陕历博",), "aliases_en": ("shaanxi history museum",),
        "url": "https://www.sxhm.com/guide.html", "wechat": "陕西历史博物馆",
    },
    {
        "zh": "秦始皇帝陵博物院", "en": "Terracotta Warriors (Emperor Qinshihuang's Mausoleum Site Museum)", "city": "西安",
        "aliases_zh": ("兵马俑",), "aliases_en": ("terracotta warriors", "terracotta warrior", "terracotta army", "bingmayong"),
        "url": "https://www.bmy.com.cn/", "wechat": "秦始皇帝陵博物院",
    },
)

_DISTINCT_ZH_PREFIX = {
    "故宫": r"台北[\s的]*$",
    "故宫博物院": r"台北[\s的]*$",
    "国家博物馆": r"(?:韩国|日本|泰国|新加坡|马来西亚|印度|澳大利亚|英国|法国|美国|俄罗斯)[\s的]*$",
}
_DISTINCT_ZH_SUFFIX = {
    "天安门": r"(?:东|西)(?:地铁)?站|城楼",
    "天坛": r"(?:东门|西门|南门|北门)(?:地铁)?站|医院",
    "八达岭": r"(?:长城)?(?:高铁|火车)?站|野生动物园",
    "八达岭长城": r"(?:高铁|火车)?站",
    "国博": r"(?:会展|博览|中心|地铁站)",
}
_DISTINCT_EN_SUFFIX = {
    "tiananmen": r"\s+(?:east|west|station|gate)\b",
    "national museum": r"\s+of\b",
    "shanghai museum": r"\s+of\b",
    "badaling": r"\s+(?:great\s+wall\s+)?(?:railway\s+|train\s+|metro\s+)?station\b|\s+(?:wildlife|zoo)\b",
    "badaling great wall": r"\s+(?:railway\s+|train\s+|metro\s+)?station\b",
}


def _english_pattern(alias: str) -> re.Pattern:
    words = [re.escape(word) for word in alias.split()]
    return re.compile(r"(?<![a-z0-9])" + r"\s*".join(words) + r"(?![a-z0-9])")


_MATCHERS = tuple(
    (venue, tuple((alias, re.compile(re.escape(alias)), True) for alias in (venue["zh"], *venue["aliases_zh"]))
     + tuple((alias, _english_pattern(alias), False) for alias in venue["aliases_en"]))
    for venue in _VENUES
)


def detect_attraction(text: str) -> dict | None:
    """Find the earliest specific venue, preferring its longest matching name."""
    normalized = re.sub(r"[-_‐‑–—]+", " ", (text or "").lower().replace("’", "'").replace("‘", "'"))
    matches = []
    for venue, matchers in _MATCHERS:
        for alias, pattern, chinese in matchers:
            prefix = _DISTINCT_ZH_PREFIX.get(alias) if chinese else None
            suffix = (_DISTINCT_ZH_SUFFIX if chinese else _DISTINCT_EN_SUFFIX).get(alias)
            for match in pattern.finditer(normalized):
                if prefix and re.search(prefix, normalized[:match.start()]):
                    continue
                tail = normalized[match.end():]
                if suffix and re.match(suffix, tail.lstrip() if chinese else tail):
                    continue
                matches.append((match.start(), -len(match.group()), venue))
    return min(matches, key=lambda match: match[:2])[2].copy() if matches else None


def booking_info(attraction: dict) -> dict:
    """Return display-ready links and visitor guidance with no inventory claim."""
    return {
        "name_zh": attraction["zh"],
        "name_en": attraction["en"],
        "url": attraction["url"],
        "wechat": attraction["wechat"],
        "facts_zh": [
            *attraction.get("facts_zh", ()),
            "购票或参观前，请在官方渠道核对场次、余票、价格和可使用的证件。",
        ],
        "facts_en": [
            *attraction.get("facts_en", ()),
            "Before booking or visiting, check time slots, availability, prices and accepted identity documents on the official channel.",
        ],
    }
