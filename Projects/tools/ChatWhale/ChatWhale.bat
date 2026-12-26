@echo off
cd /d "%~dp0"
where pythonw >nul 2>nul
if not errorlevel 1 (
  start "" pythonw server.py
  exit /b 0
)
where pyw >nul 2>nul
if not errorlevel 1 (
  start "" pyw -3 server.py
  exit /b 0
)
where python >nul 2>nul
if not errorlevel 1 (
  start "" /min python server.py
  exit /b 0
)
where py >nul 2>nul
if not errorlevel 1 (
  start "" /min py -3 server.py
  exit /b 0
)
echo Python 3 was not found. Install Python 3 and run server.py.
pause
