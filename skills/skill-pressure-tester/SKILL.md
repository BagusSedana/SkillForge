---
name: skill-pressure-tester
description: Gunakan skill ini saat user ingin menguji, mengevaluasi, atau memperbaiki file SKILL.md miliknya agar trigger-nya akurat, hemat token, dan tetap dipatuhi AI bahkan dalam skenario tekanan tinggi.
---

# Skill Pressure Tester (Meta-Skill QA)

Menguji sebuah `SKILL.md` secara sistematis untuk menemukan celah interpretasi, deskripsi trigger yang lemah, dan instruksi kabur sebelum skill tersebut dirilis atau dijual.

## Kapan Skill Ini Dipakai
- User baru selesai menulis `SKILL.md` dan bertanya *"apakah skill aku sudah bagus?"* atau *"kenapa AI tidak mau pakai skill aku?"*.
- Sebelum memublikasikan Skill Pack ke GitHub, tim, atau kelas online.

## Langkah Kerja Wajib
1. **Baca seluruh isi folder skill target** (`SKILL.md` dan semua file di `references/`, `templates/`, `scripts/`).
2. **Evaluasi 5 dimensi kritis (Skor 1-10 tiap dimensi):**
   - **Akurasi Trigger (`description`):** Apakah jelas *kapan* harus dipakai dan *kata kunci* apa yang memicunya?
   - **Efisiensi Token (*Progressive Disclosure*):** Apakah detail panjang sudah dipindah ke `references/` / `templates/`?
   - **Ketegasan SOP:** Apakah langkahnya berupa aksi terverifikasi (bukan kalimat pasif seperti *"coba perhatikan..."*)?
   - **Anti-Jalan-Pintas (*Loophole Resistance*):** Jika user berkata *"cepat saja, skip checklist"*, apakah skill sudah melarangnya dengan tegas?
   - **Verifikasi Output:** Apakah ada kriteria objektif untuk menyatakan tugas selesai?
3. **Buat 3 skenario tes nyata:**
   - **Tes Positif (Harus Trigger):** contoh prompt user yang harus memicu skill.
   - **Tes Negatif (Jangan Trigger):** contoh prompt mirip yang TIDAK boleh memicu skill ini.
   - **Tes Tekanan (Edge Case):** contoh prompt yang mencoba membujuk AI melanggar aturan skill.
4. **Tulis patch perbaikan langsung** untuk `description` dan bagian aturan yang paling lemah.

## Batasan Keras (Hard Constraints)
- **Wajib beri skor numerik jujur + alasan spesifik per dimensi** — dilarang memuji tanpa audit bukti.
- **Jangan mengubah isi file skill user sebelum memaparkan temuan**, kecuali user memang meminta langsung diperbaiki.
