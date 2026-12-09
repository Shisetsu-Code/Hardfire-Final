@echo off
rem HardFire para runners en lote (puerto 8766, perfil propio, ventana visible)
cd /d "%~dp0"
start "" node_modules\electron\dist\electron.exe scripts\start-runners.cjs --hardfire-visible
