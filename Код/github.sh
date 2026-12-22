#!/bin/bash
# Сохранить правки на GitHub и обновить сайт: bash Код/github.sh "что изменилось"
set -euo pipefail
cd "$(dirname "$0")/.."
msg="${1:-Правки сайта}"
git add -A
git diff --cached --quiet || git commit -qm "$msg"
git push -q -u origin main
# ветка gh-pages: копия site/ с адресами под GitHub
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT
python3 Код/pages.py "$tmp/site"
export GIT_DIR="$PWD/.git" GIT_INDEX_FILE="$tmp/index"
(cd "$tmp/site" && git --work-tree=. add -Af .)
tree="$(git write-tree)"
parent="$(git rev-parse -q --verify refs/heads/gh-pages || true)"
commit="$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "$msg")"
git update-ref refs/heads/gh-pages "$commit"
git push -q origin gh-pages
echo "Готово: https://raitem-stud.github.io/nedvizhimost-klyuch/ (обновится через 1-2 минуты)"
