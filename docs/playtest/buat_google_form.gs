/**
 * Membuat Google Form "Penilaian Game - Jejak Penti di Wae Rebo" (5 pertanyaan) secara otomatis.
 *
 * Cara pakai:
 * 1. Buka https://script.google.com lalu klik "Proyek baru".
 * 2. Hapus isi editor, tempel seluruh isi berkas ini, lalu klik Simpan.
 * 3. Pilih fungsi "buatForm" di bilah atas, lalu klik "Jalankan".
 * 4. Izinkan akses (Google meminta izin membuat formulir atas nama Anda).
 * 5. Buka "Log eksekusi": salin link "Isi formulir" untuk dibagikan ke teman,
 *    dan link "Edit formulir" untuk Anda sendiri.
 *
 * Formulir tidak mengumpulkan email atau nama.
 */
function buatForm() {
  var LINK_GAME = 'https://romanussudimin-debu.github.io/Pengembangan-Permainan-Digital/';

  var form = FormApp.create('Penilaian Game – Jejak Penti di Wae Rebo');
  form.setDescription(
    'Terima kasih sudah mencoba game "Jejak Penti di Wae Rebo", game 3D jelajah budaya Manggarai ' +
    '(tugas mata kuliah Pengembangan Permainan Digital).\n\n' +
    'Mainkan dulu: ' + LINK_GAME + '\n' +
    'Putar HP mendatar dan ketuk layar sekali agar suara aktif.\n\n' +
    'Skala: 1 = sangat buruk, 5 = sangat baik.');
  form.setCollectEmail(false);
  form.setConfirmationMessage('Terima kasih! Masukanmu sangat membantu pengembangan game ini.');

  function skala(judul) {
    form.addScaleItem().setTitle(judul).setBounds(1, 5)
      .setLabels('Sangat buruk', 'Sangat baik').setRequired(true);
  }

  skala('1. Seberapa mudah kontrol dan tujuan permainan dipahami?');
  skala('2. Seberapa baik game ini mengenalkan budaya Manggarai (Mbaru Niang, songke, lingko, Penti)?');
  skala('3. Bagaimana tampilan visual dan suara (musik, efek, dialog) game ini?');
  skala('4. Berapa nilai keseluruhan untuk game ini?');
  form.addParagraphTextItem().setTitle('5. Apa saran atau masukanmu untuk game ini?').setRequired(true);

  Logger.log('Isi formulir (bagikan ke teman): ' + form.getPublishedUrl());
  Logger.log('Edit formulir (untuk Anda): ' + form.getEditUrl());
}
