"""Rebuild the reference part of wolfpak/guide/index.html from docs/controls.md."""
import re, markdown
md = open('docs/controls.md').read()
m = re.search(r'^# .*\(v([\d.]+)', md, re.M)
ver = m.group(1) if m else None
md = re.sub(r'^# .*\n', '', md, count=1)
lines, out = md.split('\n'), []
for i, l in enumerate(lines):  # lists need a blank line before them
    if re.match(r'\s*[-*] ', l) and out and out[-1].strip() and not re.match(r'\s*[-*] |\s{2,}\S', out[-1]):
        out.append('')
    out.append(l)
html = markdown.markdown('\n'.join(out), extensions=['tables', 'toc'])
html = html.replace('<table>', '<div class="table-wrap"><table class="ref">').replace('</table>', '</table></div>')
heads = re.findall(r'<h2 id="([^"]+)">([^<]+)</h2>', html)
toc = ' · '.join(f'<a href="#{i}">{(t.strip().title() if t.isupper() and t.strip() != 'MIDI' else t)}</a>' for i, t in heads)
p = 'wolfpak/guide/index.html'
s = open(p).read()
start = s.index('<p class="toc">')
end = s.index('    </div>\n  </section>', start)
s = s[:start] + f'<p class="toc"><strong>Reference:</strong> {toc}</p>\n' + html + '\n' + s[end:]
if ver:
    s = re.sub(r'<p class="muted">Version [^<]*?\. Need', f'<p class="muted">Version {ver} (beta). Need', s, count=1)
open(p, 'w').write(s)
print(ver, [i for i, _ in heads])
