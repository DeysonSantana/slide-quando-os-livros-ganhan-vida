@echo off
cd /d "%~dp0"
echo Iniciando servidor local para a Versao 3 (YouTube incorporado direto nos slides)...
start "" http://localhost:8090
python -m http.server 8090 --bind 127.0.0.1
pause
