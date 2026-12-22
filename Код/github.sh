#!/bin/bash
# Сохранить правки на GitHub: bash Код/github.sh "что изменилось"
set -euo pipefail
cd "$(dirname "$0")/.."
git add -A
git diff --cached --quiet || git commit -qm "${1:-Правки сайта}"
git push -q -u origin main
echo "Готово: https://github.com/raitem-stud/nedvizhimost-klyuch"
