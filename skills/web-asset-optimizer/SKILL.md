---
name: web-asset-optimizer
description: Gunakan skill ini saat user meminta audit performa website statis, mengecek ukuran gambar besar, render-blocking scripts/fonts, atau mengoptimalkan skor PageSpeed & Core Web Vitals di folder proyek web.
---

# Web Asset & Performance Optimizer (Skill + Script)

Contoh nyata AI Skill yang menggabungkan SOP analitis dengan eksekusi script lokal (`scripts/audit-assets.mjs`) sehingga AI mengaudit berdasarkan **angka terukur**, bukan tebakan.

## Kapan Skill Ini Dipakai
- User mengeluh websitenya berat, skor PageSpeed / Lighthouse rendah, atau ingin mengecek gambar/aset sebelum deploy.
- User meminta *"audit performa folder web ini"* atau *"cek kenapa halaman ini lambat"*.

## Langkah Kerja Wajib
1. **Jalankan script audit lokal terlebih dahulu** terhadap folder proyek target:
   ```bash
   node <path-to-skill>/scripts/audit-assets.mjs <target-web-directory>
   ```
2. **Analisis hasil terukur dari script:**
   - File gambar > 300 KB (kandidat konversi WebP / resize).
   - Tag `<img>` yang belum memiliki `loading="lazy"` atau `alt` (dampak LCP & Accessibility).
   - Stylesheet font / `<script>` di `<head>` yang berpotensi render-blocking.
   - Ukuran total aset HTML/JS/CSS/gambar.
3. **Prioritaskan 3 perbaikan berdampak terbesar dulu** (Quick Wins: kompresi aset terbesar, async font/script, eliminasi long-task JS awal).
4. **Jalankan ulang script setelah perbaikan** untuk membuktikan penurunan masalah secara kuantitatif.

## Batasan Keras (Hard Constraints)
- **Wajib jalankan `scripts/audit-assets.mjs` sebelum memberi rekomendasi performa** — jangan menebak ukuran file.
- **Jangan menghapus aset gambar/JS tanpa izin user**; sarankan optimasi atau konversi yang aman.
- **Jangan merusak gambar hero above-the-fold** dengan `loading="lazy"` (hero LCP justru harus dimuat cepat, lazy hanya untuk gambar di bawah layar).
