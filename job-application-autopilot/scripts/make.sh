#!/usr/bin/env bash
# Build resume + cover letter for one job, convert to PDF, and clean PDF metadata.
# Usage: bash make.sh <data-dir> <job.json> [out-dir]
# Needs: node + npm package "docx", LibreOffice (soffice), python3 + pypdf.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DATA="$1"; JOB="$2"; OUT="${3:-out}"
node -e "require('docx')" 2>/dev/null || npm install --prefix "$HERE" docx >/dev/null
NODE_PATH="$HERE/node_modules:${NODE_PATH:-}" node "$HERE/build.js" --data "$DATA" --job "$JOB" --out "$OUT"
cd "$OUT"
soffice --headless --convert-to pdf ./*.docx >/dev/null 2>&1
python3 - <<'EOF'
import glob, json, os
from pypdf import PdfReader, PdfWriter
author = os.environ.get("RESUME_AUTHOR", "")
for f in glob.glob("*.pdf"):
    r = PdfReader(f); w = PdfWriter()
    for p in r.pages: w.add_page(p)
    w.add_metadata({"/Author": author, "/Title": f[:-4], "/Creator": "", "/Producer": ""})
    w.write(f)
    print(f, f"{len(r.pages)} page(s)", "<- check length" if len(r.pages) > 2 else "")
EOF
