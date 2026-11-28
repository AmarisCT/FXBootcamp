#!/bin/bash
# Rebuilds ../index.html from the source files in this folder.
# Add a course or strategy by dropping in a new c-*.js file (loaded in sorted order).
cd "$(dirname "$0")"
OUT=../index.html
cat p1-head.html p2-core.js > "$OUT"
for f in $(ls c-*.js | sort); do cat "$f" >> "$OUT"; echo >> "$OUT"; done
cat p4-app.js tail.html >> "$OUT"
python3 - <<'PY'
s=open('../index.html').read()
open('/tmp/fx.js','w').write(s[s.rindex('<script>')+8:s.rindex('</script>')])
PY
node --check /tmp/fx.js && echo "syntax ok"
