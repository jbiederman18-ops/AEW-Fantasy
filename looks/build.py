"""Builds an offline trial copy of the app (sample scores, no database) plus the look files into OUT."""
import re, sys, shutil, pathlib
here = pathlib.Path(__file__).parent; out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
s = (here.parent / 'index.html').read_text()
s = re.sub(r'<script src="https://www\.gstatic\.com/firebasejs[^>]*></script>\n?', '', s)
s = re.sub(r'https://script\.google\.com/macros/s/[\w-]+/exec', '', s)
s = re.sub(r'<link rel="(manifest|apple-touch-icon[^"]*|icon)"[^>]*>\n?', '', s)
s = s.replace("fetch('config.json'", "Promise.reject('trial');(''").replace("belt.png", "belt.png")
s = s.replace('</head>', '<link rel="stylesheet" href="base.css">\n<link rel="stylesheet" id="look">\n</head>', 1)
i = s.rindex('</script>'); s = s[:i] + (here / 'demo.js').read_text() + s[i:]
(out / 'app.html').write_text(s)
for f in list(here.glob('*.css')) + [here / 'index.html', here.parent / 'belt.png']: shutil.copy(f, out / f.name)
