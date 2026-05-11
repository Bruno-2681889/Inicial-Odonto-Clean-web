@echo off
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo Node.js/npm nao encontrado.
  echo Instale o Node.js LTS em https://nodejs.org/
  pause
  exit /b 1
)

if not exist node_modules (
  echo Instalando dependencias...
  call npm install
)

if not exist .env.local (
  echo Criando .env.local...
  copy .env.example .env.local >nul
)

if not exist data\db.txt (
  echo Criando dados de exemplo...
  call npm run seed:admin
)

echo Iniciando projeto em http://localhost:3000
call npm run dev
