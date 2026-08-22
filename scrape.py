import urllib.request
from html.parser import HTMLParser
import re
import json

url = "https://designphoenixavgc.netlify.app/"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    # Find the script src
    scripts = re.findall(r'src="(/assets/[^"]+\.js)"', html)
    if scripts:
        js_url = url.rstrip('/') + scripts[0]
        req_js = urllib.request.Request(js_url, headers={'User-Agent': 'Mozilla/5.0'})
        js_content = urllib.request.urlopen(req_js).read().decode('utf-8')
        
        # Extract long strings that might be content
        strings = set(re.findall(r'"([A-Z][^"]{20,})"', js_content))
        for s in list(strings)[:30]:
            print(f"- {s}")
except Exception as e:
    print(e)
