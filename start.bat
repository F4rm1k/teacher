@echo off
set PORT=3000
set BROWSER=none

echo Освобождаем порт %PORT%...
for /f "tokens=5" %%a in ('netstat -ano 2^>nul ^| findstr ":%PORT% " ^| findstr LISTENING 2^>nul') do (
    echo Завершаем процесс %%a
    taskkill /PID %%a /F >nul 2>&1
)

echo.
echo Запускаем на http://localhost:%PORT%
echo.
cmd /k "npm run dev -- --port %PORT%"
