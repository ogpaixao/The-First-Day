@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0\.."
title THE FIRST DAY - Apresentacao Mobile

echo ======================================================
echo                 THE FIRST DAY
echo             APRESENTACAO NO CELULAR
echo ======================================================
echo.
echo 1. O computador e o celular precisam estar na MESMA rede Wi-Fi.
echo 2. Quando o servidor iniciar, procure a linha "Network" abaixo.
echo 3. Digite no navegador do celular o endereco mostrado ali.
echo 4. Mantenha esta janela aberta durante a apresentacao.
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo ERRO: Node.js nao encontrado.
  echo Instale a versao LTS em https://nodejs.org/ e execute este arquivo novamente.
  echo.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo ERRO: npm nao encontrado. Reinstale o Node.js LTS marcando a opcao PATH.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\vite\bin\vite.js" (
  echo Instalando as dependencias do jogo. Esta etapa requer internet e ocorre apenas na primeira vez...
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo.
    echo ERRO ao instalar dependencias. Verifique a conexao com a internet e tente novamente.
    pause
    exit /b 1
  )
)

echo.
echo Servidor iniciando. Abra no celular o endereco da linha "Network".
echo Se o Windows perguntar sobre Firewall, permita em redes PRIVADAS.
echo.
call npm run dev:mobile

echo.
echo O servidor foi encerrado.
pause
