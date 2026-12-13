"""Shared access code for a public deployment, so strangers who find the link can't spend the model and map keys.

Off unless TRIPSTEP_ACCESS_CODE is set (local runs are unchanged). When set, every page and /api call needs a cookie
that a device gets by typing the code once on a small sign-in page; it lasts a year. Pages answer with that sign-in page,
/api calls with 401. Cookies ride along with fetch, <audio src> and the service worker, so the front end needs no change.
"""
import asyncio
import hashlib
import hmac
import os
from html import escape
from urllib.parse import parse_qs

from fastapi import Request
from fastapi.responses import HTMLResponse, JSONResponse, RedirectResponse

COOKIE = 'tripstep_access'
OPEN = ('/assets/',)  # favicon and fonts for the sign-in page


def access_code():
    return os.getenv('TRIPSTEP_ACCESS_CODE', '').strip()


def token(code):
    return hashlib.sha256(('tripstep-access:' + code).encode()).hexdigest()


def _same(a, b):
    return hmac.compare_digest(a.encode(), b.encode())


def _https(request):
    return request.url.scheme == 'https' or request.headers.get('x-forwarded-proto', '').split(',')[0].strip() == 'https'


def _next(value):
    return value if value.startswith('/') and not value.startswith('//') and not value.startswith('/access') else '/'


def page(next_path, wrong=False):
    error = '<p class="err">Wrong code. / 访问码不对。</p>' if wrong else ''
    html = f'''<!doctype html><html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>TripStep</title>
<link rel="icon" href="/assets/favicon.svg"><style>
body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#f6faff;font:16px/1.5 system-ui,-apple-system,sans-serif;color:#10213a}}
form{{width:min(340px,88vw);background:#fff;border-radius:20px;padding:28px;box-shadow:0 10px 40px #10213a14}}
h1{{margin:0 0 4px;font-size:24px}}p{{margin:0 0 18px;color:#52627a}}
input{{box-sizing:border-box;width:100%;font-size:18px;padding:12px 14px;border:1px solid #cdd8e6;border-radius:12px}}
button{{width:100%;margin-top:12px;font-size:17px;padding:12px;border:0;border-radius:12px;background:#1d6bf3;color:#fff;font-weight:600}}
.err{{color:#c62828;margin:10px 0 0}}</style></head><body>
<form method="post" action="/access"><h1>TripStep</h1><p>Enter the access code.<br>请输入访问码。</p>
<input name="code" type="password" autocomplete="current-password" autocapitalize="off" autocorrect="off" autofocus required>
<input type="hidden" name="next" value="{escape(next_path)}">{error}<button>Open / 进入</button></form></body></html>'''
    return HTMLResponse(html, status_code=401, headers={'Cache-Control': 'no-store'})


async def gate(request: Request, call_next):
    code = access_code()
    path = request.url.path
    if not code or path.startswith(OPEN):
        return await call_next(request)
    if path == '/access':
        if request.method != 'POST':
            return page('/')
        form = parse_qs((await request.body()).decode('utf-8', 'replace'))
        given = (form.get('code') or [''])[0].strip()
        next_path = _next((form.get('next') or ['/'])[0])
        if not _same(given, code):
            await asyncio.sleep(1)  # slows down guessing
            return page(next_path, wrong=True)
        response = RedirectResponse(next_path, status_code=303)
        response.set_cookie(COOKIE, token(code), max_age=365 * 86400, httponly=True, samesite='lax', secure=_https(request))
        return response
    if _same(request.cookies.get(COOKIE, ''), token(code)):
        return await call_next(request)
    if path.startswith('/api/'):
        return JSONResponse({'detail': 'Access code needed: reload the page. / 需要访问码，请刷新页面。'}, status_code=401)
    return page(_next(path + ('?' + request.url.query if request.url.query else '')))
