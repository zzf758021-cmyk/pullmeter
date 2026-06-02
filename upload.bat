@echo off
REM PullMeter upload script — Windows
REM Usage: Double-click or run from terminal
REM Prerequisite: SSH key configured on VPS

echo Building site...
call npm run build
if %ERRORLEVEL% neq 0 (
    echo Build failed! Check errors above.
    pause
    exit /b 1
)

echo Uploading to VPS...
scp -r dist\* root@YOUR_VPS_IP:/var/www/pullmeter/

if %ERRORLEVEL% equ 0 (
    echo Upload complete! Visit https://pullmeter.com
) else (
    echo Upload failed! Check VPS IP and SSH connection.
)

pause
