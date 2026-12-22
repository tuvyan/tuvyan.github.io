#!/usr/bin/env python3
"""Build a sitemap from the public article catalog and curated section pages."""
import json, re
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
from xml.etree import ElementTree as ET
ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://tuvyan.github.io/'
NS = 'http://www.sitemaps.org/schemas/sitemap/0.9'
MAJOR = ["index.html","about.html","vanaw.html","vinanaw.html","dictionary/index.html","gus-saboy-memorial.html","music.html","caravan-album.html","paperspublications.html","photography/index.html","scott-saboy-blog.html","family-writings.html","heritage-catalogue.html","heritage-collections.html","community-consultation.html","visitors.html","english-learning/index.html","tutorials/index.html"]
EXCLUDE = {'checkout.html','subscription.html','editor.html','ielts-tutorial.html','vinanaw-review.html','archive-search.html'}
def safe(p):
    return (isinstance(p, str) and re.fullmatch(r'[A-Za-z0-9_./%\-]+\.html',p)
            and not p.startswith('/') and '..' not in p.split('/')
            and not p.startswith(('studio/','search/','guest-comments/')) and p not in EXCLUDE)
def page_url(p):
    if p == 'index.html': return BASE
    return BASE + (p[:-10] if p.endswith('/index.html') else p)
class Head(HTMLParser):
    def __init__(self):
        super().__init__(); self.noindex=False; self.canonical=None; self.redirect=False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag=='meta' and (a.get('name') or '').lower() in ('robots','googlebot','bingbot'):
            if re.search(r'\b(noindex|none)\b',a.get('content') or '',re.I): self.noindex=True
        if tag=='meta' and (a.get('http-equiv') or '').lower()=='refresh': self.redirect=True
        if tag=='link' and 'canonical' in (a.get('rel') or '').lower().split():
            self.canonical = a.get('href')
def build():
    candidates = set(MAJOR)
    for f in ('articles.json','english-learning/starter-articles.json'):
        if (ROOT/f).is_file():
            for item in json.loads((ROOT/f).read_text(encoding='utf-8')):
                if isinstance(item,dict) and safe(item.get('file')): candidates.add(item['file'])
    for node in ET.parse(ROOT/'english-learning/sitemap.xml').getroot().iter('{'+NS+'}loc'):
        if node.text and node.text.startswith(BASE):
            p=node.text[len(BASE):]
            if p.endswith('/'): p+='index.html'
            if safe(p): candidates.add(p)
    urls=set()
    for p in sorted(candidates):
        if not safe(p) or not (ROOT/p).is_file(): continue
        h=Head()
        # Metadata is in the head; avoid parsing large scripts and article bodies.
        data=(ROOT/p).read_text(encoding='utf-8',errors='replace')
        h.feed(re.split(r'</head\s*>',data,maxsplit=1,flags=re.I)[0])
        if h.noindex or h.redirect: continue
        u=page_url(p)
        if h.canonical and urljoin(u,h.canonical)!=u: continue
        if urlsplit(u).netloc=='tuvyan.github.io': urls.add(u)
    from xml.sax.saxutils import escape
    result='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="'+NS+'">\n'
    result+=''.join('  <url><loc>'+escape(u)+'</loc></url>\n' for u in sorted(urls))
    (ROOT/'sitemap.xml').write_text(result+'</urlset>\n',encoding='utf-8')
    print('Sitemap URLs:',len(urls))
if __name__=='__main__': build()
