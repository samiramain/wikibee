"""Build the claude.ai artifact version of WikiBee from the GitHub Pages site.

Usage: python3 tools/build_artifact.py
Writes .artifact/index.html: the same page without the <!doctype>/<html>/<head>/<body>
wrapper, because the artifact host adds its own. Publish that file to the existing
artifact URL, with the content/, img/ and media/ files alongside it (see CLAUDE.md).
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'index.html')).read()

head = src[src.index('<head>') + len('<head>'):src.index('</head>')]
body = src[src.index('<body>') + len('<body>'):src.rindex('</body>')]

# Drop the standalone-only tags (charset, viewport, robots, og, favicon, reset) that precede <title>.
head = head[head.index('<title>'):]
head = head.replace('</title>\n', '</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n', 1)

out_dir = os.path.join(ROOT, '.artifact')
os.makedirs(out_dir, exist_ok=True)
with open(os.path.join(out_dir, 'index.html'), 'w') as f:
    f.write(head.strip() + '\n' + body.strip() + '\n')
print('wrote', os.path.join(out_dir, 'index.html'))
