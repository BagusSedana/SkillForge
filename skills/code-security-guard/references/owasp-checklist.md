# OWASP & Release Security Checklist

## 1. Secrets & Supply Chain
- [ ] Tidak ada API key, Bearer token, private key, atau kredensial hardcoded di source code maupun riwayat commit.
- [ ] `.env`, `*.pem`, `*.key`, dan file token lokal terdaftar di `.gitignore`.
- [ ] Tidak ada script postinstall mencurigakan di `package.json` atau dependency yang tidak dikenal.

## 2. Injection & Rendering Safety
- [ ] Query database memakai parameterized query / prepared statements (bukan string concatenation).
- [ ] Input user tidak pernah diteruskan langsung ke shell (`exec`, `spawn` dengan `shell: true`) atau `eval`.
- [ ] Output dinamis di HTML/React di-escape (hindari `innerHTML` / `dangerouslySetInnerHTML` untuk data tak tepercaya).

## 3. Auth, Access Control & Abuse Prevention
- [ ] Endpoint sensitif memverifikasi autentikasi DAN kepemilikan resource (anti-IDOR).
- [ ] Endpoint publik atau login dilindungi rate limiting dan validasi ukuran payload.
- [ ] CORS tidak memakai `*` bersamaan dengan `Access-Control-Allow-Credentials: true`.

## 4. Desktop & Release Hardening
- [ ] Path file dari input eksternal dinormalisasi dan dicek `startsWith(allowedBaseDir)` (anti path traversal).
- [ ] Binary produksi tidak membocorkan path user lokal (`C:\Users\...`), simbol debug PDB, atau secret build-time.
