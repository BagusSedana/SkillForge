---
name: template-starter
description: Template dasar kosong untuk membuat AI Agent Skill baru. Duplikat folder ini, ubah name & description dengan kata kunci pemicu yang spesifik, lalu isi SOP kerja nyata.
---

# Nama Skill Kamu

Ringkasan 1-2 kalimat tentang hasil akhir yang dijamin oleh skill ini.

## Kapan Skill Ini Dipakai (Trigger)
- Gunakan saat user meminta: `[tulis contoh permintaan nyata #1]`
- Gunakan saat menemukan konteks: `[tulis kondisi/file pemicu #2]`
- **Jangan digunakan saat:** `[tulis pengecualian agar tidak salah trigger]`

## Langkah Kerja Wajib
1. **Inspeksi konteks dulu:** Baca file / input yang diberikan user sebelum membuat asumsi.
2. **Eksekusi sesuai standar:** Ikuti aturan format dan kualitas dari `references/checklist.md`.
3. **Verifikasi hasil:** Cocokkan output akhir dengan checklist sebelum menjawab user.

## Batasan Keras (Hard Constraints)
- Dilarang mengarang data, URL, atau angka yang tidak ada di input/sumber terverifikasi.
- Dilarang melompati tahap verifikasi meski user meminta "cepat saja".
- Jika ada informasi penting yang kurang, tanyakan maksimal 2 pertanyaan klarifikasi singkat sebelum lanjut.

## Format Output
- Awali dengan ringkasan hasil (maksimal 3 poin).
- Tampilkan output utama dengan struktur rapi.
- Akhiri dengan langkah berikutnya yang jelas.
