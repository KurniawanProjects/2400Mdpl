/* ============================================================
   ISI SURAT. Ganti teks, foto, nama, dan lagu di file ini saja.

   - label    : tulisan di amplop (tanggal / judul)
   - vehicle  : kendaraan yang membawa amplop pergi (rocket, drone, ufo, balloon)
   - warna    : [warna terang, warna gelap] amplop;  pita: warna pita
   - foto     : daftar foto halaman kiri (src = lokasi file, pos = bagian yang difokuskan)
   - surat    : daftar paragraf; awali dengan ✨ untuk poin daftar
   - {nama} / {panggilan} otomatis diganti dari CONFIG.nama / CONFIG.panggilan
   ============================================================ */
const CONFIG = {
  lagu: "assets/audio/jatuh-suka.mp3",   // lagu latar (diputar berulang)
  nama: "Syaina Azqia Putri",   // nama lengkap (dipakai di surat Childhood)
  panggilan: "Syaina",
  steps: [
    { label: "Childhood", vehicle: "rocket",
      warna: ["#d6edff", "#9fd0ff"], pita: "#ff6b9a",
      foto: [{ src: "assets/img/child.jpg", ar: 0.9, pos: "50% 22%" }],
      salam: "Hai! 👋",
      surat: [
        "Namaku {nama}. inii aku waktu masih kecil, lagi pegang mainan hijau dan heboh banget sama kameranya.",
        "waktuu itu aku belum tauu dunia seluas apa. tapii di kepala kecilku sudah ada wishlist:",
        "✨ kepengen lihat matahari terbit dari atas awan.",
        "✨ kepengen tidur di tenda, di pinggir danau yang cantik banget.",
        "✨ kepengen jalan jauh, capek, tapi tetap ketawa.",
        "kaloo kamu lagi baca ini, berarti aku sudah besar. tarimaa kasih ya, kamu yang sekarang sudah mewujudkan wishlistku satu per satu.",
      ],
      penutup: "pelukk dari jauh,\nSyainaa kecil" },

    { label: "18.12.2026", vehicle: "drone",
      warna: ["#fff2ad", "#ffd54f"], pita: "#ff5c8a",
      foto: [{ src: "assets/img/bromo.jpg", ar: 1.5, pos: "50% 60%" }],
      salam: "Sayang,",
      surat: [
        "pagiii ini, 18 Desember 2026, kamuu ada di Sunrise Camp Bromo. Dingin, masih gelap, dan semua orang diam menunggu langit berubah warna.",
        "mataharii memang indah. tapii buatku, pemandangan paling indah pagi ini bukan yang ada di ufuk sana. tetapii kamu, yang ada di sebelahku dari kejauhan.",
        "terimaa kasih sudah mau bangun pagi, kedinginan, dan menunggu bersamaku daari kejauhan ini. ",
        "semogaa cahaya pertama hari ini jadi doa kecil kamuu dan aku, semoga kamu dan aku selalu bisa menyambut pagi seperti ini, bersama walaupum dari kejauhan."
      ],
      penutup: "yangg selalu hangat untukmu,\nAthif" },

    { label: "19.12.2026", vehicle: "ufo",
      warna: ["#ffb4ca", "#ff7aa3"], pita: "#fff4d1",
      foto: [{ src: "assets/img/gate.jpg", ar: 1.4, pos: "50% 30%" }, { src: "assets/img/kumbolo.jpg", ar: 1.33, pos: "50% 72%" }],
      salam: "pendakii cantikuu,",
      surat: [
        "19 Desember 2026. kamuu baru saja menyelesaikan pendakian ke Ranu Kumbolo, di ketinggian 2.400 mdpl. dann ini pertama kalinya kamu mendaki sejauh ini.",
        "akuu ingat setiap langkahmu. Napas yang mulai berat, kaki yang pegal, cariee yang rasanya makin lama makin berat. kamuu sempat merasa lelah, tapi kamu tidak berhenti. kamuu terus melangkah, pelan, tapi pasti.",
        "dann lihat sekarang. danauu itu terbentang di depan matamu, tenang, dengan langit yang terasa dekat sekali. semuaa lelah tadi terbayar. tapii bagiku, yang paling luar biasa bukan danaunya. yangg paling luar biasa adalah kamu, yang hari ini membuktikan pada dirimu sendiri bahwa kamu jauh lebih kuat dari yang kamu kira.",
        "akuu bangga sekali sama kamu. bukann hanya karena kamu sampai, tapi karena kamu gaa menyerah di setiap langkah menuju ke surganya gunung semeru.",
        "mendakii itu mirip dengan mencintai. adaa tanjakan yang bikin ingin berhenti, ada lelah yang bikin ragu. tapii kalau ada seseorang yang berjalan di sampingmu, yang tahu kapan harus menunggu dan kapan harus menggenggam, tanjakan seberat apa pun terasa lebih ringan. akuu mau jadi orang itu untukmu walaupun dari kejauhan, hari ini dan di semua perjalanan setelahnya.",
        "terimaa kasih sudah memilih berjalan bersamaku dari kejauhan. terimaa kasih sudah percaya. darii tepi danau , di antara kabut dan langit yang tinggi, aku dari kejauhan cuman pengen bilang kalo aku peduli sama dan sayang sama kamu, lebih dari yang bisa kutulis di surat mana pun.",
      ],
      penutup: "selaluu di sampingmu walaupun dari kejauhan,\aAthif" },

    { label: "19.12.2026", tipe: "strip", vehicle: "balloon",
      warna: ["#e6d8ff", "#b9a0ff"], pita: "#ff7fae",
      // Strip photo booth. Bingkai foto di gambar sengaja dikosongkan (transparan).
      // Isi "fotos" dengan 3 foto (urut dari atas) supaya muncul di dalam bingkai.
      strip: {
        src: "assets/img/strip.webp", ar: 1024 / 1536,
        slots: [{ x: 26.27, y: 10.286, w: 47.656, h: 19.531 },
                { x: 26.27, y: 36.133, w: 47.656, h: 19.271 },
                { x: 26.367, y: 56.706, w: 47.559, h: 20.247 }],
        fotos: []   // contoh: ["assets/img/rakum1.jpg", "assets/img/rakum2.jpg", "assets/img/rakum3.jpg"]
      },
      surat: ["edit foto kamu di rakum? ke wa yaa pendaki cantikkuu🤍🤍"] }
  ]
};
const fill = t => t.replace(/\{nama\}/g, CONFIG.nama).replace(/\{panggilan\}/g, CONFIG.panggilan);

