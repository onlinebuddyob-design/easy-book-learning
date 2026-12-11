@echo off
title Easy Book Learning - ATBS 3rd Ed Arena
powershell -NoProfile -Command "$c = New-Object System.Net.Sockets.TcpClient; try { $c.Connect('127.0.0.1', 8550); $c.Close() } catch { Start-Process -FilePath 'python' -ArgumentList 'F:\Projects\Easy_Book_Learning\server.py' -WindowStyle Minimized; Start-Sleep -Milliseconds 700 }"
set "BRAVE_EXE=C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe"
if exist "%BRAVE_EXE%" (
    start "" "%BRAVE_EXE%" "http://127.0.0.1:8550/"
) else (
    start "" "http://127.0.0.1:8550/"
)
