@echo off
title Zul Labs - Setup Akses Satu Klik (Tailscale + RustDesk)
color 0B
echo ============================================================
echo   ZUL LABS - SETUP AKSES SATU KLIK (TAILSCALE + RUSTDESK)
echo   Panduan lengkap: https://zullabs.co.id/ruang-kerja/
echo ============================================================
echo.
echo Skrip ini hanya memasang dua aplikasi resmi lewat Windows winget:
echo   1. Tailscale (jaringan pribadi terenkripsi antar perangkat)
echo   2. RustDesk  (kendali layar jarak jauh langsung via IP lokal/Tailscale)
echo.
where winget >nul 2>nul
if errorlevel 1 (
    echo [INFO] winget belum tersedia di Windows ini.
    echo Silakan unduh manual dari situs resmi:
    echo   - Tailscale : https://tailscale.com/download/windows
    echo   - RustDesk  : https://rustdesk.com/download
    pause
    exit /b 1
)

echo [1/2] Memasang Tailscale resmi...
winget install --id Tailscale.Tailscale -e --accept-package-agreements --accept-source-agreements
echo.
echo [2/2] Memasang RustDesk resmi...
winget install --id RustDesk.RustDesk -e --accept-package-agreements --accept-source-agreements
echo.
echo ============================================================
echo   SELESAI! Langkah berikutnya (2 menit):
echo   1. Buka Tailscale di PC ini, login dengan akun pribadi Anda.
echo   2. Pasang Tailscale + RustDesk di Tablet/HP, login akun yang SAMA.
echo   3. Di RustDesk PC: Pengaturan ^> Keamanan ^> aktifkan "Direct IP Access"
echo      dan atur sandi permanen yang kuat.
echo   4. Di RustDesk Tablet: masukkan alamat IP Tailscale PC Anda,
echo      lalu ketuk sekali untuk terhubung dengan tenaga penuh!
echo ============================================================
pause
