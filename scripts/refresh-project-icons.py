#!/usr/bin/env python3
"""Refresh locally served icons from the reviewed manifest (Python 3.9+; sips on macOS for resizing)."""
import argparse, hashlib, ipaddress, json, socket, pathlib, re, shutil, struct, subprocess, tempfile, urllib.request, zlib
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit

ROOT = pathlib.Path(__file__).resolve().parents[1]
TARGET = ROOT / "arcade" / "project-icons"
MAX_BYTES = 1_250_000
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *_args, **_kwargs):
        raise ValueError("redirects are not trusted")

def validate(data):
    if not data.startswith(b"\x89PNG\r\n\x1a\n") or len(data) > MAX_BYTES:
        raise ValueError("expected a small PNG")
    at = 8
    output = bytearray(data[:8])
    dimensions = None
    for _ in range(3000):
        size, kind = struct.unpack_from(">I4s", data, at)
        end = at + 12 + size
        chunk = data[at:end]
        if end > len(data) or zlib.crc32(chunk[4:-4]) != int.from_bytes(chunk[-4:], "big"):
            raise ValueError("invalid PNG chunk")
        if kind == b"IHDR":
            width, height = struct.unpack_from(">II", chunk, 8)
            if dimensions or not (1 <= width <= 1024 and 1 <= height <= 1024):
                raise ValueError("invalid PNG dimensions")
            dimensions = width, height
        if kind in {b"IHDR",b"PLTE",b"tRNS",b"IDAT",b"IEND"}:
            output.extend(chunk)
        if kind == b"IEND":
            if not dimensions or end != len(data):
                raise ValueError("unexpected trailing data or missing dimensions")
            return bytes(output), dimensions
        at = end
    raise ValueError("PNG has too many chunks")

def fetch(url):
    u = urlsplit(url)
    if (u.scheme,u.netloc) != ("https","raw.githubusercontent.com") or u.query or u.fragment:
        raise ValueError("expected reviewed official GitHub source URL")
    req = urllib.request.Request(url, headers={"User-Agent":"RAA project-icons refresher"})
    with urllib.request.build_opener(NoRedirect()).open(req,timeout=20) as response:
        return response.read(MAX_BYTES+1)

def resize(data,wanted):
    if not shutil.which("sips"):
        raise ValueError("sips required for reviewed sources marked resize")
    with tempfile.TemporaryDirectory() as folder:
        source=pathlib.Path(folder)/"source.png"
        out=pathlib.Path(folder)/"icon.png"
        source.write_bytes(data)
        subprocess.run(["sips","-Z",str(wanted),str(source),"--out",str(out)],check=True,capture_output=True,timeout=15)
        return validate(out.read_bytes())[0]


# Deliberately finite, publisher-owned pages. No guessed domains or provider
# favicon APIs; candidates are displayed for review and do not write anything.
HOMEPAGES={
    "s2arm":"https://s2arm.com/",
    "utm":"https://mac.getutm.app/",
    "retroarch":"https://www.retroarch.com/",
    "dolphin":"https://dolphin-emu.org/",
    "ruffle":"https://ruffle.rs/",
    "openmw":"https://openmw.org/",
}

class IconLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.icons=[]
    def handle_starttag(self, tag, attrs):
        if tag != "link": return
        a=dict(attrs)
        if set((a.get("rel") or "").lower().split()).intersection({"icon","apple-touch-icon","apple-touch-icon-precomposed"}) and a.get("href"):
            self.icons.append(a["href"])

def candidates(page, html):
    p=IconLinks()
    p.feed(html)
    out=set()
    for link in p.icons:
        result=urlsplit(urljoin(page,link))
        if (result.scheme,result.netloc)!=("https",urlsplit(page).netloc): continue
        if not result.path.lower().endswith((".png",".ico",".webp",".svg")): continue
        out.add(result._replace(fragment="").geturl())
    return sorted(out)

def discover():
    opener=urllib.request.build_opener(urllib.request.ProxyHandler({}),NoRedirect())
    output={}
    for key,page in HOMEPAGES.items():
        try:
            hostname=urlsplit(page).hostname
            addresses=socket.getaddrinfo(hostname,443,type=socket.SOCK_STREAM)
            if not addresses or any(not ipaddress.ip_address(a[4][0]).is_global for a in addresses):
                raise ValueError("publisher resolved to a non-public address")
            req=urllib.request.Request(page,headers={"User-Agent":"RAA project icon candidate review"})
            with opener.open(req,timeout=5) as response:
                if response.headers.get_content_type()!="text/html": raise ValueError("expected HTML")
                doc=response.read(450001)
                if len(doc)>450000: raise ValueError("HTML exceeds bounded discovery size")
                output[key]={"publisher":page,"candidates":candidates(page,doc.decode("utf-8","replace"))}
        except (ValueError,OSError) as error:
            output[key]={"publisher":page,"candidates":[],"error":str(error)}
    print(json.dumps(output,indent=2))

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    group=parser.add_mutually_exclusive_group()
    group.add_argument("--discover",action="store_true",help="print review-only same-site candidates")
    group.add_argument("--check",action="store_true",help="offline integrity and integrity-lock validation")
    args=parser.parse_args()
    if args.discover:
        discover()
        return
    sources=json.loads((TARGET/"sources.json").read_text())
    lock=TARGET/"checksums.json"
    results={}
    payload={}
    for key,rule in sorted(sources.items()):
        if not re.fullmatch(r"[a-z0-9-]+",key): raise ValueError("invalid icon id")
        path=TARGET/(key+".png")
        if args.check:
            data=path.read_bytes()
            validate(data)
        else:
            data,dimensions=validate(fetch(rule["url"]))
            if rule.get("resize") and max(dimensions)>rule["resize"]:
                data=resize(data,rule["resize"])
            if len(data)>64_000: raise ValueError("display asset exceeds 64 KB")
            payload[path]=data
        results[key]=hashlib.sha256(data).hexdigest()
    if args.check:
        if results != json.loads(lock.read_text()) or (TARGET/"index.mjs").read_text() != "// Generated by scripts/refresh-project-icons.py\nexport default "+json.dumps(sorted(results))+";\n": raise ValueError("cached icon mismatch")
    else:
        for path,data in payload.items(): path.write_bytes(data)
        lock.write_text(json.dumps(results,indent=2)+"\n")
        (TARGET/"index.mjs").write_text("// Generated by scripts/refresh-project-icons.py\nexport default "+json.dumps(sorted(results))+";\n")
    print(f"{len(results)} verified project icons")
if __name__=="__main__":
    main()
