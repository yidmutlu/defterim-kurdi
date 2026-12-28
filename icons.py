# src/icon.svg -> the three app icons
import subprocess, os, glob, tempfile
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(tempfile.gettempdir(), 'ku-icon.png')
edge = next(p for p in [r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe', r'C:\Program Files\Google\Chrome\Application\chrome.exe', r'C:\Program Files\Microsoft\Edge\Application\msedge.exe'] if os.path.exists(p))
subprocess.run([edge, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--window-size=512,512', '--user-data-dir=' + tempfile.mkdtemp(), '--screenshot=' + out, 'file:///' + os.path.join(here, 'src', 'icon.svg').replace('\\', '/')], check=True, timeout=50, capture_output=True)
im = Image.open(out).convert('RGB').crop((0, 0, 1024, 1024))
for n in (180, 192, 512): im.resize((n, n), Image.LANCZOS).save(os.path.join(here, f'icon-{n}.png'), optimize=True)
