#!/usr/bin/env python3
"""Fetch CABAL EU news from PlayThisGame once per run and write local JSON."""
from __future__ import annotations

import json, os, re, sys, time
from datetime import datetime, timezone
from html.parser import HTMLParser
from urllib.parse import urljoin
from urllib.request import Request, urlopen

BASE = "https://cabaleu.playthisgame.com"
LIST_URL = BASE + "/en/news/List"
OUT = "assets/live-news.json"
UA = "Mozilla/5.0 (compatible; CABALHUCommunityNews/1.0)"

class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links=[]; self.current=None
    def handle_starttag(self, tag, attrs):
        if tag.lower() == 'a':
            d=dict(attrs); href=d.get('href','')
            if re.search(r'/en/(?:all|news)/Content/', href):
                self.current=[urljoin(BASE,href), []]
    def handle_data(self, data):
        if self.current: self.current[1].append(data)
    def handle_endtag(self, tag):
        if tag.lower()=='a' and self.current:
            href, parts=self.current
            text=' '.join(' '.join(parts).split())
            self.links.append((href,text)); self.current=None

class DetailParser(HTMLParser):
    def __init__(self):
        super().__init__(); self.h1=[]; self.text=[]; self.in_h1=False
    def handle_starttag(self,tag,attrs):
        if tag.lower()=='h1': self.in_h1=True
    def handle_endtag(self,tag):
        if tag.lower()=='h1': self.in_h1=False
    def handle_data(self,data):
        if self.in_h1: self.h1.append(data)
        self.text.append(data)

def fetch(url):
    req=Request(url,headers={'User-Agent':UA,'Accept-Language':'en-US,en;q=0.8'})
    with urlopen(req,timeout=30) as r:
        return r.read().decode('utf-8','replace')

def clean(s): return ' '.join(s.split())

def parse_list(html):
    p=LinkParser(); p.feed(html)
    seen=set(); out=[]
    date_re=re.compile(r'(?P<date>\d{2}/\d{2}/\d{4})')
    for url,text in p.links:
        if url in seen: continue
        seen.add(url)
        m=date_re.search(text)
        if not m: continue
        date=m.group('date')
        after=clean(text[m.end():])
        # The list text is: date + title + short description. Keep it as fallback only.
        out.append({'url':url,'date':date,'title':after,'text':after})
    return out

def enrich(item):
    try:
        html=fetch(item['url']); p=DetailParser(); p.feed(html)
        title=clean(' '.join(p.h1))
        if title: item['title']=title
        # Keep a compact source description from the list; do not copy full article text.
        item['tag']='HIVATALOS CABAL EU'
    except Exception as e:
        print(f"warning: could not enrich {item['url']}: {e}", file=sys.stderr)
        item['tag']='HIVATALOS CABAL EU'
    return item

def load_existing():
    if not os.path.exists(OUT): return []
    try:
        with open(OUT,encoding='utf-8') as f: return json.load(f).get('items',[])
    except Exception: return []

def main():
    html=fetch(LIST_URL)
    listed=parse_list(html)
    old=load_existing(); old_by_url={x.get('url'):x for x in old if x.get('url')}
    new=[]
    for item in listed:
        if item['url'] not in old_by_url:
            new.append(enrich(item)); time.sleep(0.15)
        else:
            # Update title/date if the list ever corrects metadata.
            x=old_by_url[item['url']]
            x['date']=item['date']; x['title']=x.get('title') or item['title']
    merged=list(old_by_url.values())
    for item in new: merged.append(item); old_by_url[item['url']]=item
    # Sort newest first. ISO conversion is unambiguous for the site's MM/DD/YYYY format.
    def key(x):
        try: return datetime.strptime(x.get('date',''),'%m/%d/%Y')
        except Exception:
            return datetime.min
    merged=sorted(merged,key=key,reverse=True)[:200]
    payload={'source':LIST_URL,'updated_at':datetime.now(timezone.utc).isoformat(),'items':merged}
    os.makedirs(os.path.dirname(OUT),exist_ok=True)
    with open(OUT,'w',encoding='utf-8') as f: json.dump(payload,f,ensure_ascii=False,indent=2)
    print(f"Saved {len(merged)} news items; {len(new)} new.")

if __name__=='__main__': main()
