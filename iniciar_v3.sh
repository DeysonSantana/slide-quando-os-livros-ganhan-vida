#!/usr/bin/env bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"
echo "Iniciando servidor local para a Versão 3 (com YouTube incorporado direto nos slides)..."
echo "Acesse: http://localhost:8090"
if command -v xdg-open >/dev/null 2>&1; then
  (sleep 1 && xdg-open "http://localhost:8090") &
fi
python3 -m http.server 8090 --bind 127.0.0.1
