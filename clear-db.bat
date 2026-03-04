@echo off
echo.
echo Clearing database...
echo IMPORTANT: Stop the backend first (Ctrl+C in the blue window) if it's running.
echo.
pause
cd backend
python clear_database.py
cd ..
echo.
pause
