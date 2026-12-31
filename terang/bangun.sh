#!/usr/bin/env bash
# Membuat video/, web-app/, cetak-3d/, profil/ dari src/halaman.py, lalu menggabungkan src/*.js. index.html beranda ditulis langsung.
# Butuh esbuild: atur ESBUILD=/jalur/esbuild
set -e
cd "$(dirname "$0")"
python src/halaman.py
b() { "${ESBUILD:-esbuild}" "src/$1.js" --bundle --minify --format=iife --alias:three=../v3/vendor/three.module.min.js --outfile="$2.js" --log-level=warning; }
b app terang; b sub sub; b vas vas
