#!/usr/bin/env python3
"""Refresh links (not assets) for the catalog's exact public Switch title IDs."""
import argparse, json, pathlib, re, tempfile, os, urllib.request
ROOT = pathlib.Path(__file__).resolve().parents[1]
MANIFEST = ROOT / 'compat/game-icons.json'
ART_SOURCES = ROOT / 'compat/game-art-sources.json'
REV = 'cfe3d78e5b61e4a260ff808fcffa8c0838126b3d'
FEED = 'https://raw.githubusercontent.com/Marxally/switchicons/' + REV + '/data.json'
METADATA = 'https://github.com/Marxally/switchicons/blob/' + REV + '/data.json'
CAP = 4_500_000
TITLE = re.compile(r'[0-9A-F]{16}')
HASH = re.compile(r'[0-9a-f]{64}')
ICON = re.compile(r'https://img-eshop\.cdn\.nintendo\.net/i/[0-9a-f]{64}\.jpg')
ART = re.compile(r'https://assets[.]nintendo[.]com/image/upload/ar_16%3A9%2C(?:b_auto%3Aborder%2Cc_lpad|c_lpad%2Cw_1240)/b_white/f_auto/q_auto(?:/dpr_2[.]0)?/store/software/switch2/[0-9]{14}/[0-9a-f]{64}')
STORE_PAGE = re.compile(r'https://www[.]nintendo[.]com/us/store/products/[a-z0-9-]+-switch-2/')
CONSOLES = {'Nintendo Switch', 'Nintendo Switch 2'}

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *_a, **_kw):
        raise ValueError('unapproved redirect')

def keys(rows):
    indexes = {}
    for row in rows:
        ids = row.get('titleIds') if isinstance(row.get('titleIds'),list) else str(row.get('sourceId','')).split(',')
        valid = {v.strip().upper() for v in ids if isinstance(v,str) and TITLE.fullmatch(v.strip().upper())}
        platform = row.get('sourcePlatform')
        if len(valid) == 1 and platform in CONSOLES:
            title, = valid
            indexes.setdefault(title,set()).add(platform)
    return {k:next(iter(v)) for k,v in indexes.items() if len(v)==1}

def collect(data, wanted):
    if not isinstance(data,dict) or not isinstance(data.get('games'),list) or len(data['games'])>30000:
        raise ValueError('unexpected metadata shape')
    entries = {}
    ambiguous = set()
    for game in data['games']:
        if not isinstance(game,list) or len(game)<3 or not isinstance(game[0],str):
            continue
        title = game[0].upper()
        if not TITLE.fullmatch(title) or title not in wanted:
            continue
        value = game[2]
        if isinstance(value,str) and HASH.fullmatch(value):
            value = f'https://img-eshop.cdn.nintendo.net/i/{value}.jpg'
        if not isinstance(value,str) or not ICON.fullmatch(value):
            continue
        if title in entries and entries[title]['url'] != value:
            ambiguous.add(title)
        entries[title] = {'platform':wanted[title],'url':value}
    return {k:entries[k] for k in sorted(entries) if k not in ambiguous}

def check_storefront(wanted):
    art = json.loads(ART_SOURCES.read_text())
    if not isinstance(art,dict): raise ValueError('expected reviewed storefront links')
    for key,item in art.items():
        if (not isinstance(item,dict) or not TITLE.fullmatch(key) or wanted.get(key)!='Nintendo Switch 2'
            or item.get('platform')!='Nintendo Switch 2' or item.get('kind')!='storefront-artwork'
            or not ART.fullmatch(item.get('url','')) or not STORE_PAGE.fullmatch(item.get('source',''))):
            raise ValueError('stale or unsafe storefront artwork: '+key)
    return art

def check(data,wanted,art=None):
    if data.get('version')!=1 or data.get('region')!='US' or data.get('metadata')!=METADATA or not isinstance(data.get('icons'),dict):
        raise ValueError('invalid link index header')
    for key,value in data['icons'].items():
        if value.get('platform') != wanted.get(key) or key not in wanted or not (ICON.fullmatch(value.get('url','')) or value==(art or {}).get(key)):
            raise ValueError('stale or unsafe game icon: '+key)
    return data

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--refresh',action='store_true',help='fetch only small public metadata, never images')
    args = p.parse_args()
    wanted = keys([g for project in ('s2arm','nxnative','nx2apple') for g in json.loads((ROOT/'compat'/f'{project}.json').read_text())['games']])
    art = check_storefront(wanted)
    if not args.refresh:
        data = check(json.loads(MANIFEST.read_text()),wanted,art)
    else:
        with urllib.request.build_opener(NoRedirect()).open(FEED,timeout=15) as response:
            raw = response.read(CAP+1)
        if len(raw)>CAP: raise ValueError('metadata size cap exceeded')
        icons = collect(json.loads(raw),wanted)
        if not icons: raise ValueError('no exact IDs matched; keeping existing index')
        icons = dict(sorted((art | icons).items()))
        data = check({'version':1,'region':'US','metadata':METADATA,'icons':icons},wanted,art)
        if MANIFEST.exists():
            prior = json.loads(MANIFEST.read_text()).get('icons',{})
            eligible = set(prior).intersection(wanted)
            if len(eligible-set(icons))>max(3, len(eligible)//10):
                raise ValueError('unexpected coverage drop; keeping existing index')
        with tempfile.NamedTemporaryFile(mode='w',dir=MANIFEST.parent,delete=False) as out:
            tmp = out.name
            json.dump(data,out,indent=2)
            out.write('\n')
        try: os.replace(tmp,MANIFEST)
        finally:
            if os.path.exists(tmp): os.unlink(tmp)
    for platform in sorted(CONSOLES):
        total = list(wanted.values()).count(platform)
        matched = sum(v['platform']==platform for v in data['icons'].values())
        covers = sum(v['platform']==platform and v.get('kind')=='storefront-artwork' for v in data['icons'].values())
        print(f'{platform}: {matched}/{total} exact IDs with image URL ({covers} storefront artworks)')

if __name__=='__main__':
    main()
