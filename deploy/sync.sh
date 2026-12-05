#!/bin/sh
# Mantém o site publicado em dia com o conteúdo.
#  - REPO_URL definido: clona/atualiza o repositório Git (GitHub) a cada INTERVAL segundos.
#  - REPO_URL vazio:     usa a cópia local montada em /src.
# Compila com Hugo em /public/releases/<rev> e troca o link /public/current de forma atômica,
# então o nginx nunca serve um site pela metade. Se a compilação falhar, o site anterior continua no ar.
set -u
INTERVAL="${INTERVAL:-60}"
BRANCH="${BRANCH:-main}"
LAST=""
mkdir -p /public/releases

while true; do
  if [ -n "${REPO_URL:-}" ]; then
    if [ ! -d /work/.git ]; then
      rm -rf /work && git clone --quiet --depth 1 --branch "$BRANCH" "$REPO_URL" /work || { sleep "$INTERVAL"; continue; }
    else
      git -C /work fetch --quiet --depth 1 origin "$BRANCH" && git -C /work reset --quiet --hard FETCH_HEAD || { sleep "$INTERVAL"; continue; }
    fi
    SRC=/work
    REV=$(git -C /work rev-parse --short HEAD)
  else
    SRC=/src
    REV=$(find /src -type f -not -path '*/.git/*' -not -path '*/deploy/*' -exec md5sum {} + 2>/dev/null | sort | md5sum | cut -c1-12)
  fi

  if [ "$REV" != "$LAST" ]; then
    NAME="$REV-$(date +%s)"
    OUT="/public/releases/$NAME"
    if hugo --source "$SRC" --destination "$OUT" --noBuildLock --cacheDir /tmp/hugo_cache --minify --quiet; then
      ln -sfn "releases/$NAME" /public/current.tmp && mv -Tf /public/current.tmp /public/current
      echo "$(date -Iseconds) publicado $REV"
      LAST="$REV"
      ls -1dt /public/releases/* | tail -n +4 | xargs -r rm -rf
    else
      echo "$(date -Iseconds) ERRO ao compilar $REV — mantendo versão anterior" >&2
      rm -rf "$OUT"; LAST="$REV"
    fi
  fi
  sleep "$INTERVAL"
done
