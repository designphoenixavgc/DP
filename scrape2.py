import urllib.request
import re
import json

url = "https://designphoenixavgc.netlify.app/"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    scripts = re.findall(r'src="(/assets/[^"]+\.js)"', html)
    if scripts:
        js_url = url.rstrip('/') + scripts[0]
        req_js = urllib.request.Request(js_url, headers={'User-Agent': 'Mozilla/5.0'})
        js_content = urllib.request.urlopen(req_js).read().decode('utf-8')
        
        strings = set(re.findall(r'"([a-zA-Z0-9\s,\.\-&;!\'\(\)@]{20,})"', js_content))
        with open('extracted_text.txt', 'w') as f:
            for s in sorted(list(strings)):
                f.write(f"{s}\n")
        print(f"Extracted {len(strings)} strings")
except Exception as e:
    print(e)
