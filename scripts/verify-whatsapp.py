import concurrent.futures
import json
import pathlib
import sys
import urllib.parse
import urllib.request
from html.parser import HTMLParser

EXPECTED = 'Hi, I’d like to enquire about a session. I understand the minimum booking is two hours, starting at €250.\n\nPreferred date and time: \nNumber of drivers: \nRace series: \nCars needed: \nBringing my own coach: [yes/no]'
class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            href = dict(attrs).get('href') or ''
            if 'wa.me/' in href or 'api.whatsapp.com/' in href:
                self.links.append(href)

def check(path):
    relative = path.relative_to('out').as_posix()
    route = '/' if relative == 'index.html' else '/' + relative.removesuffix('.html')
    if '--live' in sys.argv:
        req = urllib.request.Request('https://algarvesimracing.com' + route, headers={'User-Agent': 'Mozilla/5.0', 'Cache-Control': 'no-cache'})
        with urllib.request.urlopen(req, timeout=45) as response:
            text = response.read().decode()
    else:
        text = path.read_text()
    parser = Links()
    parser.feed(text)
    assert parser.links, f'{route}: no WhatsApp links'
    for href in parser.links:
        url = urllib.parse.urlsplit(href)
        assert url.netloc == 'wa.me' and url.path == '/351910673344', (route, href)
        assert urllib.parse.parse_qs(url.query, keep_blank_values=True).get('text') == [EXPECTED], (route, href)
    return {'route': route, 'whatsapp_links': len(parser.links), 'exact_draft': True}

paths = sorted(p for p in pathlib.Path('out').rglob('*.html') if p.name != '404.html')
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(check, paths))
print(json.dumps({'mode': 'live' if '--live' in sys.argv else 'local', 'routes': results, 'total_routes': len(results), 'total_links': sum(r['whatsapp_links'] for r in results)}, ensure_ascii=False, indent=2))
