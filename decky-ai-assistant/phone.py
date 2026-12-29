"""Phone sign-in page: open the official page on a phone, send the shown code back to this device.

Runs only while a sign-in is waiting, on the local network address, behind an unguessable path.
The code is useless without the verifier kept by the CLI that started the sign-in.
"""
import asyncio as a, contextlib, hmac, html, re, secrets, socket
from urllib.parse import parse_qs, urlsplit

HEAD='''HTTP/1.1 %s\r
Content-Type: text/html; charset=utf-8\r
Cache-Control: no-store\r
Referrer-Policy: no-referrer\r
X-Frame-Options: DENY\r
X-Content-Type-Options: nosniff\r
Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; form-action 'self'\r
Connection: close\r
Content-Length: %d\r
\r
'''
PAGE='''<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Decky AI Assistant</title><style>:root{color-scheme:light dark}body{font:17px/1.6 -apple-system,sans-serif;max-width:480px;margin:auto;padding:24px}
h1{font-size:22px}a,button{display:block;width:100%%;box-sizing:border-box;padding:14px;border:0;border-radius:12px;background:#146c5c;color:#fff;font:600 17px/1.4 -apple-system,sans-serif;text-align:center;text-decoration:none}
textarea{width:100%%;box-sizing:border-box;height:96px;font-size:16px;padding:10px;margin:0 0 12px;border-radius:10px;border:1px solid #888}h2{font-size:17px;margin:28px 0 8px}</style><body>%s</body></html>'''
FORM='''<h1>%s 로그인</h1><h2>1. 로그인하고 코드 복사</h2><a href="%s" target="_blank" rel="noopener noreferrer">공식 로그인 화면 열기</a><p>열린 화면의 주소가 <b>%s</b>인지 확인하세요.</p>
<h2>2. 이 화면으로 돌아와 코드 붙여넣기</h2><form method="post"><textarea name="code" required autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="로그인 코드"></textarea><button>스팀덱으로 보내기</button></form>
<p>내 스팀덱의 QR을 직접 찍었을 때만 사용하세요.</p>'''
SENT='<h1>코드를 보냈어요</h1><p>이 화면은 닫아도 됩니다. 스팀덱에서 결과를 확인하세요.</p>'
BAD='<h1>코드를 확인하세요</h1><p>코드 전체를 복사했는지 확인하고, 이전 화면으로 돌아가 다시 붙여 넣으세요.</p>'

def address():
    # Address of the network in use. Connecting a UDP socket sends nothing.
    with socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as s:
        s.connect(('192.0.2.1',9))
        return s.getsockname()[0]

class PhonePage:
    def __init__(self,name,url,send,host=None):
        self.name,self.url,self.send,self.host=name,url,send,host
        self.path='/'+secrets.token_urlsafe(18)
        self.used=False

    async def __aenter__(self):
        host=self.host or address()
        self.server=await a.start_server(self._serve,host,0,limit=8192)
        self.link=f'http://{host}:{self.server.sockets[0].getsockname()[1]}{self.path}'
        return self

    async def __aexit__(self,*_):
        self.server.close()

    async def _serve(self,reader,writer):
        try:
            async with a.timeout(15): status,body=await self._answer(reader)
            data=(PAGE%body).encode()
            writer.write((HEAD%(status,len(data))).encode()+data)
            await writer.drain()
        except (TimeoutError,OSError,ValueError,EOFError,a.LimitOverrunError): pass
        finally:
            writer.close()
            with contextlib.suppress(OSError): await writer.wait_closed()

    async def _answer(self,reader):
        head=(await reader.readuntil(b'\r\n\r\n')).decode('latin1')
        method,path,_=head.split('\r\n',1)[0].split(' ',2)
        if not hmac.compare_digest(path.encode('latin1'),self.path.encode()): return '404 Not Found','<h1>404</h1>'
        if self.used: return '200 OK',SENT
        if method=='GET': return '200 OK',FORM%(html.escape(self.name),html.escape(self.url,quote=True),html.escape(urlsplit(self.url).hostname))
        if method!='POST': return '405 Method Not Allowed','<h1>405</h1>'
        size=re.search(r'(?im)^content-length:\s*(\d{1,5})\s*$',head)
        if not size or int(size[1])>8192: return '413 Content Too Large',BAD
        form=parse_qs((await reader.readexactly(int(size[1]))).decode('utf-8','replace'))
        code=''.join(form.get('code',[''])[0].split())
        if not re.fullmatch(r'[!-~]{8,4096}',code): return '400 Bad Request',BAD
        self.used=True
        await self.send(code)
        return '200 OK',SENT
