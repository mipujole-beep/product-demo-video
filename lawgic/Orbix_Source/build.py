import json,sys
from pathlib import Path
def build(n):
 d=85 if n=="85" else 30;v=int(n=='vertical')
 html=Path('template.txt').read_text().replace('duration="48"',f'duration="{d}"').replace('D=48,V=0',f'D={d},V={v}')
 if v:html=html.replace('1920" data-height="1080','1080" data-height="1920').replace('1920" height="1080','1080" height="1920')
 Path('index.html').write_text(html)
if __name__=='__main__':build(sys.argv[1])
