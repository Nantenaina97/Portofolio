#!/usr/bin/env bash
cd "$(dirname "$0")"
echo "Portfolio sur http://localhost:8080 (Ctrl+C pour arrêter)"
if command -v python3 >/dev/null; then
  (sleep 1; xdg-open http://localhost:8080 2>/dev/null || open http://localhost:8080 2>/dev/null) &
  python3 -m http.server 8080
else
  xdg-open index.html 2>/dev/null || open index.html
fi
