# vue-mahasiswa-api

Project Vue 3 yang **tersambung ke API** `api-mahasiswa` (Express + Prisma + **MySQL**), hasil akhir
**Materi 12** (Pemrograman Web Lanjut, Teknik Informatika, Universitas Mataram, 2026).

Dasarnya sama dengan [`vue-mahasiswa`](https://github.com/pahrulirfan/vue-mahasiswa) (Materi 11, data statis).
Bedanya, daftar mahasiswa kini diambil dari database lewat API.

Materi lengkap: <https://pahrulirfan.github.io/pwl/>

## Yang sudah tersambung ke API

- Login dengan JWT (token disimpan di `localStorage`), guard router, logout otomatis kalau token habis
- Daftar mahasiswa dengan filter semester, state memuat, error, dan kosong
- Detail, tambah, dan hapus mahasiswa
- Matakuliah dan Tentang masih data tiruan seperti di Materi 11

## Download dan Install

**Yang perlu disiapkan**

| Kebutuhan | Keterangan |
|---|---|
| Node.js 22.12 atau lebih baru | Syarat Vite 8 (atau Node 20.19+). Materi memakai Node 24. Cek dengan `node -v`. |
| Git | Hanya bila memilih cara A. |
| `api-mahasiswa` yang sudah berjalan | Backend dan database MySQL-nya, lihat bagian Menjalankan di bawah. |

**Cara A: `git clone`.**

```bash
git clone https://github.com/pahrulirfan/vue-mahasiswa-api.git
cd vue-mahasiswa-api
```

**Cara B: ZIP.** Buka <https://github.com/pahrulirfan/vue-mahasiswa-api>, klik **Code → Download ZIP**,
ekstrak, lalu buka terminal di folder hasil ekstrak (`vue-mahasiswa-api-main`).

**Install dependency:**

```bash
npm install
```

Project ini butuh backend yang berjalan (lihat bagian Menjalankan). Kalau ingin menyimpan perubahan sendiri di GitHub, klik **Fork** dulu di halaman repository, lalu clone hasil fork itu.

## Menjalankan

Backend harus berjalan lebih dulu. Ikuti
[README `api-mahasiswa`](https://github.com/pahrulirfan/project-pwl-26/tree/main/api-mahasiswa)
sampai `npm run dev` menampilkan `Server jalan di http://localhost:3000`, dan database sudah di-seed.

Lalu di folder project ini:

```bash
cp .env.example .env     # Windows (Command Prompt): copy .env.example .env
npm run dev
```

Buka <http://localhost:5173>. Login dengan akun contoh dari seed backend:

| Role | Email | Password |
|---|---|---|
| admin | `admin@unram.ac.id` | `admin12345` |
| dosen | `dosen@unram.ac.id` | `dosen12345` |
| mahasiswa | `mahasiswa@unram.ac.id` | `mahasiswa12345` |

Hak tiap role mengikuti API: semua yang login boleh melihat data, `admin` dan `dosen` boleh menambah, hanya
`admin` yang boleh menghapus.

## Variable lingkungan

| Variable | Isi |
|---|---|
| `VITE_API_URL` | Alamat API, misalnya `http://localhost:3000`. Nilainya ditanam saat `npm run build` dan bisa dibaca siapa saja, jadi jangan diisi secret. |

Alamat frontend ini (`http://localhost:5173`) harus sama dengan `CORS_ORIGIN` di `.env` backend. Kalau tidak,
browser memblokir request dengan pesan *blocked by CORS policy*.

## Struktur

```
src/
├── api.js              fetch + token + ApiError
├── auth.js             state login (login, logout, sudahLogin)
├── main.js             pasang router dan penanganan sesi habis
├── router/index.js     rute dan guard login
├── components/         KartuMahasiswa, FormMahasiswa, FormMatakuliah, InfoKurikulum
└── views/              Daftar, Detail, Tambah, Login, Matakuliah, Tentang, NotFound
```
