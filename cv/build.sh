#!/bin/sh
# Gera public/CV_Marco_Di_Toro.pdf a partir de cv.html, usando o Chrome instalado.
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/../public/CV_Marco_Di_Toro.pdf" "file://$PWD/cv.html"
