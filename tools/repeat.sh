set -eu
MAKEFUN_OUTPUT_DIR=out node main.ts
find out -type f -print0 | sort -z | xargs -0 sha256sum > /tmp/wakeglass-first.txt
MAKEFUN_OUTPUT_DIR=out node main.ts
find out -type f -print0 | sort -z | xargs -0 sha256sum > /tmp/wakeglass-repeat.txt
cmp /tmp/wakeglass-first.txt /tmp/wakeglass-repeat.txt
wc -c out/dossier.json
