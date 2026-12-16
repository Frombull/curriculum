#!/bin/sh
# Gera os PDFs do currículo a partir dos HTMLs, usando o Chrome instalado:
#   cv.html    -> public/CV_Marco_Di_Toro.pdf    (português)
#   cv-en.html -> public/CV_Marco_Di_Toro_EN.pdf (inglês)
# Defina CHROME com o caminho do executável se ele não estiver no lugar padrão.
set -e
cd "$(dirname "$0")"

if [ -z "$CHROME" ]; then
  for c in \
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
    "/c/Program Files/Google/Chrome/Application/chrome.exe" \
    "/c/Program Files (x86)/Google/Chrome/Application/chrome.exe"; do
    if [ -x "$c" ]; then CHROME="$c"; break; fi
  done
fi
if [ -z "$CHROME" ]; then
  echo "Chrome não encontrado: defina CHROME com o caminho do executável." >&2
  exit 1
fi

# O Chrome do Windows precisa de caminhos C:/..., não /c/...
DIR="$(pwd -W 2>/dev/null || pwd)"

render() {
  "$CHROME" --headless --disable-gpu --no-pdf-header-footer \
    --print-to-pdf="$DIR/../public/$2" "file:///${DIR#/}/$1"
}

render cv.html CV_Marco_Di_Toro.pdf
render cv-en.html CV_Marco_Di_Toro_EN.pdf
