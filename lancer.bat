@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Lancement du portfolio sur http://localhost:8080 (Ctrl+C pour arreter)
where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8080
  python -m http.server 8080
) else (
  where py >nul 2>nul
  if %errorlevel%==0 (
    start "" http://localhost:8080
    py -m http.server 8080
  ) else (
    echo Python introuvable : ouverture directe de index.html
    start "" index.html
  )
)
