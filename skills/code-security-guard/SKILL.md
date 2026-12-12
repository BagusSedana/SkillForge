---
name: code-security-guard
description: Gunakan skill ini saat user meminta review PR, audit keamanan kode, cek kebocoran API key/secret, atau validasi celah XSS, SQL injection, dan misconfig sebelum push ke GitHub atau rilis produksi.
---

# Code & Security Guard SOP

Audit keamanan praktis dan review kode berfokus pada temuan nyata dengan bukti baris kode — bukan daftar saran generik.

## Kapan Skill Ini Dipakai
- User meminta *"review kode ini"*, *"cek keamanan sebelum upload ke GitHub"*, *"audit bug"*, atau *"cek apakah aman dari hacker"*.
- Menemukan perubahan pada file autentikasi, API handler, database query, build release, atau konfigurasi `.env`.

## Langkah Kerja Wajib
1. **Pindai kebocoran rahasia dulu:** Cek apakah ada hardcoded API key, token OAuth, password, private key, atau file `.env` yang ikut ter-track git.
2. **Audit permukaan serangan utama** menggunakan `references/owasp-checklist.md`:
   - Injeksi (SQLi, Command Injection, XSS / `dangerouslySetInnerHTML` / `innerHTML`).
   - Kontrol akses & autentikasi (validasi session, IDOR, CORS terlalu longgar, rate limiting).
   - Keamanan klien/desktop (CSP, sanitasi path traversal, kebocoran path lokal di binary release).
3. **Bedakan temuan pasti vs spekulasi:** Setiap temuan WAJIB menyertakan lokasi file + nomor baris + skenario eksploitasi singkat + perbaikan konkret.
4. **Urutkan berdasarkan dampak:** `CRITICAL` → `HIGH` → `MEDIUM` → `LOW`.

## Batasan Keras (Hard Constraints)
- **Dilarang melaporkan temuan palsu tanpa membaca file kodenya langsung.**
- **Dilarang mencetak nilai penuh secret/token asli** ke layar — sensor menjadi `sk-***...***` jika ditemukan.
- **Jangan pernah menyarankan mematikan proteksi keamanan** (misal menonaktifkan TLS verify, CSP, atau auth check) sebagai "solusi cepat".

## Format Laporan Output
```text
[SEVERITY] file:line — Ringkasan masalah
- Dampak: apa yang bisa dimanfaatkan penyerang
- Perbaikan: patch konkret yang langsung bisa diterapkan
```
Jika tidak ada celah ditemukan, nyatakan secara eksplisit bagian apa saja yang sudah diperiksa beserta batas cakupannya.
