#!/usr/bin/env python3
"""Build the standalone GitHub Pages index.html from editable source files."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "source"
html = (SOURCE / "index.html").read_text(encoding="utf-8")
css = (SOURCE / "css" / "styles.css").read_text(encoding="utf-8")
js = (SOURCE / "js" / "app.js").read_text(encoding="utf-8")
css_ref = '<link rel="stylesheet" href="css/styles.css" />'
js_ref = '<script src="js/app.js"></script>'
if html.count(css_ref) != 1 or html.count(js_ref) != 1:
    raise SystemExit("Source template is missing or duplicates the expected CSS/JS references.")
html = html.replace(css_ref, "<style>\n" + css + "\n</style>", 1)
html = html.replace(js_ref, "<script>\n" + js + "\n</script>", 1)
(ROOT / "index.html").write_text(html, encoding="utf-8")
print("Built standalone index.html successfully.")
