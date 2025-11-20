## INDUSTRIX FULL STACK TODO LIST APPLICATION ##

# OVERVIEW PROYEK #

Aplikasi web ini adalah implementasi Full-Stack Todo List yang berfungsi penuh menggunakan stack JavaScript yang modern.

#Fitur Utama yang Diimplementasikan#
1. Todo Management (CRUD): Kemampuan penuh untuk membuat, membaca, mengedit, dan menghapus item tugas, serta menandainya sebagai Selesai atau Belum Selesai.
2. Todo Categories: mengelola kategori kustom (CRUD dasar) dan menetapkannya ke tugas.
3. List Organization: Paginasi dasar (10-20 item per halaman) dan pencarian sederhana berdasarkan judul tugas.
4. Desain responsif: antarmuka aplikasi dapat digunakan dengan aik di desktop, tablet, dan mobile.

#Proyek ini dibangun menggunakan Full-Stack JavaScript (Node.js) dengan database relasional. Adapun teknologi yang digunakan sebagai berikut:#
1. Frontend Framework menggunakan React.js
2. UI Framework menggunakan Ant Design (antd)
3. HTTP Client menggunakan Axious
4. State Management menggunakan React Context API
5. Backend API menggunakan Node.js (Express)
6. ORM menggunakan Sequalize untuk pemetaan model ke database
7. Database yang digunakan PostgreSQL.

## PANDUAN SETUP DAN INSTALASI ##
Instruksi ini mengasumsikan anda telah menginstal Git, Node.js(termasuk NPM), dan PostgreSQL.

Prasyarat:
- Node.js(v18+)
- PostgreSQL Server
- NPM

Langkah 1: Clone Repository
git clone [URL-REPOSITORI]
cd [NAMA-FOLDER-PROYEK]

Langkah 2: Setup Backend (Node.js & PostgreSQL)
1. Pindah ke direktori backend menggunakan cd backend
2. Install dependensi node.js menggunakan npm install
3. Konfigurasi Database dengan memastikan server PostgreSQL berjalan lalu kemudian membuat database baru (contoh: todo_app), konfigurasikan connection string sequalize (DB_NAME, DB_USER, DLL.) di file .env
4. jalankan server backend npm run dev atau npm start

Langkah 3: Setup Frontend (react)
1. Buka terminal baru dan pindah ke dir frontend menggunakan cd frontend
2. install dependensi react menggunakan vite (npm create vite@latest)
3.jalankan aplikasi menggunakan npm run dev

## API DOCUMENTATION ##
Semua endpoint diakses melalui http://localhost:[port]/api misalnya, http://localhost:5173/api

- TODOS ENPOINTS -
GET /todos Mengambil daftar tugas dengan opsi paginasi, pencarian, dan sorting.

POST /todos Membuat item tugas baru.

GET /todos/:id Mengambil detail tugas spesifik berdasarkan ID.

PUT /todos/:id Memperbarui detail lengkap tugas yang ada.

PATCH /todos/:id/toggle Mengubah status selesai (completed: true/false).

DELETE /todos/:id Menghapus tugas.

- CATEGORIES ENDPOINTS -

GET /categories Mengambil daftar semua kategori.

POST /categories Membuat kategori baru.

GET /categories/:id Mengambil detail kategori spesifik.

PUT /categories/:id Memperbarui detail kategori yang ada.

DELETE /categories/:id Menghapus kategori.

## JAWABAN PERTANYAAN TEKNIS ##

DATABASE DESIGN QUESTIONS
1. Saya membuat dua table utama yaitu todos dan categories. table todos berfungsi menyimpan item tugas dengan kolom kunci seperti id, title, description, completed, category_id (FK), created_at, dan updated_at dan table categories menyimpan ketegori custom seperti id, name, color. 

relasi yant dibuat itu one-to-many. Kolom category_id di table todos mereferensikan id di table categories. alasan memilih pendekatan ini karena lebih praktis dan efisien.

2. Paginasi ditangani di lapisan model menggunakan fungsionalitas limit dan offset dari sequalize. ini mencegah pengambilan seluruh dataset. lalu untuk filtering yaitu dibagian pencarian judul menggunakan operator case-insensitive pada kolom title

TECHNICAL DECISION QUESTIONS
1. Desain responsif dicapai melalui sistem Grid (Row, Col) dari Ant Design dengan properti breakpoint bawaannya (xs, sm, md, lg).

2.Komponen disusun secara modular menjadi Containers (menangani logika state) dan Presentational Components (fokus pada UI).

3. Saya memilih arsitektur berbasis 3-Layer (Controller/Routes/Models). Arsitektur ini memastikan Separation of Concerns. Logika bisnis dan validasi berada di Controller, terpisah dari routing dan logika data.

4. Validasi data dilakukan di dua lapisan (Dual Validation): Frontend Validation (UX) dan Backend Validation (Security & Integrity)
Frontend Validation (UX): Menggunakan fitur validasi formulir Ant Design untuk memberikan umpan balik instan. Sedangkan,
Backend Validation (Security & Integrity): Validasi dilakukan di lapisan Controller untuk memeriksa required fields dan memastikan integritas data (misalnya, memastikan category_id ada) sebelum data disimpan. Ini menjamin keamanan server-side.

TESTING & QUALITY QUESTIONS
1. Saya memprioritaskan unit testing pada lapisan Controller/Business Logic di backend (Node.js) karena lapisan ini menampung logika bisnis inti.Fungsi/Metode yang Diuji: Fungsi CRUD utama di Controllers (misalnya, createTodo, updateTodo, deleteCategory).

2. Merefaktor logika filtering dan pagination yang kompleks menjadi helper function yang lebih modular di lapisan Model. serta menambahkan fitur tambahan seperti mengimplementasikan login dan register untuk mengisolasi daftar tugas antar pengguna.