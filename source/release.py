#!/usr/bin/env python3
"""Builds the folder that goes on the web: python3 release.py <output folder> [https://web-address/]
Every build gets its own version, taken from the contents, so installed copies know when to update."""
import hashlib, json, pathlib, re, shutil, sys
src = pathlib.Path(__file__).resolve().parent
out = pathlib.Path(sys.argv[1]); url = sys.argv[2].rstrip('/') + '/' if len(sys.argv) > 2 else ''
code = ['style.css', 'questions.js', 'engine.js', 'flyers.js', 'weather.js', 'scene.js', 'install.js', 'app.js']
if out.exists():
    for p in out.iterdir():                       # leave git's own files alone
        if p.name.startswith('.git') or p.name in ('README.md', 'CNAME', 'source'): continue
        shutil.rmtree(p) if p.is_dir() else p.unlink()
out.mkdir(parents=True, exist_ok=True)
for f in code: shutil.copyfile(src / f, out / f)
for d in ('art', 'app-files/icons', 'app-files/fonts'):
    (out / pathlib.Path(d).name).mkdir(exist_ok=True)
    for f in (src / d).iterdir(): shutil.copyfile(f, out / pathlib.Path(d).name / f.name)
shutil.copyfile(src / 'app-files/manifest.webmanifest', out / 'manifest.webmanifest')
page = (src / 'index.html').read_text()
page = re.sub(r'<meta name="claude:search"[^>]*>\n', '', page)
page = re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>', '<link rel="stylesheet" href="fonts/fonts.css">', page)
page = page.replace('<title>Rarefy daily flight</title>', '<title>Rarefy</title>')
head = '''<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-180.png">
<meta name="theme-color" content="#16213f">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Rarefy">
<meta property="og:title" content="Rarefy">
<meta property="og:description" content="Pick calm or storm, name something rare, and land before you drop.">
<meta property="og:type" content="website">
'''
if url: head += f'<meta property="og:url" content="{url}">\n<meta property="og:image" content="{url}icons/preview.jpg">\n<meta name="twitter:card" content="summary_large_image">\n'
assert page.count('</head>') == 1 and 'fonts/fonts.css' in page
(out / 'index.html').write_text(page.replace('</head>', head + '</head>'))
(out / '.nojekyll').write_text('')
files = sorted(str(p.relative_to(out)) for p in out.rglob('*') if p.is_file() and not any(x.startswith('.git') or x == 'source' for x in p.relative_to(out).parts) and p.name not in ('README.md', 'CNAME', '.nojekyll', 'sw.js', 'preview.jpg', 'index.html'))
h = hashlib.sha256()
for f in ['index.html'] + files: h.update(f.encode()); h.update((out / f).read_bytes())
sw = (src / 'app-files/sw.js').read_text(); h.update(sw.encode()); version = h.hexdigest()[:10]
(out / 'sw.js').write_text(sw.replace('__VERSION__', version).replace('__FILES__', json.dumps(['./'] + files)))
print('version', version, len(files) + 1, 'files', round(sum((out / f).stat().st_size for f in files) / 1e6, 2), 'MB')
