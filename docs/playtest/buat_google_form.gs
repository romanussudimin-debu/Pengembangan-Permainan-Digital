/**
 * Membuat Google Form "Penilaian Playtest - Jejak Penti di Wae Rebo" secara otomatis.
 *
 * Cara pakai:
 * 1. Buka https://script.google.com lalu klik "Proyek baru".
 * 2. Hapus isi editor, tempel seluruh isi berkas ini, lalu klik Simpan.
 * 3. Pilih fungsi "buatForm" di bilah atas, lalu klik "Jalankan".
 * 4. Izinkan akses (Google meminta izin membuat formulir atas nama Anda).
 * 5. Buka "Log eksekusi": salin link "Isi formulir" untuk dibagikan ke teman,
 *    dan link "Edit formulir" untuk Anda sendiri.
 *
 * Formulir tidak mengumpulkan email dan nama bersifat opsional.
 */
function buatForm() {
  var LINK_GAME = 'https://romanussudimin-debu.github.io/Pengembangan-Permainan-Digital/';

  var form = FormApp.create('Penilaian Playtest – Jejak Penti di Wae Rebo');
  form.setDescription(
    'Terima kasih sudah mencoba game "Jejak Penti di Wae Rebo", game 3D jelajah budaya Manggarai ' +
    '(tugas mata kuliah Pengembangan Permainan Digital).\n\n' +
    'Mainkan dulu di HP/laptop: ' + LINK_GAME + '\n' +
    'Putar HP mendatar dan ketuk layar sekali agar suara aktif. Waktu bermain ±15 menit.\n\n' +
    'Skala penilaian: 1 = sangat buruk / sangat tidak setuju, 5 = sangat baik / sangat setuju. ' +
    'Formulir ini tidak mengumpulkan email.');
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('Terima kasih! Masukanmu sangat membantu pengembangan game ini.');

  function skala(judul, bantuan, kiri, kanan) {
    form.addScaleItem().setTitle(judul).setHelpText(bantuan || '')
      .setBounds(1, 5).setLabels(kiri || 'Sangat buruk', kanan || 'Sangat baik').setRequired(true);
  }

  // --- Bagian 1: tentang pemain
  form.addSectionHeaderItem().setTitle('Bagian 1 – Tentang kamu');
  form.addTextItem().setTitle('Nama panggilan (opsional)');
  form.addMultipleChoiceItem().setTitle('Main di perangkat apa?')
    .setChoiceValues(['HP Android (browser)', 'HP Android (APK)', 'iPhone (browser)', 'Laptop/PC (browser)', 'Laptop (aplikasi Windows/Mac)'])
    .showOtherOption(true).setRequired(true);
  form.addMultipleChoiceItem().setTitle('Seberapa sering kamu bermain game?')
    .setChoiceValues(['Hampir tidak pernah', 'Kadang-kadang', 'Sering', 'Setiap hari']).setRequired(true);
  form.addCheckboxItem().setTitle('Sampai mana kamu bermain?')
    .setChoiceValues(['Level 1 – Kampung Wae Rebo', 'Level 2 – Lingko Lodok', 'Level 3 – Songke ke Labuan Bajo', 'Ending Penti'])
    .setRequired(true);
  form.addMultipleChoiceItem().setTitle('Kesulitan yang dipilih')
    .setChoiceValues(['Normal', 'Sulit', 'Tidak tahu']).setRequired(true);

  // --- Bagian 2: gameplay & teknis
  form.addPageBreakItem().setTitle('Bagian 2 – Kontrol & gameplay');
  skala('Kontrol (berjalan, melompat, kamera) mudah digunakan');
  skala('Tujuan di setiap level jelas (tahu harus ke mana dan berbuat apa)');
  skala('Tantangan dan mini-game menyenangkan', 'Teka-teki Tu\'a Golo, menenun songke, mengalirkan air, menjual songke');
  form.addMultipleChoiceItem().setTitle('Tingkat kesulitan game menurutmu')
    .setChoiceValues(['Terlalu mudah', 'Pas', 'Terlalu sulit']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('Panjang game menurutmu')
    .setChoiceValues(['Terlalu pendek', 'Pas', 'Terlalu panjang']).setRequired(true);
  skala('Game berjalan lancar (tidak macet, tidak error)');
  form.addParagraphTextItem().setTitle('Ada bug/error atau bagian yang membingungkan? Ceritakan di mana.');

  // --- Bagian 3: budaya
  form.addPageBreakItem().setTitle('Bagian 3 – Unsur budaya Manggarai');
  skala('Game membantu saya mengenal budaya Manggarai', '', 'Sangat tidak setuju', 'Sangat setuju');
  skala('Unsur budaya (Mbaru Niang, songke, lingko, Penti, caci) ditampilkan dengan hormat dan menarik', '', 'Sangat tidak setuju', 'Sangat setuju');
  form.addCheckboxItem().setTitle('Unsur budaya apa yang kamu ingat setelah bermain?')
    .setChoiceValues(['Mbaru Niang (rumah adat kerucut)', 'Compang (altar batu sakral)', 'Kain songke', 'Lingko (sawah jaring laba-laba)', 'Wae teku (mata air)', 'Penti (tahun baru adat)', 'Caci (pertunjukan di ending)', 'Labuan Bajo / Taman Nasional Komodo'])
    .showOtherOption(true);

  // --- Bagian 4: visual & audio
  form.addPageBreakItem().setTitle('Bagian 4 – Tampilan & suara');
  skala('Tampilan visual (karakter, kampung, warna) serasi dengan tema budaya');
  skala('Musik dan efek suara mendukung suasana');
  skala('Suara dialog (tokoh berbicara) jelas dan membantu');

  // --- Bagian 5: kesimpulan
  form.addPageBreakItem().setTitle('Bagian 5 – Kesan keseluruhan');
  skala('Nilai keseluruhan game ini');
  form.addMultipleChoiceItem().setTitle('Apakah kamu akan merekomendasikan game ini ke teman?')
    .setChoiceValues(['Ya', 'Mungkin', 'Tidak']).setRequired(true);
  form.addParagraphTextItem().setTitle('Apa yang paling kamu sukai?');
  form.addParagraphTextItem().setTitle('Apa yang perlu diperbaiki?');

  Logger.log('Isi formulir (bagikan ke teman): ' + form.getPublishedUrl());
  Logger.log('Edit formulir (untuk Anda): ' + form.getEditUrl());
}
