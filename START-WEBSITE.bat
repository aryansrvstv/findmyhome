@echo off
setlocal
cd /d "%~dp0"
title Find My Home - Setup
if not exist "package.json" goto failed
if exist ".env.local" goto install
set "OLD=%USERPROFILE%\Downloads\find-my-home-mocha\find-my-home\.env.local"
if exist "%OLD%" goto copyenv
set "OLD=%USERPROFILE%\Downloads\find-my-home-mocha (1)\find-my-home\.env.local"
if exist "%OLD%" goto copyenv
echo Existing database configuration was not found in the usual folder.
echo Copy .env.local from your old working project into this folder, then run this file again.
pause
exit /b 1
:copyenv
copy /Y "%OLD%" ".env.local" >nul
if errorlevel 1 goto failed
:install
echo [1/4] Installing dependencies...
call npm.cmd install
if errorlevel 1 goto failed
echo [2/4] Running validation tests...
call npm.cmd test
if errorlevel 1 goto failed
echo [3/4] Preparing sample listings...
call npm.cmd run seed
if errorlevel 1 goto failed
echo [4/4] Starting website. Open the Local URL printed below.
call npm.cmd run dev
if errorlevel 1 goto failed
exit /b 0
:failed
echo Setup could not finish. Check the error above. Do not share your .env.local contents.
pause
exit /b 1
