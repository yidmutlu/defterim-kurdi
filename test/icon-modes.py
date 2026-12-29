# the French and the Kurmancî icon side by side: normal, clear, tinted (an imitation of the iPhone)
import os
from PIL import Image, ImageDraw, ImageOps
S=180; W=Image.new('RGB',(S*3+80,S*2+60)); px=W.load()
for y in range(W.height):
    for x in range(W.width): px[x,y]=(60+x*120//W.width,90+y*90//W.height,150-x*60//W.width)
m=Image.new('L',(S*4,S*4),0); ImageDraw.Draw(m).rounded_rectangle((0,0,S*4-1,S*4-1),160,fill=255); m=m.resize((S,S))
for r,p in enumerate([os.path.join(os.environ.get('DEFTERIM', os.path.expanduser('~/Desktop/defterim')), 'icon-180.png'),'icon-180.png']):
    im=Image.open(p).convert('RGB'); g=im.convert('L'); y=20+r*(S+20); W.paste(im,(20,y),m)
    a=(40+S,y); bg=Image.blend(W.crop((a[0],y,a[0]+S,y+S)),Image.new('RGB',(S,S),(255,)*3),.14); W.paste(Image.composite(Image.new('RGB',(S,S),(255,)*3),bg,g.point(lambda v:max(0,int((v-22)*255/220)))),a,m)
    W.paste(ImageOps.colorize(g,(14,18,24),(120,190,255)),(60+2*S,y),m)
W.save('test/ikon-onizleme.png')
