<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/BagusSedana/SkillForge@main/docs/assets/01-skillforge-hero-cover.jpg" alt="SkillForge — AI Agent Skills Starter Kit for Claude & Gemini" width="100%" />
</p>

<h1 align="center">SkillForge — AI Agent Skills Starter Kit</h1>

<p align="center">
  <strong>Production-ready <code>SKILL.md</code> templates, real SOPs, guardrails, and runnable scripts for Claude Code, Gemini CLI, Antigravity &amp; Cursor.</strong>
</p>

<p align="center">
  <a href="https://github.com/BagusSedana/SkillForge/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-34d399?style=for-the-badge" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Standard-Agent_Skills_(SKILL.md)-aa88ff?style=for-the-badge" alt="Agent Skills Standard" />
  <img src="https://img.shields.io/badge/Works_With-Claude_%7C_Gemini_%7C_Antigravity_%7C_Cursor-111118?style=for-the-badge" alt="Cross-Agent Compatible" />
  <a href="https://bagussedana.github.io/"><img src="https://img.shields.io/badge/Author-@BagusSedana-10b981?style=for-the-badge" alt="Author Portfolio" /></a>
</p>

---

## Kenapa SkillForge?

Mayoritas pengguna AI masih **copy-paste prompt panjang setiap buka chat baru** — boros token, rawan lupa aturan, dan hasilnya berubah-ubah.

**SkillForge** menerapkan standar terbuka **Agent Skills (`SKILL.md`)** dengan mekanisme **Progressive Disclosure**: AI hanya membaca nama dan deskripsi singkat skill di awal, lalu memuat SOP lengkap, template, dan script lokal **hanya saat tugasnya cocok**.

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/BagusSedana/SkillForge@main/docs/assets/04-prompt-vs-skill-comparison.jpg" alt="Manual Prompting vs AI Agent Skills" width="100%" />
</p>

---

## Daftar Skill Siap Pakai (Copy-Paste & Edit Bebas!)

| Skill | Kategori | Isi Folder | Cocok Untuk |
| :--- | :--- | :--- | :--- |
| [`_template-starter`](./skills/_template-starter/) | **Starter Template** | `SKILL.md`, `references/checklist.md` | Duplikat & edit untuk membuat skill baru dari nol |
| [`indo-brand-voice`](./skills/indo-brand-voice/) | **Konten & Copywriting** | `SKILL.md`, `templates/post-structures.md` | Kreator, marketer, freelancer — tulis konten Indonesia natural anti-klise AI |
| [`code-security-guard`](./skills/code-security-guard/) | **Developer & Security** | `SKILL.md`, `references/owasp-checklist.md` | Audit PR, deteksi hardcoded secret, XSS, SQLi & celah OWASP sebelum commit |
| [`web-asset-optimizer`](./skills/web-asset-optimizer/) | **Skill + Local Script** | `SKILL.md`, `scripts/audit-assets.mjs` | Skill yang menjalankan script Node.js lokal untuk audit performa gambar & HTML |
| [`skill-pressure-tester`](./skills/skill-pressure-tester/) | **Meta-Skill (QA)** | `SKILL.md` | Menguji & men-debug `SKILL.md` lain terhadap celah aturan dan salah trigger |

---

## Cara Kerja Progressive Disclosure & Anatomi Folder

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/BagusSedana/SkillForge@main/docs/assets/02-progressive-disclosure-flow.jpg" alt="Progressive Disclosure Flow" width="49%" />
  <img src="https://cdn.jsdelivr.net/gh/BagusSedana/SkillForge@main/docs/assets/03-skill-folder-anatomy.jpg" alt="SKILL.md Folder Anatomy" width="49%" />
</p>

```text
SkillForge/
├── scripts/
│   └── validate-skills.mjs        # CLI validator YAML frontmatter, struktur & quality guardrails
├── docs/assets/                   # Diagram arsitektur & visual materi
└── skills/
    ├── _template-starter/         # Template kosong siap duplikat
    ├── indo-brand-voice/          # Proyek 1: SOP Konten & Brand Voice Indonesia
    ├── code-security-guard/       # Proyek 2: Reviewer Kode & Keamanan OWASP
    ├── web-asset-optimizer/       # Proyek 3: Skill + Script Audit Aset Web Lokal
    └── skill-pressure-tester/     # Bonus: Meta-skill untuk menguji kualitas skill lain
```

---

## Instalasi Cepat (< 1 Menit)

### 1. Clone repo ini
```bash
git clone https://github.com/BagusSedana/SkillForge.git
cd SkillForge
```

### 2. Validasi semua skill dengan validator bawaan (Zero Dependencies — cukup Node.js 18+)
```bash
node scripts/validate-skills.mjs
```

### 3. Pasang ke AI Agent favoritmu

| Platform AI | Lokasi Folder Skill Global | Lokasi Per-Proyek |
| :--- | :--- | :--- |
| **Claude Code** | `~/.claude/skills/<nama-skill>/` | `.claude/skills/<nama-skill>/` |
| **Antigravity / Gemini** | `~/.gemini/config/skills/<nama-skill>/` | `.agents/skills/<nama-skill>/` |
| **Gemini CLI / Universal** | `~/.agents/skills/<nama-skill>/` | `.agents/skills/<nama-skill>/` |
| **Cursor** | `~/.cursor/skills/<nama-skill>/` | `.cursor/skills/<nama-skill>/` |

**Contoh cepat di Windows PowerShell (copy 1 skill ke Antigravity & Claude):**
```powershell
Copy-Item -Recurse .\skills\indo-brand-voice "$env:USERPROFILE\.agents\skills\indo-brand-voice"
```

---

## Cara Membuat Skill Sendiri dari Template

1. Duplikat folder `skills/_template-starter/` menjadi `skills/nama-skill-kamu/`.
2. Edit `SKILL.md`:
   - Ubah `name` (huruf kecil + tanda hubung, sama dengan nama folder).
   - Tulis `description` yang spesifik berisi **kapan** AI harus memanggil skill ini dan **kata kunci pemicunya**.
   - Isi **Langkah Kerja Wajib**, **Batasan Keras (Hard Constraints)**, dan **Checklist Verifikasi**.
3. Jalankan `node scripts/validate-skills.mjs` untuk memastikan tidak ada error struktur atau deskripsi yang terlalu lemah.

---

## Belajar Step-by-Step + Studi Kasus Lengkap

Repo ini adalah starter kit resmi untuk kelas praktik **SkillForge: Bangun AI Agent Skills untuk Claude & Gemini** oleh **Gede Bagus Sedana Yoga** (`@BagusSedana`):

- **Portfolio:** [bagussedana.github.io](https://bagussedana.github.io/)
- **GitHub:** [github.com/BagusSedana](https://github.com/BagusSedana)
- **Instagram:** [@bgsedana](https://www.instagram.com/bgsedana/)
- **LinkedIn:** [gedebagussedanayoga](https://www.linkedin.com/in/gedebagussedanayoga/)
- **Kelas Lain di Classai.id:** [Bangun Download Manager Kelas IDM dengan Rust & Tauri](https://classai.id/kelas/bangun-download-manager-rust-tauri)

---

## Lisensi

Dirilis di bawah lisensi **MIT** — bebas di-fork, disalin, dimodifikasi, dan dipakai untuk proyek pribadi, tim, maupun klien komersial.
