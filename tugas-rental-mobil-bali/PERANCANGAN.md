# Perancangan Aplikasi Web Rental Mobil + Sopir
## PT. Bersama Berwisata Bali

> Dokumen ini disusun untuk tugas kuliah Sistem Informasi. Harga mengacu pada situs referensi cheapbalitransport.com dan bukan penawaran resmi.

---

## 1. Pendahuluan

### 1.1 Latar Belakang
PT. Bersama Berwisata Bali adalah usaha transportasi wisata di Bali. Semua kendaraan disewakan bersama sopir profesional dan sudah termasuk BBM (tidak ada sewa lepas kunci). Selama ini pemesanan dilakukan lewat chat secara manual, sehingga sering terjadi:
- salah hitung biaya (terutama overtime dan Day Tours per orang),
- jadwal mobil bentrok (satu mobil dipesan dua pelanggan di tanggal yang sama),
- sulit merekap pesanan dan pendapatan setiap bulan.

### 1.2 Tujuan
Membangun aplikasi web sederhana yang:
1. menampilkan katalog armada beserta ketersediaannya per tanggal,
2. menghitung biaya pemesanan secara otomatis dan memvalidasi kapasitas serta bentrok jadwal,
3. memberikan kode booking dan struk kepada pelanggan,
4. memudahkan admin mengelola armada, status pesanan, dan laporan pendapatan.

### 1.3 Ruang Lingkup
| Termasuk | Tidak termasuk |
|---|---|
| Katalog & cek ketersediaan per tanggal | Pembayaran online |
| Form pemesanan + hitung biaya otomatis | Penentuan harga luar zona (dikonfirmasi admin manual) |
| Cek pesanan dengan kode booking | Notifikasi WhatsApp otomatis |
| Login admin (akun demo), CRUD mobil, ubah status pesanan | Multi-admin / hak akses bertingkat |
| Laporan per bulan + cetak struk & laporan | Database server |
| Dua bahasa (Indonesia / English) | |

### 1.4 Batasan Teknis
- Satu file `index.html` (HTML + CSS + JavaScript murni), tanpa framework dan tanpa server.
- Data disimpan di **localStorage** browser, jadi data hanya ada di browser/perangkat yang sama.
- Login admin hanya akun demo (`admin` / `admin123`) dan **bukan** autentikasi yang aman. Ini sengaja dibatasi untuk keperluan tugas.

---

## 2. Analisis Kebutuhan

### 2.1 Aktor
| Aktor | Deskripsi |
|---|---|
| **Pelanggan** | Wisatawan yang melihat katalog, memesan, dan mengecek status pesanan. Tidak perlu login. |
| **Admin** | Staf perusahaan yang login untuk mengelola armada, pesanan, dan laporan. |

### 2.2 Kebutuhan Fungsional
| Kode | Kebutuhan | Aktor |
|---|---|---|
| F-01 | Menampilkan katalog mobil (nama, tipe, kapasitas, bagasi, harga Full Day & Half Day) | Pelanggan |
| F-02 | Memfilter katalog berdasarkan tanggal; mobil yang sudah dipesan (status Menunggu/Dikonfirmasi) tampil "Tidak tersedia" | Pelanggan |
| F-03 | Menampilkan layanan harga tetap (Airport Transfer, Hotel Transfer, Day Tours) | Pelanggan |
| F-04 | Mengisi form pemesanan: nama, WhatsApp, layanan, mobil, tanggal, jam, lokasi (Zona 1/luar zona), detail lokasi, jumlah penumpang, overtime, catatan | Pelanggan |
| F-05 | Menghitung total biaya secara langsung saat isian berubah | Sistem |
| F-06 | Memvalidasi isian wajib, format WhatsApp, kapasitas penumpang, dan bentrok jadwal | Sistem |
| F-07 | Membuat kode booking berurutan (BBB-0001, BBB-0002, ...) dengan status awal **Menunggu**, lalu menampilkan struk | Sistem |
| F-08 | Mencari pesanan dengan kode booking, menampilkan status, struk, dan estimasi refund | Pelanggan |
| F-09 | Login dan logout admin | Admin |
| F-10 | Menambah, mengubah, dan menghapus data mobil | Admin |
| F-11 | Mengubah status pesanan sesuai alur, dan menghapus pesanan | Admin |
| F-12 | Melihat laporan: jumlah pesanan per status, total pendapatan, pendapatan per layanan, dengan filter bulan | Admin |
| F-13 | Mencetak struk per pesanan dan mencetak laporan | Pelanggan, Admin |
| F-14 | Mengganti bahasa antarmuka Indonesia ↔ English | Semua |
| F-15 | Menyimpan data di localStorage dan mengembalikan data contoh ("Reset data contoh") | Sistem, Admin |

### 2.3 Kebutuhan Non-Fungsional
| Kode | Kebutuhan |
|---|---|
| NF-01 | **Portabilitas:** berjalan langsung di browser modern (Chrome, Edge, Firefox) tanpa instalasi atau server. |
| NF-02 | **Responsif:** tampilan menyesuaikan layar HP (≥ 360 px) dan laptop. |
| NF-03 | **Persistensi:** data tetap ada saat halaman ditutup lalu dibuka kembali. |
| NF-04 | **Kemudahan penggunaan:** navigasi 4 menu, total biaya selalu terlihat, pesan kesalahan jelas. |
| NF-05 | **Keamanan dasar:** semua teks masukan pengguna di-*escape* sebelum ditampilkan (mencegah XSS). |
| NF-06 | **Format:** harga dalam format Rupiah (contoh `Rp1.300.000`), tanggal dalam format lokal (contoh `20 Desember 2026`). |
| NF-07 | **Keterpeliharaan:** kode diberi komentar singkat berbahasa Indonesia dan dibagi per bagian fungsi. |

---

## 3. Aturan Bisnis

### 3.1 Daftar Harga

**Charter (per mobil, sudah termasuk sopir & BBM)**

| Mobil | Tipe / Kapasitas | Full Day (12 jam) | Half Day (6 jam) |
|---|---|---:|---:|
| Toyota Innova Reborn | MPV Keluarga, 7 penumpang, 4 bagasi | Rp950.000 | Rp600.000 |
| Toyota Hiace Commuter | Grup Van, 14 kursi, 6–8 bagasi | Rp1.300.000 | Rp800.000 |
| Toyota Hiace Premio | VIP Grup Van, 14 kursi, 6–8 bagasi | Rp1.550.000 | Rp800.000 |
| Toyota Alphard | MPV VIP, 5 penumpang, 4 bagasi | Rp2.400.000 | Rp1.800.000 |

**Layanan harga tetap (sama untuk semua mobil)**

| Layanan | Harga |
|---|---:|
| Bali Airport Transfer (dari Bandara Ngurah Rai/DPS) | Rp275.000 |
| Bali Hotel Transfer (hotel ke hotel) | Rp275.000 |
| Bali Day Tours (Ubud, pura, air terjun, Nusa Penida) | Rp300.000 / orang |

### 3.2 Ketentuan
| Kode | Aturan |
|---|---|
| AB-01 | Overtime Rp100.000/jam, **hanya untuk Charter** (Full Day / Half Day). Batas input 0–12 jam. |
| AB-02 | Harga berlaku untuk penjemputan **Zona 1** (Jimbaran, Kuta, Seminyak, Nusa Dua). Untuk luar zona, sistem tetap menghitung harga dasar dan menampilkan catatan "biaya tambahan dikonfirmasi admin". |
| AB-03 | Full Day sudah termasuk BBM, tol, parkir tempat wisata, air mineral, dan antar-jemput hotel/villa; tidak termasuk tiket masuk objek wisata. |
| AB-04 | Satu mobil hanya dapat melayani **satu pesanan per tanggal**. Pesanan berstatus Menunggu atau Dikonfirmasi membuat mobil "Tidak tersedia" di tanggal tersebut. |
| AB-05 | Jumlah penumpang tidak boleh melebihi kapasitas mobil. |
| AB-06 | Pembatalan: gratis (refund 100%) hingga 7 hari sebelum penjemputan, refund 50% hingga 24 jam sebelumnya, tanpa refund dalam 24 jam terakhir. |
| AB-07 | Pendapatan hanya dihitung dari pesanan berstatus **Dikonfirmasi** dan **Selesai**. |
| AB-08 | Alur status: Menunggu → Dikonfirmasi → Selesai; pesanan Menunggu atau Dikonfirmasi dapat dibatalkan. Status Selesai dan Dibatalkan bersifat final. |

### 3.3 Rumus Perhitungan Biaya
```
Charter Full Day : Total = harga_full_mobil + (jam_overtime × 100.000)
Charter Half Day : Total = harga_half_mobil + (jam_overtime × 100.000)
Airport Transfer : Total = 275.000
Hotel Transfer   : Total = 275.000
Day Tours        : Total = jumlah_penumpang × 300.000
```

### 3.4 Contoh Perhitungan
**Contoh 1:** Charter Full Day, Toyota Hiace Commuter, 20 Desember 2026, 10 penumpang, overtime 2 jam, jemput di Kuta (Zona 1)

| Rincian | Biaya |
|---|---:|
| Charter Full Day Hiace Commuter | Rp1.300.000 |
| Overtime 2 jam × Rp100.000 | Rp200.000 |
| **Total** | **Rp1.500.000** |

Validasi: 10 ≤ 14 kursi (lolos). Hasil: kode booking **BBB-0001**, status **Menunggu**.

**Contoh 2:** Day Tours untuk 4 orang → 4 × Rp300.000 = **Rp1.200.000**.

### 3.5 Algoritma Estimasi Refund
```
selisih_jam = (tanggal & jam jemput) − (waktu sekarang)
JIKA selisih_jam ≥ 168 (7 hari) MAKA refund = 100%
SELAIN ITU JIKA selisih_jam ≥ 24 MAKA refund = 50%
SELAIN ITU refund = 0%
nominal_refund = total × refund / 100
```

---

## 4. Pemodelan Sistem (UML)

> Diagram ditulis dengan Mermaid. Diagram tampil otomatis di GitHub, atau bisa ditempel di https://mermaid.live untuk diekspor menjadi gambar laporan.

### 4.1 Use Case Diagram
```mermaid
flowchart LR
    P([👤 Pelanggan])
    A([👤 Admin])
    subgraph Sistem Rental Mobil PT. Bersama Berwisata Bali
        UC1((Melihat katalog))
        UC2((Cek ketersediaan<br/>per tanggal))
        UC3((Memesan mobil))
        UC4((Hitung biaya<br/>otomatis))
        UC5((Validasi kapasitas<br/>& bentrok jadwal))
        UC6((Cek pesanan<br/>via kode booking))
        UC7((Cetak struk))
        UC8((Ganti bahasa))
        UC9((Login / Logout))
        UC10((Kelola armada))
        UC11((Kelola pesanan))
        UC12((Lihat & cetak<br/>laporan))
        UC13((Reset data contoh))
    end
    P --- UC1 & UC2 & UC3 & UC6 & UC7 & UC8
    A --- UC9 & UC10 & UC11 & UC12 & UC13 & UC7 & UC8
    UC3 -. include .-> UC4
    UC3 -. include .-> UC5
    UC10 -. include .-> UC9
    UC11 -. include .-> UC9
    UC12 -. include .-> UC9
```

### 4.2 Deskripsi Use Case Utama

**UC3: Memesan Mobil**
| Bagian | Isi |
|---|---|
| Aktor | Pelanggan |
| Prakondisi | Data armada tersedia |
| Skenario utama | 1. Pelanggan membuka menu **Pesan** (atau menekan "Pesan mobil ini" di katalog). 2. Pelanggan mengisi nama, WhatsApp, layanan, tanggal, mobil, jam, lokasi, jumlah penumpang, overtime, catatan. 3. Sistem menghitung dan menampilkan rincian serta total biaya setiap kali isian berubah. 4. Pelanggan menekan **Pesan Sekarang**. 5. Sistem memvalidasi data. 6. Sistem membuat kode booking, menyimpan pesanan dengan status Menunggu, lalu menampilkan struk. |
| Skenario alternatif | 5a. Data tidak valid (nama kosong, WA salah, penumpang melebihi kapasitas, mobil sudah dipesan pada tanggal tsb., tanggal sudah lewat): sistem menampilkan daftar kesalahan dan pesanan tidak disimpan. |
| Pascakondisi | Pesanan tersimpan; mobil tidak tersedia pada tanggal tersebut. |

**UC11: Kelola Pesanan**
| Bagian | Isi |
|---|---|
| Aktor | Admin |
| Prakondisi | Admin sudah login |
| Skenario utama | 1. Admin membuka tab **Kelola Pesanan**. 2. Admin memfilter berdasarkan status atau mencari kode/nama/mobil. 3. Admin memilih status baru sesuai alur (lihat 4.4). 4. Sistem menyimpan perubahan dan memperbarui ketersediaan mobil. |
| Skenario alternatif | 3a. Admin menekan **Hapus**: sistem meminta konfirmasi lalu menghapus pesanan. 3b. Admin menekan **Struk**: sistem menampilkan struk yang bisa dicetak. |

**UC10: Kelola Armada**
| Bagian | Isi |
|---|---|
| Aktor | Admin |
| Skenario utama | Tambah: isi nama, tipe (ID/EN), kapasitas, bagasi, harga Full Day & Half Day, lalu simpan. Edit: ubah data lalu simpan. Hapus: konfirmasi lalu hapus. |
| Skenario alternatif | Isian kosong atau harga/kapasitas ≤ 0 → pesan kesalahan. Mobil masih punya pesanan aktif → konfirmasi tambahan sebelum dihapus. Pesanan lama tetap menyimpan nama mobil (snapshot). |

**UC12: Laporan**
| Bagian | Isi |
|---|---|
| Aktor | Admin |
| Skenario utama | 1. Admin membuka tab **Laporan**. 2. Admin memilih bulan (berdasarkan tanggal jemput) atau "Semua bulan". 3. Sistem menampilkan jumlah pesanan per status, total pendapatan (Dikonfirmasi + Selesai), pendapatan per layanan, dan daftar pesanan. 4. Admin menekan **Cetak Laporan**. |

### 4.3 Activity Diagram: Pemesanan
```mermaid
flowchart TD
    S([Mulai]) --> A1[Pelanggan membuka katalog]
    A1 --> A2[Pilih tanggal → sistem menandai mobil<br/>Tersedia / Tidak tersedia]
    A2 --> A3[Klik 'Pesan mobil ini' atau menu Pesan]
    A3 --> A4[Isi form pemesanan]
    A4 --> A5[Sistem menghitung total secara langsung]
    A5 --> A6{Layanan Charter?}
    A6 -- Ya --> A7[Harga Full/Half Day + overtime × 100.000]
    A6 -- Tidak --> A8{Day Tours?}
    A8 -- Ya --> A9[Penumpang × 300.000]
    A8 -- Tidak --> A10[Transfer: 275.000]
    A7 & A9 & A10 --> A11[Klik 'Pesan Sekarang']
    A11 --> V{Data valid?<br/>wajib, WA, kapasitas, bentrok}
    V -- Tidak --> E[Tampilkan daftar kesalahan] --> A4
    V -- Ya --> K[Buat kode BBB-XXXX<br/>status = Menunggu]
    K --> SV[Simpan ke localStorage]
    SV --> ST[Tampilkan struk + tombol cetak]
    ST --> F([Selesai])
```

### 4.4 State Diagram: Status Pesanan
```mermaid
stateDiagram-v2
    [*] --> Menunggu : pelanggan memesan
    Menunggu --> Dikonfirmasi : admin konfirmasi
    Menunggu --> Dibatalkan : admin batalkan
    Dikonfirmasi --> Selesai : perjalanan selesai
    Dikonfirmasi --> Dibatalkan : admin batalkan
    Selesai --> [*]
    Dibatalkan --> [*]
    note right of Menunggu : Mobil TIDAK tersedia di tanggal tsb.
    note right of Dikonfirmasi : Mobil TIDAK tersedia;\ndihitung sebagai pendapatan
    note right of Selesai : Dihitung sebagai pendapatan
```

### 4.5 Activity Diagram: Login & Kelola Admin
```mermaid
flowchart TD
    S([Mulai]) --> L[Buka menu Admin]
    L --> C{Sudah login?}
    C -- Ya --> P[Tampilkan Panel Admin]
    C -- Tidak --> F[Isi username & password]
    F --> V{admin / admin123?}
    V -- Tidak --> E[Pesan: username/password salah] --> F
    V -- Ya --> SS[Simpan status login di sessionStorage] --> P
    P --> T{Pilih tab}
    T --> T1[Kelola Pesanan:<br/>filter, ubah status, struk, hapus]
    T --> T2[Kelola Armada:<br/>tambah, edit, hapus mobil]
    T --> T3[Laporan:<br/>filter bulan, cetak]
    T1 & T2 & T3 --> SAVE[Simpan ke localStorage &<br/>perbarui katalog]
    P --> O[Logout] --> X([Selesai])
```

---

## 5. Perancangan Data

### 5.1 Entity Relationship Diagram
```mermaid
erDiagram
    MOBIL ||--o{ PESANAN : "dipesan dalam"
    PESANAN ||--|{ RINCIAN_BIAYA : "memiliki"
    MOBIL {
        int id PK
        string nama
        string tipe_id
        string tipe_en
        int kapasitas
        string bagasi
        int full
        int half
        string ico
    }
    PESANAN {
        string kode PK "BBB-0001"
        string nama
        string wa
        string layanan
        int mobilId FK
        string mobilNama "snapshot"
        date tanggal
        time jam
        string zona
        string alamat
        int pax
        int ot
        string catatan
        int total
        string status
        datetime dibuat
    }
    RINCIAN_BIAYA {
        string k "jenis baris"
        int unit "harga satuan"
        int qty "jumlah"
    }
```

### 5.2 Struktur Penyimpanan (localStorage)
| Kunci | Isi | Keterangan |
|---|---|---|
| `bbb_rental_db_v1` | Objek JSON `{ counter, mobil[], pesanan[] }` | Seluruh data aplikasi |
| `bbb_rental_lang` | `"id"` atau `"en"` | Bahasa terakhir yang dipilih |
| `bbb_admin` (sessionStorage) | `"1"` | Status login admin, hilang saat tab ditutup |

Contoh isi `bbb_rental_db_v1`:
```json
{
  "counter": 1,
  "mobil": [
    {"id": 2, "nama": "Toyota Hiace Commuter", "tipe_id": "Grup Van", "tipe_en": "Group Van",
     "kapasitas": 14, "bagasi": "6–8", "full": 1300000, "half": 800000, "ico": "🚐"}
  ],
  "pesanan": [
    {"kode": "BBB-0001", "nama": "Budi Santoso", "wa": "081234567890", "layanan": "charter_full",
     "mobilId": 2, "mobilNama": "Toyota Hiace Commuter", "tanggal": "2026-12-20", "jam": "08:00",
     "zona": "zona1", "alamat": "Kuta", "pax": 10, "ot": 2, "catatan": "",
     "items": [{"k": "charter_full", "unit": 1300000, "qty": 1}, {"k": "ot", "unit": 100000, "qty": 2}],
     "total": 1500000, "status": "Menunggu", "dibuat": "2026-12-01T09:15:00"}
  ]
}
```

### 5.3 Kamus Data

**Tabel MOBIL**
| Field | Tipe | Keterangan | Validasi |
|---|---|---|---|
| id | integer | Kunci unik mobil | otomatis (id terbesar + 1) |
| nama | string | Nama mobil | wajib |
| tipe_id / tipe_en | string | Tipe dalam Bahasa Indonesia / English | tipe_id wajib; tipe_en kosong → disalin dari tipe_id |
| kapasitas | integer | Maks. penumpang | ≥ 1 |
| bagasi | string | Kapasitas bagasi (mis. "6–8") | opsional |
| full / half | integer | Harga Full Day / Half Day (Rupiah) | > 0 |
| ico | string | Ikon emoji di katalog | otomatis |

**Tabel PESANAN**
| Field | Tipe | Keterangan | Validasi |
|---|---|---|---|
| kode | string | Kode booking `BBB-` + 4 digit | otomatis dari `counter` |
| nama | string | Nama pelanggan | min. 3 karakter |
| wa | string | Nomor WhatsApp | pola `08…`, `628…`, atau `+628…` (9–14 digit setelah 8) |
| layanan | enum | `charter_full`, `charter_half`, `airport`, `hotel`, `tour` | wajib |
| mobilId | integer | Relasi ke MOBIL.id | wajib, tersedia di tanggal tsb. |
| mobilNama | string | Salinan nama mobil saat memesan | otomatis |
| tanggal | date | Tanggal jemput (YYYY-MM-DD) | ≥ hari ini |
| jam | time | Jam jemput (HH:MM) | wajib |
| zona | enum | `zona1` / `luar` | wajib |
| alamat | string | Detail lokasi jemput | opsional |
| pax | integer | Jumlah penumpang | 1 ≤ pax ≤ kapasitas mobil |
| ot | integer | Jam overtime | 0–12, hanya untuk Charter (selain itu 0) |
| catatan | string | Catatan pelanggan | opsional, maks. 300 karakter |
| items | array | Rincian biaya `{k, unit, qty}` | otomatis |
| total | integer | Total biaya (Rupiah) | otomatis |
| status | enum | `Menunggu`, `Dikonfirmasi`, `Selesai`, `Dibatalkan` | awal = Menunggu |
| dibuat | datetime | Waktu pemesanan | otomatis |

> **Catatan desain:** harga satuan disimpan di `items` (snapshot), sehingga jika admin mengubah harga mobil, total pesanan lama tidak ikut berubah.

---

## 6. Arsitektur & Struktur Program

### 6.1 Arsitektur
```mermaid
flowchart LR
    U[Browser pengguna] --> H[index.html]
    subgraph index.html
        HTML[HTML<br/>struktur 4 halaman] --- CSS[CSS<br/>tema & responsif & cetak]
        HTML --- JS[JavaScript<br/>logika aplikasi]
    end
    JS <--> LS[(localStorage<br/>data + bahasa)]
    JS <--> SS[(sessionStorage<br/>status login)]
    JS --> PR[Dialog cetak browser<br/>struk / laporan]
```
Aplikasi berupa *Single Page Application* sederhana: keempat halaman ada dalam satu file dan ditampilkan/disembunyikan dengan JavaScript tanpa memuat ulang halaman.

### 6.2 Pembagian Modul JavaScript
| No | Bagian | Fungsi utama |
|---|---|---|
| 1 | Konstanta harga & aturan | `HARGA_OT`, `HARGA_TRANSFER`, `HARGA_TOUR`, `ALUR_STATUS` |
| 2 | Kamus dua bahasa | objek `T.id` / `T.en`, fungsi `t()` |
| 3 | Fungsi bantu | `rp()` format Rupiah, `tgl()` format tanggal, `esc()` anti-XSS |
| 4 | Data & localStorage | `dataContoh()`, `muatData()`, `simpan()` |
| 5 | Logika bisnis | `mobilTerpakai()`, `hitungBiaya()`, `persenRefund()` |
| 6 | Navigasi & bahasa | `buka()`, `gantiBahasa()`, `terapkanBahasa()` |
| 7 | Katalog | `renderKatalog()`, `pesanMobil()` |
| 8 | Form pemesanan | `hitungLive()`, `validasi()`, `kirimPesanan()` |
| 9 | Struk & cetak | `strukHTML()`, `tampilStruk()`, `cetak()` |
| 10 | Cek pesanan | `cariPesanan()` |
| 11 | Login admin | `login()`, `logout()`, `renderAdmin()`, `resetData()` |
| 12 | Kelola pesanan | `renderPesananAdmin()`, `ubahStatus()`, `hapusPesanan()` |
| 13 | Kelola armada | `formMobil()`, `simpanMobil()`, `hapusMobil()` |
| 14 | Laporan | `dataLaporan()`, `renderLaporan()`, `cetakLaporan()` |

### 6.3 Pseudocode Inti

**Cek ketersediaan (bentrok jadwal)**
```
FUNGSI mobilTerpakai(mobilId, tanggal)
  UNTUK setiap pesanan p:
    JIKA p.mobilId = mobilId DAN p.tanggal = tanggal
       DAN p.status ∈ {Menunggu, Dikonfirmasi} MAKA KEMBALIKAN benar
  KEMBALIKAN salah
```

**Hitung biaya**
```
FUNGSI hitungBiaya(layanan, mobil, pax, ot)
  items ← []
  JIKA layanan = charter_full  MAKA tambah (charter_full, mobil.full, 1)
  JIKA layanan = charter_half  MAKA tambah (charter_half, mobil.half, 1)
  JIKA layanan charter DAN ot > 0 MAKA tambah (ot, 100000, ot)
  JIKA layanan = airport/hotel MAKA tambah (layanan, 275000, 1)
  JIKA layanan = tour          MAKA tambah (tour, 300000, pax)
  total ← Σ (unit × qty)
  KEMBALIKAN items, total
```

**Kode booking**
```
counter ← counter + 1
kode ← "BBB-" + counter dengan 4 digit (contoh 1 → "BBB-0001")
```

---

## 7. Rancangan Antarmuka (Wireframe)

**Tema warna:** biru-hijau toska `#0F5E6E` (laut Bali, kesan profesional) dan aksen oranye `#F2A541` (matahari terbenam) untuk tombol penting. Status memakai warna: Menunggu = kuning, Dikonfirmasi = biru, Selesai = hijau, Dibatalkan = abu-abu.

### 7.1 Header (semua halaman)
```
┌──────────────────────────────────────────────────────────────────┐
│ 🚐 PT. Bersama Berwisata Bali   [Beranda][Pesan][Cek Pesanan]    │
│    Sewa mobil + sopir profesional    [Admin]               ( EN )│
└──────────────────────────────────────────────────────────────────┘
```

### 7.2 Beranda / Katalog
```
┌──────────────────────────────────────────────────────────────────┐
│  JELAJAHI BALI DENGAN NYAMAN & AMAN  (banner)                    │
├──────────────────────────────────────────────────────────────────┤
│ Cek ketersediaan tanggal: [ 20/12/2026 ]                         │
├───────────────┬───────────────┬───────────────┬──────────────────┤
│ 🚙  [Tersedia]│ 🚐 [Tidak ters]│ 🚐  [Tersedia]│ 🚘  [Tersedia]   │
│ Innova Reborn │ Hiace Commuter│ Hiace Premio  │ Alphard          │
│ MPV · 7 pnp   │ Van · 14 pnp  │ VIP Van · 14  │ MPV VIP · 5      │
│ Full  Half    │ Full   Half   │ Full   Half   │ Full    Half     │
│ 950rb 600rb   │ 1,3jt  800rb  │ 1,55jt 800rb  │ 2,4jt   1,8jt    │
│ [Pesan mobil] │ [  nonaktif  ]│ [Pesan mobil] │ [Pesan mobil]    │
├───────────────┴───────────────┴───────────────┴──────────────────┤
│ Layanan Harga Tetap: ✈️ Airport 275rb | 🏨 Hotel 275rb |           │
│                      🛕 Day Tours 300rb/orang                     │
│ ⓘ Ketentuan (overtime, zona, isi Full Day, pembatalan)           │
└──────────────────────────────────────────────────────────────────┘
(HP: kartu tersusun 1 kolom)
```

### 7.3 Form Pemesanan
```
┌──────────────────────────────────────┬───────────────────────────┐
│ Nama lengkap  [__________]           │ RINGKASAN BIAYA           │
│ WhatsApp      [__________]           │ Charter Full Day ·        │
│ Layanan [Charter Full Day ▾]         │ Hiace Commuter · 20 Des   │
│ Tanggal [20/12/2026]                 │ Charter Full Day  1.300.000│
│ Mobil   [Hiace Commuter (14) ▾]      │ Overtime 2 jam      200.000│
│ Jam     [08:00]                      │ ────────────────────────── │
│ Lokasi  [Zona 1 ▾] Detail [Kuta]     │ TOTAL           Rp1.500.000│
│ Penumpang [10]  Overtime [2]         ├───────────────────────────┤
│ Catatan [________________]           │ ⓘ Ketentuan               │
│ ⚠ daftar kesalahan (jika ada)        │                           │
│ [ Pesan Sekarang ]                   │                           │
└──────────────────────────────────────┴───────────────────────────┘
(HP: ringkasan pindah ke bawah form)
```

### 7.4 Struk (modal & cetak)
```
┌─────────────────────────────────┐
│ ✅ Pesanan berhasil! BBB-0001    │
│   PT. BERSAMA BERWISATA BALI    │
│        STRUK PEMESANAN          │
│ - - - - - - - - - - - - - - - - │
│ Kode          BBB-0001          │
│ Pelanggan     Budi Santoso      │
│ Layanan       Charter Full Day  │
│ Mobil         Hiace Commuter    │
│ Jadwal        20 Des 2026 08:00 │
│ Lokasi        Zona 1 — Kuta     │
│ Status        Menunggu          │
│ - - - - - - - - - - - - - - - - │
│ Charter Full Day   Rp1.300.000  │
│ Overtime 2 jam      Rp200.000   │
│ Total              Rp1.500.000  │
│ Kebijakan pembatalan · Terima kasih │
│        [🖨 Cetak Struk] [Tutup]  │
└─────────────────────────────────┘
```

### 7.5 Cek Pesanan
```
Kode booking [BBB-0001] [Cari]
┌──────────── Struk ───────────┐  ┌──────────────────────────────┐
│ (seperti 7.4)                │  │ Status: [Menunggu]           │
│                              │  │ Estimasi refund jika batal   │
│                              │  │ sekarang: 100% (Rp1.500.000) │
│                              │  │ [🖨 Cetak Struk]             │
└──────────────────────────────┘  └──────────────────────────────┘
```

### 7.6 Admin
```
LOGIN                          PANEL ADMIN      [Reset data contoh][Keluar]
┌────────────────────┐         [Kelola Pesanan][Kelola Armada][Laporan]
│ Username [_____]   │         ┌──────────────────────────────────────────┐
│ Password [_____]   │         │ Status [Semua ▾]  Cari [kode/nama/mobil] │
│ [   Masuk   ]      │         │ Kode | Pelanggan | Layanan | Mobil |     │
│ demo: admin/admin123│        │ Jadwal | Total | Status [Ubah ke ▾] |    │
└────────────────────┘         │ [Struk][Hapus]                           │
                               └──────────────────────────────────────────┘
KELOLA ARMADA                          LAPORAN
[+ Tambah Mobil]                       Bulan [Des 2026] [Semua] [🖨 Cetak]
┌ Form: nama, tipe ID/EN, kapasitas, ┐ ┌Total│Menunggu│Konfirm│Selesai│Batal│Pendapatan┐
│ bagasi, harga Full, harga Half     │ └─────┴────────┴───────┴───────┴─────┴──────────┘
│ [Simpan] [Batal]                   │ Pendapatan per layanan (tabel 5 layanan)
└────────────────────────────────────┘ Daftar pesanan pada periode
Tabel mobil | [Edit] [Hapus]
```

---

## 8. Rancangan Pengujian (Black Box)

| No | Skenario | Langkah / Data uji | Hasil yang diharapkan |
|---|---|---|---|
| T-01 | Format harga | Buka katalog | Harga tampil `Rp1.300.000` dst. |
| T-02 | Hitung Charter + overtime | Full Day, Hiace Commuter, 10 pax, OT 2 | Total **Rp1.500.000** |
| T-03 | Hitung Day Tours | Day Tours, 4 pax | Total **Rp1.200.000** |
| T-04 | Hitung Transfer | Airport Transfer, mobil apa pun | Total **Rp275.000** |
| T-05 | Overtime non-Charter | Pilih Airport Transfer | Kolom overtime nonaktif, OT tidak dihitung |
| T-06 | Validasi kapasitas | Alphard, 6 penumpang | Muncul pesan "melebihi kapasitas", pesanan ditolak |
| T-07 | Bentrok jadwal | Pesan mobil yang sudah berstatus Menunggu pada tanggal sama | Mobil nonaktif di dropdown / pesan bentrok |
| T-08 | Validasi WA | Isi `12345` | Pesan "Nomor WhatsApp tidak valid" |
| T-09 | Tanggal lampau | Pilih tanggal kemarin | Pesan kesalahan tanggal |
| T-10 | Kode booking | Buat pesanan baru | Kode berurutan `BBB-000n`, status Menunggu, struk tampil |
| T-11 | Ketersediaan katalog | Pilih tanggal yang sudah dipesan | Mobil tsb. tampil "Tidak tersedia" |
| T-12 | Cek pesanan | Cari `BBB-0001`, lalu `BBB-9999` | Struk tampil / pesan "tidak ditemukan" |
| T-13 | Login | `admin`/`salah`, lalu `admin`/`admin123` | Ditolak / masuk panel admin |
| T-14 | CRUD mobil | Tambah, edit harga, hapus mobil | Katalog langsung berubah |
| T-15 | Alur status | Menunggu → Dikonfirmasi → Selesai | Pilihan status hanya sesuai alur; Selesai tidak bisa diubah |
| T-16 | Batal membebaskan mobil | Ubah pesanan menjadi Dibatalkan | Mobil kembali "Tersedia" di tanggal tsb. |
| T-17 | Laporan | Filter Desember 2026 | Jumlah per status & pendapatan (hanya Dikonfirmasi + Selesai) benar |
| T-18 | Cetak | Klik cetak struk / laporan | Pratinjau cetak hanya berisi struk / laporan |
| T-19 | Dua bahasa | Klik tombol EN / ID | Seluruh teks antarmuka berganti bahasa |
| T-20 | Persistensi | Buat pesanan, tutup & buka ulang halaman | Data masih ada |
| T-21 | Reset data | Klik "Reset data contoh" | Data kembali ke data contoh awal |
| T-22 | Responsif | Buka di lebar 375 px | Tata letak 1 kolom, tidak terpotong |
| T-23 | Keamanan input | Nama diisi `<b>tes</b>` | Ditampilkan sebagai teks biasa, tidak menjadi HTML |

---

## 9. Data Contoh Awal

| Kode | Pelanggan | Layanan | Mobil | Tanggal | Total | Status |
|---|---|---|---|---|---:|---|
| BBB-0001 | Budi Santoso | Charter Full Day (10 pax, OT 2 jam), Kuta | Hiace Commuter | 20 Des 2026 | Rp1.500.000 | Menunggu |
| BBB-0002 | Sarah Johnson | Day Tours 4 orang | Innova Reborn | 10 Des 2026 | Rp1.200.000 | Dikonfirmasi |
| BBB-0003 | Wayan Sudarma | Airport Transfer | Alphard | 25 Nov 2026 | Rp275.000 | Selesai |
| BBB-0004 | Kenji Tanaka | Charter Half Day, luar zona | Hiace Premio | 15 Des 2026 | Rp800.000 | Dibatalkan |

Data ini sengaja memuat keempat status agar laporan dan alur status bisa langsung didemonstrasikan. Dua contoh dari soal (Rp1.500.000 dan Rp1.200.000) ada di dalamnya, sehingga pesanan baru akan mendapat kode mulai **BBB-0005**. Karena BBB-0001 berstatus Menunggu, Hiace Commuter pada 20 Desember 2026 tampil "Tidak tersedia", yang sekaligus menjadi demonstrasi validasi bentrok jadwal.
