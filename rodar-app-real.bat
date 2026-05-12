@echo off
cd /d "%~dp0"

set "NODE_DIR=%~dp0..\node-v24.15.0-win-x64"
set "PATH=%NODE_DIR%;%PATH%"

if not exist "%NODE_DIR%\npm.cmd" (
  echo Node.js portatil nao encontrado em:
  echo %NODE_DIR%
  echo.
  echo Baixe ou extraia o Node.js novamente antes de rodar o projeto.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Instalando dependencias...
  call "%NODE_DIR%\npm.cmd" install
)

if not exist .env.local (
  echo Criando .env.local...
  copy .env.example .env.local >nul
)

if not exist data\db.txt (
  echo Criando dados iniciais...
  call "%NODE_DIR%\npm.cmd" run seed:admin
)

echo Iniciando aplicativo real em http://localhost:3000
call "%NODE_DIR%\npm.cmd" run dev
