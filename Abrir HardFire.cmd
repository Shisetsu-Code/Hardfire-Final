@echo off
rem HardFire de uso manual (puerto 8765, ventana visible)
cd /d "%~dp0"
start "" node_modules\electron\dist\electron.exe . --hardfire-visible
