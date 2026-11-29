/**
 * app.js — Ruang Nalar x AI Masuk PTN
 * Logika Utama Aplikasi: Landing Page (Eco-Green Reference), Dashboard AI Masuk PTN,
 * Katalog Materi, Ruang Baca, Tryout Simulasi UTBK/SNBT, dan Kak AI Tutor 24/7.
 */

/* ==================== DATA KATEGORI & SUBTES UTBK-SNBT ==================== */
const CATEGORIES = [
  {
    id: 'Sains & Teknologi',
    subtesCode: 'PU & Saintek',
    shortDesc: 'Memahami fenomena alam, proses biologis, serta cara kerja logika komputasi modern untuk penalaran ilmiah.',
    targetScore: 720,
    icon: '🌿'
  },
  {
    id: 'Literasi & Bahasa',
    subtesCode: 'PBM, PPU & Literasi',
    shortDesc: 'Mengasah kemampuan membaca kritis, membedakan fakta dari opini, dan menulis efektif sesuai EYD V.',
    targetScore: 740,
    icon: '📖'
  },
  {
    id: 'Logika & Matematika',
    subtesCode: 'PK & Penalaran Matematika',
    shortDesc: 'Melatih penalaran runtut, pola deduktif-induktif, dan konsep peluang dalam pemecahan soal UTBK.',
    targetScore: 750,
    icon: '📐'
  },
  {
    id: 'Sejarah & Sosial',
    subtesCode: 'Penalaran Umum & Soshum',
    shortDesc: 'Menelusuri jejak sejarah Nusantara dan memahami peran lembaga sosial dalam masyarakat modern.',
    targetScore: 710,
    icon: '🏛️'
  }
];

/* ==================== DATA 3 KARTU UNGGULAN LANDING PAGE (SESUAI REFERENSI) ==================== */
const LANDING_SHOWCASE_CARDS = [
  {
    id: 'card-1',
    category: 'Sains & Teknologi',
    moduleId: 'sains-fotosintesis',
    badge: 'Penalaran Ilmiah & Biologi',
    title: 'Ekosistem & Energi Kehidupan',
    desc: 'Pelajari bagaimana energi matahari diubah menjadi rantai kehidupan melalui bacaan terstruktur dan kuis adaptif.',
    btnText: 'Mulai Belajar',
    svgType: 'eco-cabin-1',
    page: 0
  },
  {
    id: 'card-2',
    category: 'Literasi & Bahasa',
    moduleId: 'literasi-fakta-opini',
    badge: 'Literasi Bahasa Indonesia',
    title: 'Ruang Baca Kritis & EYD V',
    desc: 'Tajamkan kemampuan menelaah teks berita, memisahkan fakta dari opini, serta menguasai struktur paragraf SNBT.',
    btnText: 'Mulai Belajar',
    svgType: 'eco-cabin-2',
    page: 0
  },
  {
    id: 'card-3',
    category: 'Logika & Matematika',
    moduleId: 'logika-deduktif-induktif',
    badge: 'Penalaran Matematika & PK',
    title: 'Logika Deduktif & Probabilitas',
    desc: 'Kuasi pola kesimpulan sahih, silogisme, dan perhitungan peluang dengan pembahasan bertahap bersama Kak AI.',
    btnText: 'Mulai Belajar',
    btnAction: 'tryout',
    svgType: 'eco-cabin-3',
    page: 0
  },
  {
    id: 'card-4',
    category: 'Sejarah & Sosial',
    moduleId: 'sejarah-jalur-rempah',
    badge: 'Sejarah & Sosiologi',
    title: 'Jalur Rempah & Pranata Sosial',
    desc: 'Telusuri jaringan maritim Nusantara dan dinamika lembaga sosial untuk memperkaya wawasan kebangsaan.',
    btnText: 'Mulai Belajar',
    svgType: 'eco-cabin-1',
    page: 1
  },
  {
    id: 'card-5',
    category: 'Sains & Teknologi',
    moduleId: 'sains-algoritma',
    badge: 'Logika Komputasi',
    title: 'Berpikir Algoritmik & Efisiensi',
    desc: 'Pahami konsep langkah sistematis, pengurutan, dan pencarian cepat dalam pemecahan masalah kuantitatif.',
    btnText: 'Mulai Belajar',
    svgType: 'eco-cabin-2',
    page: 1
  },
  {
    id: 'card-6',
    category: 'Logika & Matematika',
    moduleId: 'logika-peluang',
    badge: 'Simulasi Tryout IRT',
    title: 'Tryout Mini UTBK-SNBT Berwaktu',
    desc: 'Uji kesiapan masuk PTN impian dengan simulasi soal pilihan, timer otomatis, dan evaluasi skor IRT instan.',
    btnText: 'Mulai Tryout',
    btnAction: 'tryout',
    svgType: 'eco-cabin-3',
    page: 1
  }
];

/* ==================== DATA MODUL PEMBELAJARAN LENGKAP ==================== */
const MODULES = [
  {
    id: 'sains-fotosintesis',
    category: 'Sains & Teknologi',
    subtes: 'Penalaran Umum (PU)',
    title: 'Cara Kerja Fotosintesis pada Tumbuhan',
    subtitle: 'Bagaimana tumbuhan mengubah cahaya matahari, air, dan karbon dioksida menjadi energi kehidupan.',
    readTime: '5 menit baca',
    level: 'Dasar',
    aiTip: 'Ingat jembatan keledai Kak AI: Terang = Tilakoid = Pecah Air (O₂ keluar). Gelap = Stroma = Siklus Calvin (CO₂ jadi Glukosa).',
    sections: [
      {
        heading: 'Mengapa Fotosintesis Penting bagi Kehidupan?',
        paragraphs: [
          'Fotosintesis merupakan proses biokimia fundamental yang dilakukan oleh tumbuhan hijau, alga, dan sebagian bakteri untuk menghasilkan makanannya sendiri. Melalui proses ini, energi cahaya matahari ditangkap oleh pigmen hijau bernama klorofil yang tersimpan di dalam organel kloroplas.',
          'Tanpa fotosintesis, rantai makanan di bumi tidak akan terbentuk. Selain menghasilkan glukosa sebagai sumber energi bagi tumbuhan itu sendiri, proses ini melepaskan oksigen ke atmosfer yang dibutuhkan oleh manusia dan hewan untuk bernapas.'
        ]
      },
      {
        heading: 'Dua Tahap Utama dalam Fotosintesis',
        paragraphs: [
          'Secara garis besar, fotosintesis berlangsung dalam dua tahapan yang saling berkaitan: reaksi terang dan reaksi gelap (siklus Calvin). Reaksi terang terjadi di membran tilakoid ketika cahaya matahari diserap untuk memecah molekul air menjadi oksigen, proton, dan elektron.',
          'Sementara itu, reaksi gelap berlangsung di bagian stroma kloroplas dan tidak bergantung langsung pada cahaya. Pada tahap ini, karbon dioksida yang masuk melalui stomata daun diikat dan diolah menggunakan energi kimia dari reaksi terang untuk membentuk glukosa.'
        ]
      }
    ],
    takeaways: [
      'Bahan utama fotosintesis adalah air, karbon dioksida, dan energi cahaya matahari.',
      'Klorofil berperan menangkap energi cahaya di dalam kloroplas daun.',
      'Hasil akhir fotosintesis berupa glukosa (sumber energi) dan gas oksigen.'
    ],
    quiz: [
      {
        question: 'Di bagian manakah reaksi gelap (siklus Calvin) pada proses fotosintesis berlangsung?',
        options: [
          'Membran tilakoid',
          'Stroma kloroplas',
          'Dinding sel akar',
          'Pembuluh xilem batang'
        ],
        correctIndex: 1,
        explanation: 'Reaksi gelap terjadi di stroma kloroplas, sedangkan reaksi terang berlangsung di membran tilakoid.',
        aiStepByStep: '1) Identifikasi kata kunci: "reaksi gelap / siklus Calvin". 2) Ingat struktur kloroplas: grana/tilakoid menangkap foton (reaksi terang), sedangkan cairan stroma mengikat CO₂ (reaksi gelap). Maka jawabannya Stroma kloroplas.'
      },
      {
        question: 'Gas apa yang dilepaskan ke udara sebagai hasil sampingan dari pemecahan molekul air pada reaksi terang?',
        options: [
          'Nitrogen',
          'Karbon monoksida',
          'Oksigen',
          'Metana'
        ],
        correctIndex: 2,
        explanation: 'Pemecahan molekul air (fotolisis) pada reaksi terang menghasilkan gas oksigen yang dilepaskan ke atmosfer.',
        aiStepByStep: '1) Fotolisis air: 2H₂O → 4H⁺ + 4e⁻ + O₂. 2) Dari persamaan kimia tersebut, molekul gas yang dilepaskan adalah Oksigen (O₂).'
      }
    ]
  },
  {
    id: 'sains-algoritma',
    category: 'Sains & Teknologi',
    subtes: 'Pengetahuan Kuantitatif (PK)',
    title: 'Mengenal Algoritma dalam Kehidupan Sehari-hari',
    subtitle: 'Memahami konsep langkah logis dan terurut yang menjadi dasar kerja komputer maupun aktivitas harian.',
    readTime: '6 menit baca',
    level: 'Dasar',
    aiTip: 'Dalam soal UTBK Penalaran Umum & PK, algoritma sering muncul sebagai soal urutan prosedur (flowchart) dan efisiensi pencarian biner.',
    sections: [
      {
        heading: 'Apa Itu Algoritma?',
        paragraphs: [
          'Banyak orang mengira algoritma hanya berkaitan dengan kode pemrograman yang rumit. Padahal, algoritma pada dasarnya adalah serangkaian langkah logis yang tersusun secara sistematis untuk menyelesaikan suatu masalah atau mencapai tujuan tertentu.',
          'Saat Anda mengikuti resep memasak nasi goreng atau menentukan rute tercepat menuju stasiun, Anda sebenarnya sedang menjalankan algoritma. Setiap langkah memiliki urutan yang jelas dan kondisi berhenti yang pasti.'
        ]
      },
      {
        heading: 'Ciri-Ciri Algoritma yang Baik',
        paragraphs: [
          'Agar dapat dijalankan secara efektif—baik oleh manusia maupun komputer—sebuah algoritma harus memiliki masukan (input) yang jelas, langkah yang tidak ambigu, keluaran (output) yang terukur, serta jumlah langkah yang terbatas agar proses tidak berputar tanpa henti.',
          'Dalam ilmu komputer, pemilihan algoritma yang efisien sangat menentukan kecepatan sebuah aplikasi. Misalnya, mencari satu nama pada daftar kontak yang sudah diurutkan jauh lebih cepat dibandingkan memeriksa satu per satu secara acak.'
        ]
      }
    ],
    takeaways: [
      'Algoritma adalah urutan langkah logis untuk menyelesaikan suatu persoalan.',
      'Algoritma yang baik harus jelas, tidak ambigu, dan memiliki titik berhenti.',
      'Efisiensi algoritma menentukan seberapa cepat dan hemat sumber daya sebuah solusi bekerja.'
    ],
    quiz: [
      {
        question: 'Manakah di bawah ini yang merupakan syarat utama sebuah algoritma yang baik?',
        options: [
          'Memiliki langkah yang tak terbatas agar terus berjalan',
          'Langkahnya tersusun jelas, tidak ambigu, dan memiliki akhir',
          'Harus selalu ditulis dalam bahasa pemrograman tertentu',
          'Tidak memerlukan keluaran atau hasil akhir'
        ],
        correctIndex: 1,
        explanation: 'Algoritma yang baik harus jelas (tidak bermakna ganda) dan terbatas (memiliki kondisi berhenti yang pasti).',
        aiStepByStep: '1) Eliminasi opsi yang salah: langkah tak terbatas menyebabkan infinite loop. 2) Algoritma tidak wajib ditulis dengan bahasa pemrograman (bisa bahasa manusia/pseudocode). 3) Syarat Donald Knuth: Finiteness (berakhir) & Definiteness (tidak ambigu).'
      },
      {
        question: 'Mengapa pengurutan data (sorting) sering dilakukan sebelum proses pencarian data berukuran besar?',
        options: [
          'Agar ukuran file menjadi lebih besar',
          'Karena komputer tidak bisa membaca data acak',
          'Untuk mempercepat dan mengefisienkan proses pencarian',
          'Untuk menghapus data yang tidak diperlukan'
        ],
        correctIndex: 2,
        explanation: 'Data yang terurut memungkinkan penggunaan algoritma pencarian yang jauh lebih cepat, seperti pencarian biner.',
        aiStepByStep: '1) Tanpa pengurutan, komputer harus mengecek N data satu per satu (Linear Search). 2) Dengan data terurut, komputer bisa membelah dua ruang pencarian (Binary Search) sehingga jauh lebih cepat.'
      }
    ]
  },
  {
    id: 'literasi-fakta-opini',
    category: 'Literasi & Bahasa',
    subtes: 'Literasi Bahasa Indonesia',
    title: 'Membedakan Fakta dan Opini dalam Teks Berita',
    subtitle: 'Keterampilan membaca kritis agar tidak mudah terkecoh oleh bias informasi di ruang digital.',
    readTime: '5 menit baca',
    level: 'Dasar',
    aiTip: 'Trik Cepat UTBK: Cari kata sifat subjektif ("terbaik", "sangat mengkhawatirkan", "seharusnya", "diprediksi") → 99% itu OPINI! Kalau ada angka/tanggal yang sudah terjadi → FAKTA.',
    sections: [
      {
        heading: 'Mengenali Karakteristik Fakta',
        paragraphs: [
          'Fakta adalah pernyataan mengenai suatu peristiwa, data, atau keadaan yang benar-benar terjadi dan dapat dibuktikan kebenarannya secara objektif. Dalam teks berita, fakta biasanya didukung oleh angka, tanggal, lokasi, atau keterangan langsung dari narasumber yang berwenang.',
          'Sebagai contoh, kalimat "Curah hujan di wilayah Bogor pada bulan November tercatat sebesar 320 milimeter menurut data BMKG" merupakan fakta karena kebenarannya dapat diverifikasi melalui catatan resmi.'
        ]
      },
      {
        heading: 'Mengenali Ciri-Ciri Opini',
        paragraphs: [
          'Berbeda dengan fakta, opini adalah pandangan, penilaian, atau tafsir subjektif seseorang terhadap suatu peristiwa. Opini sering ditandai oleh kata-kata yang bersifat evaluatif atau prediktif, seperti "sebaiknya", "menurut saya", "sangat buruk", atau "kemungkinan besar".',
          'Membedakan keduanya bukan berarti opini tidak berguna. Opini yang dibangun di atas fakta yang kuat membantu kita memahami konteks suatu isu. Namun, pembaca yang cermat perlu selalu memisahkan mana data mentah dan mana sudut pandang penulis.'
        ]
      }
    ],
    takeaways: [
      'Fakta bersifat objektif dan dapat diverifikasi melalui bukti atau data resmi.',
      'Opini bersifat subjektif dan mencerminkan penilaian atau perkiraan pribadi.',
      'Membaca kritis membantu kita menyaring informasi secara lebih jernih.'
    ],
    quiz: [
      {
        question: 'Manakah kalimat berikut yang termasuk pernyataan fakta?',
        options: [
          'Transportasi umum di kota ini seharusnya diperbanyak agar lebih nyaman.',
          'Kereta Cepat Jakarta-Bandung mulai beroperasi secara komersial pada Oktober 2023.',
          'Buku novel sejarah jauh lebih menarik dibandingkan buku biografi.',
          'Cuaca hari ini terasa terlalu panas untuk berjalan kaki.'
        ],
        correctIndex: 1,
        explanation: 'Tanggal dimulainya operasional komersial adalah peristiwa nyata yang dapat dibuktikan secara objektif.',
        aiStepByStep: '1) Opsi A ada kata "seharusnya" (saran/opini). 2) Opsi C ada kata "lebih menarik" (penilaian relatif). 3) Opsi D ada kata "terlalu panas" (rasa subjektif). 4) Opsi B menyebut waktu historis terverifikasi ("Oktober 2023").'
      },
      {
        question: 'Kata penanda manakah yang paling sering muncul dalam sebuah kalimat opini?',
        options: [
          'Berdasarkan data sensus',
          'Tercatat pada pukul 08.00 WIB',
          'Sebaiknya dan menurut pendapat saya',
          'Berlokasi di Provinsi Jawa Barat'
        ],
        correctIndex: 2,
        explanation: 'Kata "sebaiknya" dan "menurut pendapat saya" menunjukkan anjuran atau sudut pandang subjektif.',
        aiStepByStep: 'Kata modalitas seperti "sebaiknya", "seharusnya", dan klausa "menurut pendapat saya" secara eksplisit menandai sikap subjektif penutur.'
      }
    ]
  },
  {
    id: 'literasi-paragraf-eyd',
    category: 'Literasi & Bahasa',
    subtes: 'Pemahaman Bacaan & Menulis (PBM)',
    title: 'Menyusun Paragraf Efektif sesuai Kaidah EYD V',
    subtitle: 'Panduan praktis merangkai gagasan utama dan kalimat penjelas agar tulisan mudah dipahami.',
    readTime: '6 menit baca',
    level: 'Menengah',
    aiTip: 'Subtes PBM hampir selalu menanyakan: (1) Kata depan "di" vs imbuhan "di-", (2) Koma sebelum "tetapi/melainkan/sedangkan", dan (3) Kalimat tidak padu dalam paragraf.',
    sections: [
      {
        heading: 'Kesatuan dan Kepaduan Paragraf',
        paragraphs: [
          'Paragraf yang baik dibangun di atas satu gagasan utama yang jelas. Gagasan tersebut umumnya diletakkan pada kalimat pertama (paragraf deduktif) agar pembaca langsung menangkap inti pembahasan sejak awal, lalu diikuti beberapa kalimat penjelas yang saling berhubungan.',
          'Kesalahan yang sering terjadi dalam menulis adalah menumpuk terlalu banyak ide berbeda di dalam satu paragraf. Akibatnya, alur baca menjadi melelahkan dan pesan utama sulit ditangkap.'
        ]
      },
      {
        heading: 'Ketepatan Ejaan dan Tanda Baca',
        paragraphs: [
          'Berdasarkan Ejaan yang Disempurnakan Edisi Kelima (EYD V), kejelasan makna sangat dipengaruhi oleh ketepatan penulisan kata depan dan tanda baca. Misalnya, penulisan kata depan "di" yang menunjukkan tempat harus dipisah ("di rumah", "di perpustakaan"), sedangkan imbuhan "di-" pada kata kerja pasif ditulis serangkai ("dibaca", "ditulis").',
          'Selain itu, penggunaan tanda koma sebelum kata hubung pertentangan seperti "tetapi", "melainkan", dan "sedangkan" membantu mengatur jeda napas pembaca sekaligus mencegah salah tafsir.'
        ]
      }
    ],
    takeaways: [
      'Satu paragraf sebaiknya hanya membahas satu gagasan utama secara tuntas.',
      'Kata depan "di" sebagai penunjuk tempat ditulis terpisah, sedangkan imbuhan "di-" ditulis serangkai.',
      'Tanda koma wajib digunakan sebelum kata hubung "tetapi", "melainkan", dan "sedangkan".'
    ],
    quiz: [
      {
        question: 'Manakah penulisan kata berunsur "di" yang tepat sesuai kaidah EYD V?',
        options: [
          'Buku itu diletakkan dimeja belajar dan belum di baca.',
          'Buku itu di letakkan di meja belajar dan belum dibaca.',
          'Buku itu diletakkan di meja belajar dan belum dibaca.',
          'Buku itu diletakkan dimeja belajar dan belum dibaca.'
        ],
        correctIndex: 2,
        explanation: '"diletakkan" dan "dibaca" adalah kata kerja pasif (ditulis serangkai), sedangkan "di meja" menunjukkan tempat (ditulis terpisah).',
        aiStepByStep: 'Uji dengan mengubah ke bentuk aktif "me-": diletakkan → meletakkan (bisa = imbuhan = serangkai); di meja → memeja (tidak bisa = kata depan tempat = dipisah); dibaca → membaca (bisa = imbuhan = serangkai).'
      },
      {
        question: 'Mengapa setiap paragraf disarankan hanya memuat satu gagasan utama?',
        options: [
          'Agar jumlah halaman tulisan menjadi lebih panjang',
          'Agar alur pemikiran runtut dan mudah dipahami pembaca',
          'Karena kalimat penjelas tidak diperlukan dalam paragraf',
          'Agar penulis tidak perlu menggunakan tanda baca koma'
        ],
        correctIndex: 1,
        explanation: 'Kesatuan gagasan menjaga fokus paragraf sehingga pembaca dapat menangkap pesan tanpa kebingungan.',
        aiStepByStep: 'Syarat paragraf efektif adalah Kesatuan (Unity) dan Kepaduan (Coherence). Satu gagasan utama menjamin kesatuan ide agar pembaca fokus.'
      }
    ]
  },
  {
    id: 'logika-deduktif-induktif',
    category: 'Logika & Matematika',
    subtes: 'Penalaran Umum (PU)',
    title: 'Berpikir Deduktif dan Induktif dalam Pemecahan Masalah',
    subtitle: 'Memahami dua pola penalaran utama untuk menarik kesimpulan yang sahih dan dapat dipertanggungjawabkan.',
    readTime: '7 menit baca',
    level: 'Menengah',
    aiTip: 'Rumus Silogisme PU: Premis 1 (P → Q), Premis 2 (Q → R), Kesimpulan Sahih: (P → R). Hati-hati jebakan konvers terbalik!',
    sections: [
      {
        heading: 'Penalaran Deduktif: Dari Umum ke Khusus',
        paragraphs: [
          'Penalaran deduktif berangkat dari sebuah aturan, prinsip, atau premis umum yang diyakini benar, kemudian diterapkan pada kasus yang lebih spesifik untuk menghasilkan kesimpulan yang pasti.',
          'Contoh sederhananya: semua mamalia bernapas dengan paru-paru (premis umum). Paus adalah mamalia (premis khusus). Maka, paus bernapas dengan paru-paru (kesimpulan). Selama kedua premis awalnya benar dan strukturnya tepat, kesimpulan deduktif pasti benar.'
        ]
      },
      {
        heading: 'Penalaran Induktif: Dari Pengamatan ke Pola Umum',
        paragraphs: [
          'Sebaliknya, penalaran induktif dimulai dari sekumpulan pengamatan atau data spesifik untuk merumuskan dugaan atau kesimpulan umum. Pola ini sangat sering dipakai dalam penelitian ilmiah maupun pengambilan keputusan sehari-hari.',
          'Misalnya, jika selama dua minggu terakhir kereta komuter selalu lebih padat pada pukul 07.00 hingga 08.00 pagi, Anda menyimpulkan bahwa jam tersebut adalah waktu sibuk. Kesimpulan induktif bersifat probabilistik: semakin banyak bukti yang mendukung, semakin kuat kesimpulannya.'
        ]
      }
    ],
    takeaways: [
      'Penalaran deduktif bergerak dari aturan umum menuju kesimpulan khusus yang pasti.',
      'Penalaran induktif bergerak dari pengamatan khusus menuju pola umum yang bersifat kemungkinan.',
      'Kedua pola penalaran saling melengkapi dalam analisis ilmiah dan kehidupan sehari-hari.'
    ],
    quiz: [
      {
        question: 'Pola penalaran yang menarik kesimpulan umum berdasarkan beberapa pengamatan kasus khusus disebut...',
        options: [
          'Penalaran deduktif',
          'Penalaran induktif',
          'Penalaran kontradiktif',
          'Penalaran sirkular'
        ],
        correctIndex: 1,
        explanation: 'Penalaran induktif mengumpulkan contoh atau pengamatan spesifik terlebih dahulu untuk membentuk kesimpulan umum.',
        aiStepByStep: 'Khusus → Umum = Induktif. Umum → Khusus = Deduktif.'
      },
      {
        question: 'Jika semua segitiga memiliki jumlah sudut 180 derajat, dan bangun ABC adalah segitiga, maka jumlah sudut bangun ABC adalah 180 derajat. Ini adalah contoh...',
        options: [
          'Penalaran induktif',
          'Dugaan acak',
          'Penalaran deduktif',
          'Generalisasi tergesa-gesa'
        ],
        correctIndex: 2,
        explanation: 'Kesimpulan ditarik secara pasti dari kaidah umum geometri menuju kasus spesifik bangun ABC (deduktif).',
        aiStepByStep: 'Premis Mayor (Umum): Semua segitiga sudutnya 180°. Premis Minor (Khusus): ABC adalah segitiga. Konklusi Pasti: Sudut ABC = 180°. Ini adalah Modus Ponens pada penalaran deduktif.'
      }
    ]
  },
  {
    id: 'logika-peluang',
    category: 'Logika & Matematika',
    subtes: 'Penalaran Matematika (PM)',
    title: 'Memahami Peluang Sederhana dari Kejadian Sehari-hari',
    subtitle: 'Cara membaca kemungkinan suatu peristiwa secara rasional menggunakan konsep probabilitas dasar.',
    readTime: '5 menit baca',
    level: 'Dasar',
    aiTip: 'Ingat! P(A) = n(A) / n(S). Untuk dua kejadian saling bebas (seperti lemparan koin berulang), hasil masa lalu TIDAK mengubah peluang lemparan berikutnya.',
    sections: [
      {
        heading: 'Apa Makna Nilai Peluang?',
        paragraphs: [
          'Dalam matematika, peluang (probabilitas) mengukur seberapa besar kemungkinan suatu peristiwa akan terjadi. Nilai peluang selalu berada di antara 0 hingga 1. Nilai 0 berarti peristiwa tersebut mustahil terjadi, sedangkan nilai 1 berarti peristiwa tersebut pasti terjadi.',
          'Rumus dasar peluang sebuah kejadian adalah jumlah hasil yang diharapkan dibagi dengan jumlah seluruh kemungkinan hasil yang setara (ruang sampel).'
        ]
      },
      {
        heading: 'Menghindari Kekeliruan Intuisi',
        paragraphs: [
          'Salah satu jebakan berpikir yang paling umum disebut kekeliruan penjudi (gambler\'s fallacy). Misalnya, saat melempar koin seimbang sebanyak empat kali dan semuanya muncul sisi "gambar", banyak orang mengira lemparan kelima pasti akan muncul "angka".',
          'Padahal, setiap lemparan koin bersifat saling bebas. Koin tidak memiliki ingatan atas hasil sebelumnya, sehingga peluang munculnya sisi "angka" pada lemparan kelima tetap 1/2 atau 50 persen.'
        ]
      }
    ],
    takeaways: [
      'Nilai peluang berkisar antara 0 (mustahil) sampai 1 (pasti terjadi).',
      'Peluang dihitung dengan membagi jumlah kejadian yang diinginkan dengan total ruang sampel.',
      'Pada kejadian saling bebas, hasil sebelumnya tidak memengaruhi peluang kejadian berikutnya.'
    ],
    quiz: [
      {
        question: 'Sebuah dadu bersisi enam yang seimbang dilempar satu kali. Berapakah peluang munculnya mata dadu bilangan genap (2, 4, atau 6)?',
        options: [
          '1/6',
          '1/3',
          '1/2',
          '2/3'
        ],
        correctIndex: 2,
        explanation: 'Ada 3 bilangan genap (2, 4, 6) dari total 6 sisi dadu, sehingga peluangnya adalah 3/6 atau disederhanakan menjadi 1/2.',
        aiStepByStep: '1) Ruang sampel n(S) = {1,2,3,4,5,6} → 6 kemungkinan. 2) Kejadian genap n(A) = {2,4,6} → 3 kemungkinan. 3) P(A) = 3/6 = 1/2.'
      },
      {
        question: 'Jika sebuah koin seimbang dilempar 3 kali dan selalu muncul sisi angka, berapakah peluang muncul sisi gambar pada lemparan ke-4?',
        options: [
          'Lebih besar dari 50% karena belum pernah muncul',
          'Tetap 50% (1/2) karena tiap lemparan saling bebas',
          'Menjadi 25% karena sisi angka sedang dominan',
          'Pasti 100% muncul gambar'
        ],
        correctIndex: 1,
        explanation: 'Setiap lemparan koin adalah kejadian independen (saling bebas), sehingga peluangnya selalu tetap 1/2.',
        aiStepByStep: 'Lemparan ke-4 tidak dipengaruhi lemparan ke-1, 2, maupun 3. Koin seimbang hanya punya 2 sisi (Angka & Gambar), maka peluang Gambar tetap 1/2 (50%).'
      }
    ]
  },
  {
    id: 'sejarah-jalur-rempah',
    category: 'Sejarah & Sosial',
    subtes: 'Literasi Bahasa Indonesia',
    title: 'Jalur Rempah Nusantara dan Jaringan Dagang Global',
    subtitle: 'Menelusuri bagaimana cengkih dan pala dari kepulauan timur Indonesia menghubungkan berbagai peradaban dunia.',
    readTime: '6 menit baca',
    level: 'Dasar',
    aiTip: 'Teks bertema sejarah maritim & Jalur Rempah sering dijadikan bacaan utama subtes Literasi Bahasa Indonesia untuk menguji pemahaman inferensial.',
    sections: [
      {
        heading: 'Nusantara sebagai Poros Maritim Dunia',
        paragraphs: [
          'Jauh sebelum kedatangan bangsa Eropa pada abad ke-16, kepulauan Nusantara telah menjadi simpul penting dalam perdagangan maritim internasional. Komoditas utama yang sangat dicari adalah rempah-rempah aromatik seperti cengkih dari Maluku Utara, pala dari Kepulauan Banda, serta lada dari Sumatra dan Jawa.',
          'Pedagang dari Tiongkok, India, Persia, hingga Jazirah Arab berlayar mengikuti pola angin muson untuk bertransaksi di pelabuhan-pelabuhan strategis seperti Sriwijaya, Malaka, Banten, dan Makassar.'
        ]
      },
      {
        heading: 'Pertukaran Budaya di Balik Perdagangan',
        paragraphs: [
          'Jalur Rempah bukan sekadar lintasan pertukaran barang ekonomi, melainkan juga ruang perjumpaan budaya, bahasa, aksara, sistem kepercayaan, dan teknologi pelayaran. Pelabuhan dagang tumbuh menjadi kota kosmopolitan tempat berbagai komunitas hidup berdampingan.',
          'Mempelajari sejarah Jalur Rempah membantu kita memahami bahwa keragaman budaya Indonesia saat ini merupakan warisan panjang dari keterbukaan interaksi maritim sejak berabad-abad silam.'
        ]
      }
    ],
    takeaways: [
      'Cengkih dan pala merupakan komoditas endemik kepulauan Maluku yang mendunia.',
      'Pelayaran dagang kuno sangat bergantung pada ritme angin muson.',
      'Jalur Rempah turut membentuk keragaman budaya, bahasa, dan arsitektur di Nusantara.'
    ],
    quiz: [
      {
        question: 'Kepulauan manakah yang sejak lama dikenal sebagai daerah asal komoditas pala dan cengkih Nusantara?',
        options: [
          'Kepulauan Maluku dan Banda',
          'Pedalaman Kalimantan Tengah',
          'Dataran tinggi Dieng',
          'Pesisir selatan Pulau Bali'
        ],
        correctIndex: 0,
        explanation: 'Cengkih berasal dari Kepulauan Maluku Utara (Ternate, Tidore, dan sekitarnya), sedangkan pala berasal dari Kepulauan Banda.',
        aiStepByStep: 'Sesuai paragraf ke-1: Cengkih endemik Maluku Utara dan pala berasal dari Kepulauan Banda.'
      },
      {
        question: 'Selain pertukaran komoditas ekonomi, dampak penting apa yang lahir dari interaksi di Jalur Rempah?',
        options: [
          'Terputusnya hubungan antarpulau di Nusantara',
          'Pertukaran budaya, bahasa, pengetahuan, dan teknologi maritim',
          'Hilangnya seluruh pelabuhan dagang lokal',
          'Berhentinya pelayaran lintas samudra'
        ],
        correctIndex: 1,
        explanation: 'Pelabuhan-pelabuhan dagang menjadi tempat bertemunya berbagai bangsa yang mendorong pertukaran budaya dan ilmu pengetahuan.',
        aiStepByStep: 'Interaksi kosmopolitan di pelabuhan melahirkan asimilasi dan akulturasi budaya, bahasa, aksara, hingga teknologi perkapalan.'
      }
    ]
  },
  {
    id: 'sejarah-lembaga-sosial',
    category: 'Sejarah & Sosial',
    subtes: 'Penalaran Umum (PU)',
    title: 'Peran Lembaga Sosial dalam Menjaga Keteraturan Masyarakat',
    subtitle: 'Memahami fungsi keluarga, pendidikan, dan pranata hukum dalam memenuhi kebutuhan hidup bersama.',
    readTime: '5 menit baca',
    level: 'Dasar',
    aiTip: 'Bedakan sosialisasi primer (keluarga = pertama kali sejak lahir) dan sosialisasi sekunder (sekolah, teman sebaya, media massa, lembaga hukum).',
    sections: [
      {
        heading: 'Mengapa Lembaga Sosial Terbentuk?',
        paragraphs: [
          'Dalam kajian sosiologi, lembaga sosial (pranata sosial) adalah sistem norma dan tata kelakuan yang terstruktur untuk memenuhi kebutuhan dasar manusia dalam kehidupan bermasyarakat. Tanpa aturan bersama yang disepakati, interaksi antarindividu akan mudah memicu ketidakteraturan.',
          'Lembaga sosial mencakup berbagai bidang penting, mulai dari lembaga keluarga, lembaga pendidikan, lembaga ekonomi, lembaga agama, hingga lembaga politik dan hukum.'
        ]
      },
      {
        heading: 'Fungsi Nyata dalam Kehidupan Sehari-hari',
        paragraphs: [
          'Lembaga keluarga berperan sebagai lingkungan sosialisasi pertama tempat seorang anak mengenal nilai kesopanan, kasih sayang, dan tanggung jawab. Selanjutnya, lembaga pendidikan memperluas pengetahuan, keterampilan, serta kesiapan seseorang untuk berperan aktif di masyarakat.',
          'Di sisi lain, lembaga ekonomi mengatur produksi serta distribusi barang dan jasa, sementara lembaga hukum memastikan hak dan kewajiban warga negara terlindungi secara adil.'
        ]
      }
    ],
    takeaways: [
      'Lembaga sosial adalah sistem norma yang dibentuk untuk memenuhi kebutuhan hidup masyarakat.',
      'Keluarga merupakan agen sosialisasi pertama dan paling mendasar bagi individu.',
      'Setiap lembaga sosial memiliki peran spesifik namun saling menopang keteraturan bersama.'
    ],
    quiz: [
      {
        question: 'Lembaga sosial manakah yang menjadi lingkungan sosialisasi pertama bagi seorang anak?',
        options: [
          'Lembaga ekonomi',
          'Lembaga keluarga',
          'Lembaga peradilan',
          'Lembaga industri'
        ],
        correctIndex: 1,
        explanation: 'Keluarga adalah unit sosial pertama tempat individu belajar nilai dasar, norma, dan cara berinteraksi.',
        aiStepByStep: 'Lembaga keluarga menjalankan fungsi sosialisasi primer sebelum anak memasuki lembaga pendidikan formal.'
      },
      {
        question: 'Apa tujuan utama terbentuknya berbagai lembaga sosial di dalam masyarakat?',
        options: [
          'Membatasi seluruh kegiatan ekonomi warga',
          'Memenuhi kebutuhan pokok manusia dan menjaga keteraturan sosial',
          'Menghapus perbedaan budaya di setiap daerah',
          'Menggantikan peran individu dalam mengambil keputusan pribadi'
        ],
        correctIndex: 1,
        explanation: 'Lembaga sosial hadir untuk mengatur tata kelakuan agar kebutuhan dasar masyarakat terpenuhi secara tertib.',
        aiStepByStep: 'Pranata/lembaga sosial dibentuk dari norma-norma masyarakat untuk memenuhi kebutuhan dasar dan menjaga ketertiban sosial (social order).'
      }
    ]
  }
];

/* ==================== SOAL TRYOUT MINI SIMULASI UTBK-SNBT (IRT) ==================== */
const TRYOUT_QUESTIONS = [
  {
    id: 'to-1',
    subtes: 'Penalaran Umum (PU)',
    question: 'Semua mahasiswa yang lolos SNBT rajin berlatih soal penalaran. Sebagian siswa kelas XII SMA Nusantara lolos SNBT. Simpulan manakah yang PALING TEPAT?',
    options: [
      'Semua siswa kelas XII SMA Nusantara rajin berlatih soal penalaran.',
      'Sebagian siswa kelas XII SMA Nusantara rajin berlatih soal penalaran.',
      'Siswa yang rajin berlatih soal penalaran pasti berasal dari SMA Nusantara.',
      'Tidak ada siswa kelas XII SMA Nusantara yang rajin berlatih soal.'
    ],
    correctIndex: 1,
    irtWeight: 180,
    explanation: 'Premis 1: Semua lolos SNBT → rajin berlatih. Premis 2: Sebagian siswa kelas XII → lolos SNBT. Maka sebagian siswa kelas XII SMA Nusantara rajin berlatih soal penalaran.'
  },
  {
    id: 'to-2',
    subtes: 'Pemahaman Bacaan & Menulis (PBM)',
    question: 'Manakah kalimat berikut yang penulisannya BAKU dan sesuai dengan kaidah EYD Edisi Kelima?',
    options: [
      'Para peserta tryout sedang menganalisa hasil ujian di ruang diskusi, tetapi sebagian memilih pulang.',
      'Para peserta tryout sedang menganalisis hasil ujian di ruang diskusi, tetapi sebagian memilih pulang.',
      'Para peserta tryout sedang menganalisis hasil ujian diruang diskusi tetapi sebagian memilih pulang.',
      'Para peserta tryout sedang meng-analisis hasil ujian di ruang diskusi, melainkan sebagian memilih pulang.'
    ],
    correctIndex: 1,
    irtWeight: 170,
    explanation: 'Kata baku adalah "menganalisis" (bukan menganalisa), kata depan tempat ditulis terpisah "di ruang diskusi", dan tanda koma wajib mendahului kata hubung pertentangan ", tetapi".'
  },
  {
    id: 'to-3',
    subtes: 'Pengetahuan Kuantitatif (PK)',
    question: 'Dalam sebuah kotak terdapat 5 bola hijau dan 3 bola putih. Jika diambil 1 bola secara acak, berapakah peluang terambilnya bola berwarna hijau?',
    options: [
      '3/8',
      '5/8',
      '3/5',
      '1/2'
    ],
    correctIndex: 1,
    irtWeight: 175,
    explanation: 'Total bola n(S) = 5 + 3 = 8. Jumlah bola hijau n(H) = 5. Maka peluang P(H) = 5/8.'
  },
  {
    id: 'to-4',
    subtes: 'Literasi Bahasa Indonesia',
    question: '"Menurut perkiraan pengamat pendidikan, persaingan masuk program studi Ilmu Komputer tahun depan kemungkinan besar akan meningkat tajam." Kalimat tersebut tergolong...',
    options: [
      'Fakta empiris yang sudah terverifikasi',
      'Data statistik resmi pemerintah',
      'Opini prediktif dari narasumber',
      'Hukum ilmiah yang bersifat mutlak'
    ],
    correctIndex: 2,
    irtWeight: 175,
    explanation: 'Frasa "Menurut perkiraan", "tahun depan", dan "kemungkinan besar" menunjukkan bahwa kalimat tersebut adalah opini yang bersifat prediksi.'
  }
];

/* ==================== MANAJEMEN STATE APLIKASI ==================== */
const STORAGE_KEY = 'ruang_nalar_completed_v1';
const TRYOUT_STORAGE_KEY = 'ruang_nalar_tryout_v1';

let state = {
  currentView: 'landing', // 'landing' | 'login' | 'dashboard' | 'main'
  selectedCategory: 'Semua',
  searchQuery: '',
  completedIds: [],
  activeModuleId: null,
  quizAnswers: {}, // { [moduleId]: { [questionIndex]: selectedOptionIndex } }
  showcasePage: 0,
  tryoutAnswers: {}, // { [qIndex]: optionIndex }
  tryoutSubmitted: false,
  tryoutScoreIRT: 642,
  tryoutTimerSec: 300,
  tryoutInterval: null,
  aiChatHistory: [
    {
      sender: 'ai',
      text: 'Halo Pejuang PTN! 👋 Aku Kak AI dari Ruang Nalar. Mau bahas materi UTBK, tanya trik cepat silogisme, atau minta rekomendasi belajar hari ini?'
    }
  ]
};

let toastTimer = null;

/* ==================== PERSISTENSI LOCALSTORAGE & COOKIE SYNC ==================== */
function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        state.completedIds = parsed.filter(id => MODULES.some(m => m.id === id));
      }
    }
    const savedTryout = localStorage.getItem(TRYOUT_STORAGE_KEY);
    if (savedTryout) {
      const parsedTo = JSON.parse(savedTryout);
      if (parsedTo && typeof parsedTo.scoreIRT === 'number') {
        state.tryoutScoreIRT = parsedTo.scoreIRT;
        state.tryoutAnswers = parsedTo.answers || {};
        state.tryoutSubmitted = !!parsedTo.submitted;
      }
    }
  } catch (err) {
    console.warn('Tidak dapat mengakses localStorage:', err);
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.completedIds));
  } catch (err) {
    console.warn('Gagal menyimpan progres ke localStorage:', err);
  }
}

function saveTryoutState() {
  try {
    localStorage.setItem(
      TRYOUT_STORAGE_KEY,
      JSON.stringify({
        scoreIRT: state.tryoutScoreIRT,
        answers: state.tryoutAnswers,
        submitted: state.tryoutSubmitted
      })
    );
  } catch (err) {
    console.warn('Gagal menyimpan tryout state:', err);
  }
}

/* ==================== TOAST NOTIFICATION ==================== */
function showToast(message) {
  const banner = document.getElementById('toast-banner');
  const text = document.getElementById('toast-message');
  if (!banner || !text) return;
  text.textContent = message;
  banner.classList.remove('hidden');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    banner.classList.add('hidden');
  }, 3200);
}
window.showToast = showToast;

/* ==================== NAVIGASI ANTARHALAMAN (4 VIEWS) ==================== */
function switchView(viewName, presetCategory = null) {
  const validViews = ['landing', 'login', 'dashboard', 'main'];
  if (!validViews.includes(viewName)) {
    viewName = 'landing';
  }
  state.currentView = viewName;

  if (presetCategory) {
    state.selectedCategory = presetCategory;
  }

  validViews.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) {
      if (v === viewName) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }
  });

  // Update active state di navbar
  const navMap = {
    landing: document.getElementById('nav-landing'),
    dashboard: document.getElementById('nav-dashboard'),
    main: document.getElementById('nav-main'),
    login: document.getElementById('nav-login-link')
  };

  Object.keys(navMap).forEach(k => {
    const btn = navMap[k];
    if (!btn) return;
    if (k === viewName) {
      btn.className = 'nav-pill-link active px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-[#3E6B48] text-white transition-all shadow-xs';
    } else {
      btn.className = 'nav-pill-link px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-stone-700 hover:text-[#2D5A3C] hover:bg-[#EEF3EB] transition-all';
    }
  });

  if (viewName === 'landing') {
    renderLandingShowcase();
  } else if (viewName === 'dashboard') {
    updateProgressUI();
    renderTryoutMini();
  } else if (viewName === 'main') {
    renderCategoryFilters();
    renderModuleGrid();
  }

  // Close settings drawer or streak popover if open when navigating
  const streakPopover = document.getElementById('streak-popover');
  if (streakPopover) streakPopover.classList.add('hidden');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.switchView = switchView;

/* ==================== HELPER GAMBAR SVG ECO-GREEN (SESUAI REFERENSI) ==================== */
function getEcoCardIllustration(type) {
  if (type === 'eco-cabin-1') {
    return `
      <svg class="w-full h-full object-cover" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D8EBD4"/>
            <stop offset="100%" stop-color="#F3F8EE"/>
          </linearGradient>
          <linearGradient id="lawn1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#76A05E"/>
            <stop offset="100%" stop-color="#3E6B48"/>
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#sky1)"/>
        <circle cx="315" cy="52" r="28" fill="#FEF3C7" opacity="0.85"/>
        <!-- Pepohonan latar -->
        <path d="M0 165 Q90 120 200 155 T400 148 L400 240 L0 240 Z" fill="#9CAF88" opacity="0.55"/>
        <!-- Pohon kiri & kanan -->
        <polygon points="48,65 18,150 78,150" fill="#2D5A3C"/>
        <polygon points="48,45 24,115 72,115" fill="#3E6B48"/>
        <polygon points="350,70 318,155 382,155" fill="#2D5A3C"/>
        <polygon points="350,48 325,120 375,120" fill="#4A7C59"/>
        <!-- Rumput hijau -->
        <path d="M0 158 Q200 142 400 160 L400 240 L0 240 Z" fill="url(#lawn1)"/>
        <!-- Rumah Kayu Eco Study Cabin -->
        <rect x="135" y="112" width="130" height="52" rx="3" fill="#6D4C3D"/>
        <polygon points="120,115 200,74 280,115" fill="#4A3228"/>
        <rect x="155" y="124" width="34" height="38" rx="2" fill="#FDE68A"/>
        <rect x="202" y="124" width="44" height="28" rx="2" fill="#FEF3C7"/>
        <line x1="172" y1="124" x2="172" y2="162" stroke="#6D4C3D" stroke-width="2"/>
        <line x1="224" y1="124" x2="224" y2="152" stroke="#6D4C3D" stroke-width="2"/>
        <!-- Jalan setapak -->
        <polygon points="182,164 218,164 245,240 155,240" fill="#D6D3C4" opacity="0.7"/>
      </svg>
    `;
  } else if (type === 'eco-cabin-2') {
    return `
      <svg class="w-full h-full object-cover" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#CBE3C6"/>
            <stop offset="100%" stop-color="#EFF6EC"/>
          </linearGradient>
          <linearGradient id="lawn2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#6B9955"/>
            <stop offset="100%" stop-color="#2F593B"/>
          </linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#sky2)"/>
        <path d="M0 155 Q130 115 260 145 T400 138 L400 240 L0 240 Z" fill="#8AA678" opacity="0.5"/>
        <!-- Pepohonan rindang -->
        <circle cx="52" cy="110" r="38" fill="#2D5A3C"/>
        <circle cx="78" cy="122" r="28" fill="#3E6B48"/>
        <circle cx="348" cy="108" r="36" fill="#2D5A3C"/>
        <circle cx="322" cy="122" r="26" fill="#4A7C59"/>
        <!-- Rumput -->
        <path d="M0 160 Q200 148 400 162 L400 240 L0 240 Z" fill="url(#lawn2)"/>
        <!-- Rumah Baca 2 Lantai -->
        <rect x="135" y="114" width="130" height="50" fill="#785A46"/>
        <rect x="148" y="84" width="104" height="34" fill="#8C6B53"/>
        <polygon points="134,86 200,58 266,86" fill="#433026"/>
        <polygon points="122,116 200,98 278,116" fill="#523A2E"/>
        <!-- Jendela hangat -->
        <rect x="165" y="92" width="26" height="16" rx="2" fill="#FEF08A"/>
        <rect x="209" y="92" width="26" height="16" rx="2" fill="#FEF08A"/>
        <rect x="152" y="126" width="32" height="36" rx="2" fill="#FDE68A"/>
        <rect x="216" y="126" width="32" height="36" rx="2" fill="#FDE68A"/>
        <rect x="191" y="130" width="18" height="34" rx="2" fill="#3E2723"/>
      </svg>
    `;
  }
  return `
    <svg class="w-full h-full object-cover" viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#D4E9CE"/>
          <stop offset="100%" stop-color="#F6FAF4"/>
        </linearGradient>
        <linearGradient id="lawn3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7BA663"/>
          <stop offset="100%" stop-color="#356040"/>
        </linearGradient>
      </defs>
      <rect width="400" height="240" fill="url(#sky3)"/>
      <circle cx="85" cy="52" r="24" fill="#FEF3C7" opacity="0.9"/>
      <!-- Pohon Pinus -->
      <polygon points="55,68 25,155 85,155" fill="#356040"/>
      <polygon points="342,60 310,155 374,155" fill="#2D5A3C"/>
      <polygon points="312,82 288,155 336,155" fill="#4A7C59"/>
      <!-- Rumput -->
      <path d="M0 158 Q200 144 400 158 L400 240 L0 240 Z" fill="url(#lawn3)"/>
      <!-- Kabin Kayu A-Frame Modern -->
      <rect x="128" y="112" width="144" height="50" fill="#7C5841"/>
      <polygon points="116,115 200,66 284,115" fill="#4E3528"/>
      <polygon points="172,115 200,82 228,115" fill="#926A50"/>
      <rect x="190" y="92" width="20" height="16" rx="2" fill="#FEF08A"/>
      <rect x="148" y="124" width="38" height="36" rx="2" fill="#FDE68A"/>
      <rect x="214" y="124" width="38" height="36" rx="2" fill="#FDE68A"/>
      <!-- Jalan setapak batu -->
      <polygon points="184,162 216,162 234,240 166,240" fill="#E2DFD7"/>
    </svg>
  `;
}

/* ==================== RENDER LANDING PAGE (HALAMAN PERTAMA) ==================== */
function renderLandingShowcase(pageIndex = state.showcasePage) {
  state.showcasePage = pageIndex;
  const grid = document.getElementById('landing-showcase-grid');
  if (!grid) return;

  const cardsToShow = LANDING_SHOWCASE_CARDS.filter(c => c.page === pageIndex);
  grid.innerHTML = '';

  cardsToShow.forEach(item => {
    const isCompleted = state.completedIds.includes(item.moduleId);
    const card = document.createElement('article');
    card.className = 'landing-eco-card bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-[#DCE5D7] transition-all duration-300 flex flex-col justify-between group';

    card.innerHTML = `
      <div>
        <div class="relative h-48 sm:h-52 w-full overflow-hidden bg-[#E5EFE0]">
          ${getEcoCardIllustration(item.svgType)}
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/90 backdrop-blur-xs text-[#2D5A3C] shadow-xs">
            ${item.badge}
          </span>
          ${
            isCompleted
              ? `<span class="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#3E6B42] text-white shadow-xs">
                   ✓ Selesai
                 </span>`
              : ''
          }
        </div>
        <div class="p-5 pb-3 space-y-1.5">
          <h3 class="font-sans text-base sm:text-lg font-extrabold text-stone-900 group-hover:text-[#2D5A3C] transition-colors">
            ${item.title}
          </h3>
          <p class="text-xs text-stone-500 leading-relaxed line-clamp-2">
            ${item.desc}
          </p>
        </div>
      </div>
      <div class="px-5 pb-5 pt-2 flex items-center justify-between">
        <button
          type="button"
          onclick="handleLandingCardAction('${item.moduleId}', '${item.btnAction || 'read'}')"
          class="px-6 py-2 rounded-full bg-[#3E6B42] hover:bg-[#2E5432] text-white text-xs font-bold shadow-xs transition-all inline-flex items-center justify-center cursor-pointer"
        >
          <span>${item.btnText}</span>
        </button>
        <span class="text-[11px] font-medium text-stone-400">${item.category}</span>
      </div>
    `;
    grid.appendChild(card);
  });

  // Update pagination dots
  for (let i = 0; i < 2; i++) {
    const dot = document.getElementById(`showcase-dot-${i}`);
    if (dot) {
      dot.className =
        i === pageIndex
          ? 'w-3 h-3 rounded-full bg-[#3E6B48] transition-all scale-110'
          : 'w-2.5 h-2.5 rounded-full bg-[#9CAF88]/50 hover:bg-[#9CAF88] transition-all';
    }
  }
}
window.renderLandingShowcase = renderLandingShowcase;

function handleLandingCardAction(moduleId, action) {
  if (action === 'tryout') {
    switchView('dashboard');
    setTimeout(() => {
      const tryoutSection = document.getElementById('dashboard-tryout-section');
      if (tryoutSection) tryoutSection.scrollIntoView({ behavior: 'smooth' });
    }, 150);
    return;
  }
  openReader(moduleId);
}
window.handleLandingCardAction = handleLandingCardAction;

/* ==================== PENCARIAN DARI OVERLAPPING PILL BAR LANDING PAGE ==================== */
function handleHeroPillAction() {
  const catSelect = document.getElementById('hero-pill-category');
  const queryInput = document.getElementById('hero-pill-query');

  const selectedCat = catSelect ? catSelect.value : 'Semua';
  const query = queryInput ? queryInput.value.trim() : '';

  state.selectedCategory = selectedCat || 'Semua';
  state.searchQuery = query.toLowerCase();

  switchView('main', state.selectedCategory);

  const mainSearchInput = document.getElementById('search-input');
  if (mainSearchInput) {
    mainSearchInput.value = query;
  }
  renderModuleGrid();
  showToast(`Menampilkan materi: ${state.selectedCategory}${query ? ` ("${query}")` : ''}`);
}
window.handleHeroPillAction = handleHeroPillAction;

/* ==================== PEMBARUAN STATISTIK & DASHBOARD AI MASUK PTN ==================== */
function updateProgressUI() {
  const total = MODULES.length;
  const done = state.completedIds.length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  // Header
  const headerProgText = document.getElementById('header-progress-text');
  const headerProgBar = document.getElementById('header-progress-bar');
  if (headerProgText) headerProgText.textContent = `${percent}% Selesai`;
  if (headerProgBar) headerProgBar.style.width = `${percent}%`;

  // Dashboard
  const dashProgLabel = document.getElementById('dash-progress-label');
  const dashProgBar = document.getElementById('dash-progress-bar');
  if (dashProgLabel) dashProgLabel.textContent = `${done} dari ${total} modul (${percent}%)`;
  if (dashProgBar) dashProgBar.style.width = `${percent}%`;

  // Halaman Utama (Katalog)
  const mainProgPct = document.getElementById('main-progress-percent');
  const mainProgBar = document.getElementById('main-progress-bar');
  const mainProgCnt = document.getElementById('main-progress-count');
  if (mainProgPct) mainProgPct.textContent = `${percent}%`;
  if (mainProgBar) mainProgBar.style.width = `${percent}%`;
  if (mainProgCnt) mainProgCnt.textContent = `${done} dari ${total} modul selesai`;

  // Statistik statis di Dashboard
  const totalQuestions = MODULES.reduce((acc, m) => acc + m.quiz.length, 0) + TRYOUT_QUESTIONS.length;
  const statMod = document.getElementById('stat-total-modules');
  const statCat = document.getElementById('stat-total-categories');
  const statQuiz = document.getElementById('stat-total-quizzes');
  if (statMod) statMod.textContent = total;
  if (statCat) statCat.textContent = CATEGORIES.length;
  if (statQuiz) statQuiz.textContent = totalQuestions;

  // Skor IRT & Peluang Lulus PTN (Alur aimasukptn.com)
  const baseIRT = state.tryoutScoreIRT || 642;
  const moduleBonus = done * 11;
  const estimatedIRT = Math.min(850, baseIRT + moduleBonus);
  const passingGrade = 715;
  const chancePercent = Math.min(98, Math.max(42, Math.round((estimatedIRT / passingGrade) * 78)));

  const irtScoreEl = document.getElementById('dash-irt-score');
  const passChanceEl = document.getElementById('dash-pass-chance');
  const passBarEl = document.getElementById('dash-pass-bar');
  if (irtScoreEl) irtScoreEl.textContent = estimatedIRT;
  if (passChanceEl) passChanceEl.textContent = `${chancePercent}% Peluang Lolos`;
  if (passBarEl) passBarEl.style.width = `${chancePercent}%`;

  const rankBadge = document.getElementById('national-rank-badge');
  if (rankBadge) {
    const rankNum = Math.max(45, Math.round(12500 * (1 - chancePercent / 105)));
    const topPct = Math.max(1, Math.round((rankNum / 12500) * 100));
    rankBadge.textContent = `🏆 Peringkat Nasional: Top ${topPct}% (#${rankNum.toLocaleString('id-ID')} / 12.500 Peserta)`;
  }

  renderDashboardCategories();
  renderAiRecommendations();
  renderSevenSubtestsGrid(estimatedIRT);
}
window.updateProgressUI = updateProgressUI;

/* ==================== PETA 7 SUBTES RESMI UTBK-SNBT (STANDAR AIMASUKPTN.COM) ==================== */
const OFFICIAL_SEVEN_SUBTESTS = [
  { code: 'PU', name: 'Penalaran Umum', group: 'TPS', qCount: 30, minutes: 30, category: 'Logika & Matematika', offset: 12 },
  { code: 'PPU', name: 'Pengetahuan & Pemahaman Umum', group: 'TPS', qCount: 20, minutes: 15, category: 'Literasi & Bahasa', offset: -6 },
  { code: 'PBM', name: 'Pemahaman Bacaan & Menulis', group: 'TPS', qCount: 20, minutes: 25, category: 'Literasi & Bahasa', offset: 18 },
  { code: 'PK', name: 'Pengetahuan Kuantitatif', group: 'TPS', qCount: 20, minutes: 20, category: 'Logika & Matematika', offset: -14 },
  { code: 'LBI', name: 'Literasi Bahasa Indonesia', group: 'Literasi', qCount: 30, minutes: 42.5, category: 'Sejarah & Sosial', offset: 22 },
  { code: 'LBE', name: 'Literasi Bahasa Inggris', group: 'Literasi', qCount: 20, minutes: 20, category: 'Literasi & Bahasa', offset: 5 },
  { code: 'PM', name: 'Penalaran Matematika', group: 'Literasi', qCount: 20, minutes: 42.5, category: 'Sains & Teknologi', offset: -8 }
];

function renderSevenSubtestsGrid(baseEstimatedIRT = 642) {
  const container = document.getElementById('seven-subtests-grid');
  if (!container) return;

  container.innerHTML = OFFICIAL_SEVEN_SUBTESTS.map(sub => {
    const subScore = Math.min(880, Math.max(480, baseEstimatedIRT + sub.offset));
    const pct = Math.min(100, Math.round((subScore / 850) * 100));
    const isStrong = subScore >= 660;
    return `
      <div
        onclick="switchView('main', '${sub.category}')"
        class="p-4 rounded-2xl bg-paper border border-borderWarm hover:border-[#3E6B48] transition-all cursor-pointer flex flex-col justify-between gap-2.5 group"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="px-2.5 py-0.5 rounded-md bg-[#EEF3EB] text-[#2D5A3C] text-[11px] font-extrabold">
            ${sub.code} • ${sub.group}
          </span>
          <span class="text-[11px] font-semibold text-muted">${sub.qCount} Soal • ${sub.minutes}m</span>
        </div>
        <div>
          <h4 class="text-xs sm:text-sm font-extrabold text-ink group-hover:text-[#2D5A3C] transition-colors">${sub.name}</h4>
          <div class="flex items-center justify-between text-xs mt-1.5">
            <span class="text-muted">Skor IRT: <strong class="text-ink">${subScore}</strong></span>
            <span class="text-[10px] font-bold ${isStrong ? 'text-emerald-700' : 'text-amber-700'}">
              ${isStrong ? '✓ Kuat' : '⚡ Perlu Latihan'}
            </span>
          </div>
        </div>
        <div class="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
          <div class="h-full ${isStrong ? 'bg-[#3E6B48]' : 'bg-amber-500'} rounded-full" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

/* ==================== RENDER KATEGORI & REKOMENDASI KAK AI DI DASHBOARD ==================== */
function renderDashboardCategories() {
  const container = document.getElementById('dashboard-category-grid');
  if (!container) return;
  container.innerHTML = '';

  CATEGORIES.forEach((cat, idx) => {
    const modulesInCat = MODULES.filter(m => m.category === cat.id);
    const completedInCat = modulesInCat.filter(m => state.completedIds.includes(m.id)).length;
    const catPercent = modulesInCat.length > 0 ? Math.round((completedInCat / modulesInCat.length) * 100) : 0;

    const card = document.createElement('button');
    card.type = 'button';
    card.onclick = () => switchView('main', cat.id);
    card.className = 'text-left bg-white border border-borderWarm rounded-2xl p-5 hover:border-[#3E6B48] hover:shadow-md transition-all flex flex-col justify-between gap-4 group cursor-pointer';

    card.innerHTML = `
      <div class="space-y-2.5">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-[#3E6B48] bg-[#EEF3EB] px-2.5 py-1 rounded-full">${cat.icon} 0${idx + 1} • ${cat.subtesCode}</span>
          <span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-paper border border-borderWarm text-muted">
            ${modulesInCat.length} Modul
          </span>
        </div>
        <h3 class="font-editorial text-base font-bold text-ink group-hover:text-[#2D5A3C] transition-colors">
          ${cat.id}
        </h3>
        <p class="text-xs sm:text-sm text-muted leading-relaxed">
          ${cat.shortDesc}
        </p>
      </div>
      <div class="space-y-2 pt-3 border-t border-borderWarm/80">
        <div class="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden">
          <div class="h-full bg-[#3E6B48] rounded-full transition-all" style="width: ${catPercent}%"></div>
        </div>
        <div class="flex items-center justify-between text-xs">
          <span class="text-muted">${completedInCat}/${modulesInCat.length} selesai (${catPercent}%)</span>
          <span class="font-semibold text-[#3E6B48] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
            Latihan
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </span>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderAiRecommendations() {
  const container = document.getElementById('ai-recommendations-list');
  if (!container) return;

  // Cari modul yang belum selesai untuk direkomendasikan Kak AI ("Materi Bolong")
  const uncompleted = MODULES.filter(m => !state.completedIds.includes(m.id));
  const recommended = uncompleted.length > 0 ? uncompleted.slice(0, 3) : MODULES.slice(0, 3);

  container.innerHTML = '';
  recommended.forEach((mod, i) => {
    const isDone = state.completedIds.includes(mod.id);
    const item = document.createElement('div');
    item.className = 'p-4 rounded-2xl bg-white border border-[#DCE5D7] hover:border-[#3E6B48] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3';
    item.innerHTML = `
      <div class="space-y-1">
        <div class="flex items-center gap-2">
          <span class="px-2 py-0.5 rounded-md bg-[#EEF3EB] text-[#2D5A3C] text-[11px] font-bold">
            Prioritas #${i + 1} • ${mod.subtes}
          </span>
          <span class="text-[11px] text-muted">${mod.readTime}</span>
        </div>
        <h4 class="font-editorial text-sm sm:text-base font-bold text-ink">${mod.title}</h4>
        <p class="text-xs text-muted line-clamp-1">${mod.aiTip}</p>
      </div>
      <button
        type="button"
        onclick="openReader('${mod.id}')"
        class="shrink-0 px-4 py-2 rounded-full ${
          isDone ? 'bg-stone-100 text-stone-700' : 'bg-[#3E6B48] text-white hover:bg-[#2D5A3C]'
        } text-xs font-semibold transition-colors cursor-pointer self-start sm:self-center"
      >
        ${isDone ? 'Ulangi Materi' : 'Pelajari Sekarang'}
      </button>
    `;
    container.appendChild(item);
  });
}

/* ==================== TRYOUT MINI SIMULASI UTBK-SNBT (ALUR AIMASUKPTN.COM) ==================== */
function renderTryoutMini() {
  const listEl = document.getElementById('tryout-questions-container');
  const statusBadge = document.getElementById('tryout-status-badge');
  if (!listEl) return;

  const answeredCount = Object.keys(state.tryoutAnswers).length;
  const totalQ = TRYOUT_QUESTIONS.length;

  if (statusBadge) {
    if (state.tryoutSubmitted) {
      statusBadge.className = 'px-3 py-1 rounded-full bg-[#3E6B48] text-white text-xs font-bold';
      statusBadge.textContent = `Skor IRT Tryout: ${state.tryoutScoreIRT} / 800`;
    } else {
      statusBadge.className = 'px-3 py-1 rounded-full bg-[#EEF3EB] text-[#2D5A3C] text-xs font-semibold';
      statusBadge.textContent = `${answeredCount}/${totalQ} Terjawab`;
    }
  }

  listEl.innerHTML = '';
  TRYOUT_QUESTIONS.forEach((q, qIdx) => {
    const selected = state.tryoutAnswers[qIdx];
    const card = document.createElement('div');
    card.className = 'p-5 rounded-2xl bg-white border border-borderWarm space-y-3.5';

    const optionsHtml = q.options
      .map((opt, oIdx) => {
        const isSelected = selected === oIdx;
        let cls = 'border-borderWarm bg-paper/60 text-ink hover:border-[#3E6B48]';

        if (state.tryoutSubmitted) {
          if (oIdx === q.correctIndex) {
            cls = 'border-[#3E6B48] bg-[#EEF3EB] text-[#1B4332] font-semibold';
          } else if (isSelected && oIdx !== q.correctIndex) {
            cls = 'border-terracotta bg-terracottaSoft text-terracotta font-semibold';
          } else {
            cls = 'border-borderWarm bg-stone-50 text-muted opacity-70';
          }
        } else if (isSelected) {
          cls = 'border-[#3E6B48] bg-[#EEF3EB] text-[#1B4332] font-semibold ring-1 ring-[#3E6B48]/40';
        }

        const letter = String.fromCharCode(65 + oIdx);
        return `
          <button
            type="button"
            onclick="selectTryoutOption(${qIdx}, ${oIdx})"
            class="w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-2.5 cursor-pointer ${cls}"
          >
            <span class="font-bold shrink-0">${letter}.</span>
            <span>${opt}</span>
          </button>
        `;
      })
      .join('');

    card.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <span class="text-[11px] font-bold uppercase tracking-wider text-[#3E6B48] bg-[#EEF3EB] px-2.5 py-0.5 rounded-md">
          Soal #${qIdx + 1} • ${q.subtes}
        </span>
        <span class="text-[11px] font-semibold text-muted">Bobot IRT: ${q.irtWeight}</span>
      </div>
      <p class="text-sm sm:text-base font-semibold text-ink leading-snug">${q.question}</p>
      <div class="grid grid-cols-1 gap-2">
        ${optionsHtml}
      </div>
      ${
        state.tryoutSubmitted
          ? `<div class="p-3.5 rounded-xl bg-[#EEF3EB]/80 border border-[#9CAF88]/40 text-xs space-y-1">
               <p class="font-bold text-[#1B4332]">Pembahasan Kak AI:</p>
               <p class="text-stone-700 leading-relaxed">${q.explanation}</p>
             </div>`
          : ''
      }
    `;
    listEl.appendChild(card);
  });
}

function selectTryoutOption(qIdx, oIdx) {
  if (state.tryoutSubmitted) {
    showToast('Klik "Ulangi Simulasi Tryout" untuk mengerjakan ulang.');
    return;
  }
  if (!state.tryoutInterval && state.tryoutTimerSec > 0) {
    startTryoutTimer();
  }
  state.tryoutAnswers[qIdx] = oIdx;
  renderTryoutMini();
}
window.selectTryoutOption = selectTryoutOption;

function formatTimerMMSS(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function updateTryoutTimerDisplay() {
  const disp = document.getElementById('tryout-timer-display');
  if (disp) {
    disp.textContent = formatTimerMMSS(state.tryoutTimerSec);
  }
}

function startTryoutTimer() {
  if (state.tryoutInterval || state.tryoutSubmitted) return;
  state.tryoutInterval = setInterval(() => {
    if (state.tryoutTimerSec > 0) {
      state.tryoutTimerSec -= 1;
      updateTryoutTimerDisplay();
    } else {
      clearInterval(state.tryoutInterval);
      state.tryoutInterval = null;
      submitTryoutMini();
    }
  }, 1000);
}

function toggleTryoutTimer() {
  if (state.tryoutSubmitted) {
    resetTryoutMini();
    return;
  }
  if (state.tryoutInterval) {
    clearInterval(state.tryoutInterval);
    state.tryoutInterval = null;
    showToast('⏱️ Timer Tryout dijeda.');
  } else {
    startTryoutTimer();
    showToast('⏱️ Timer Tryout dimulai! Semangat mengerjakan.');
  }
}
window.toggleTryoutTimer = toggleTryoutTimer;

function submitTryoutMini() {
  if (state.tryoutInterval) {
    clearInterval(state.tryoutInterval);
    state.tryoutInterval = null;
  }
  let rawScore = 300; // Base IRT UTBK
  let correctCount = 0;

  TRYOUT_QUESTIONS.forEach((q, idx) => {
    if (state.tryoutAnswers[idx] === q.correctIndex) {
      rawScore += Math.round(q.irtWeight * 0.72);
      correctCount++;
    } else if (state.tryoutAnswers[idx] !== undefined) {
      rawScore += 15;
    }
  });

  state.tryoutScoreIRT = Math.min(820, rawScore);
  state.tryoutSubmitted = true;
  saveTryoutState();
  renderTryoutMini();
  updateProgressUI();

  if (typeof window.incrementDailyStreak === 'function') {
    window.incrementDailyStreak('Menyelesaikan Simulasi Tryout Mini UTBK');
  }
  showToast(`Tryout Selesai! Skor IRT: ${state.tryoutScoreIRT} (${correctCount}/${TRYOUT_QUESTIONS.length} Benar)`);
}
window.submitTryoutMini = submitTryoutMini;

function resetTryoutMini() {
  if (state.tryoutInterval) {
    clearInterval(state.tryoutInterval);
    state.tryoutInterval = null;
  }
  state.tryoutTimerSec = 300;
  updateTryoutTimerDisplay();
  state.tryoutAnswers = {};
  state.tryoutSubmitted = false;
  saveTryoutState();
  renderTryoutMini();
  showToast('Simulasi Tryout diatur ulang. Selamat mengerjakan!');
}
window.resetTryoutMini = resetTryoutMini;

/* ==================== TANYA KAK AI (AI TUTOR 24/7 MODAL / DRAWER) ==================== */
function toggleKakAiModal(show, presetQuestion = '') {
  const modal = document.getElementById('kak-ai-modal');
  if (!modal) return;

  if (show === undefined) {
    show = modal.classList.contains('hidden');
  }

  if (show) {
    modal.classList.remove('hidden');
    renderKakAiMessages();
    if (presetQuestion) {
      sendKakAiMessage(presetQuestion);
    }
  } else {
    modal.classList.add('hidden');
  }
}
window.toggleKakAiModal = toggleKakAiModal;

function renderKakAiMessages() {
  const box = document.getElementById('kak-ai-chat-box');
  if (!box) return;

  box.innerHTML = state.aiChatHistory
    .map(msg => {
      if (msg.sender === 'ai') {
        return `
          <div class="flex items-start gap-2.5">
            <div class="w-7 h-7 rounded-full bg-[#3E6B48] text-white flex items-center justify-center text-xs font-bold shrink-0">
              AI
            </div>
            <div class="bg-[#EEF3EB] text-stone-800 rounded-2xl rounded-tl-xs px-4 py-2.5 text-xs sm:text-sm leading-relaxed max-w-[85%]">
              ${msg.text}
            </div>
          </div>
        `;
      }
      return `
        <div class="flex justify-end">
          <div class="bg-[#3E6B48] text-white rounded-2xl rounded-tr-xs px-4 py-2.5 text-xs sm:text-sm leading-relaxed max-w-[80%]">
            ${msg.text}
          </div>
        </div>
      `;
    })
    .join('');

  box.scrollTop = box.scrollHeight;
}

function sendKakAiMessage(customText = null) {
  const input = document.getElementById('kak-ai-input');
  const text = (customText !== null ? customText : input ? input.value : '').trim();
  if (!text) return;

  if (input && customText === null) input.value = '';
  state.aiChatHistory.push({ sender: 'user', text });

  // Respons cerdas Kak AI berdasarkan kata kunci
  const lower = text.toLowerCase();
  let reply = '';

  if (lower.includes('fotosintesis') || lower.includes('reaksi gelap') || lower.includes('kloroplas')) {
    reply = '🌿 **Konsep Fotosintesis UTBK**: Ingat 2 tahap! **Reaksi Terang** di *Membran Tilakoid* memecah H₂O jadi O₂ + ATP + NADPH. **Reaksi Gelap (Siklus Calvin)** di *Stroma* mengikat CO₂ menjadi Glukosa (C₆H₁₂O₆).';
  } else if (lower.includes('fakta') || lower.includes('opini')) {
    reply = '📰 **Trik Fakta vs Opini**: Cari kata kunci subjektif seperti *"sebaiknya", "sangat", "diprediksi", "menurut saya"* → itu **Opini**. Jika memuat data terukur, angka sensus, atau peristiwa historis yang telah terjadi → itu **Fakta**.';
  } else if (lower.includes('deduktif') || lower.includes('induktif') || lower.includes('silogisme')) {
    reply = '🧠 **Penalaran Deduktif vs Induktif**: **Deduktif** bergerak dari premis Umum ke Khusus (pasti sahih jika sesuai Modus Ponens/Tollens). **Induktif** berangkat dari pengamatan kasus-kasus khusus untuk menarik kesimpulan umum (probabilistik).';
  } else if (lower.includes('eyd') || lower.includes('paragraf') || lower.includes('di ')) {
    reply = '✍️ **Trik Cepat EYD V (Subtes PBM)**: Jika "di" bisa diganti awalan "me-" (seperti *dibaca → membaca*), tulis **serangkai**. Jika menunjukkan tempat/waktu (*di meja, di rumah*), tulis **terpisah**! Jangan lupa koma sebelum kata *tetapi, melainkan, sedangkan*.';
  } else if (lower.includes('peluang') || lower.includes('dadu') || lower.includes('koin')) {
    reply = '🎲 **Konsep Peluang (PM)**: Rumusnya `P(A) = n(A) / n(S)`. Ingat jebakan *Gambler\'s Fallacy*: lemparan koin/dadu bersifat **saling bebas (independen)**, jadi hasil lemparan sebelumnya tidak pernah mengubah peluang lemparan berikutnya!';
  } else {
    reply = `✨ Pertanyaan bagus tentang **"${text}"**! Untuk menaikkan skor IRT UTBK-SNBT kamu: (1) Pahami intisari konsep di Ruang Baca, (2) Kerjakan 2 soal Mini Kuis di bawah bacaan, dan (3) Latih manajemen waktu di Tryout Simulasi Dashboard.`;
  }

  state.aiChatHistory.push({ sender: 'ai', text: reply });
  renderKakAiMessages();
}
window.sendKakAiMessage = sendKakAiMessage;

/* ==================== RENDER HALAMAN UTAMA (KATALOG MATERI) ==================== */
function renderCategoryFilters() {
  const container = document.getElementById('category-filters');
  if (!container) return;
  const allCategories = ['Semua', ...CATEGORIES.map(c => c.id)];

  container.innerHTML = '';
  allCategories.forEach(cat => {
    const isActive = state.selectedCategory === cat;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.onclick = () => {
      state.selectedCategory = cat;
      renderCategoryFilters();
      renderModuleGrid();
    };

    btn.className = isActive
      ? 'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#3E6B48] text-white shadow-xs transition-all cursor-pointer'
      : 'px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-white border border-borderWarm text-muted hover:text-ink hover:border-[#9CAF88] transition-all cursor-pointer';

    btn.textContent = cat === 'Semua' ? 'Semua Materi (8)' : cat;
    container.appendChild(btn);
  });
}

function handleSearch(query) {
  state.searchQuery = query.trim().toLowerCase();
  renderModuleGrid();
}
window.handleSearch = handleSearch;

function clearFilters() {
  state.selectedCategory = 'Semua';
  state.searchQuery = '';
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  renderCategoryFilters();
  renderModuleGrid();
}
window.clearFilters = clearFilters;

function renderModuleGrid() {
  const grid = document.getElementById('module-grid');
  const emptyState = document.getElementById('empty-state');
  if (!grid || !emptyState) return;

  const filtered = MODULES.filter(mod => {
    const matchCategory = state.selectedCategory === 'Semua' || mod.category === state.selectedCategory;
    const matchSearch =
      !state.searchQuery ||
      mod.title.toLowerCase().includes(state.searchQuery) ||
      mod.subtitle.toLowerCase().includes(state.searchQuery) ||
      mod.category.toLowerCase().includes(state.searchQuery) ||
      (mod.subtes && mod.subtes.toLowerCase().includes(state.searchQuery));
    return matchCategory && matchSearch;
  });

  grid.innerHTML = '';

  if (filtered.length === 0) {
    grid.classList.add('hidden');
    emptyState.classList.remove('hidden');
    return;
  }

  grid.classList.remove('hidden');
  emptyState.classList.add('hidden');

  filtered.forEach(mod => {
    const isDone = state.completedIds.includes(mod.id);

    const card = document.createElement('article');
    card.className = `bg-white border ${
      isDone ? 'border-[#3E6B48]/50' : 'border-borderWarm'
    } rounded-2xl p-6 flex flex-col justify-between gap-5 hover:border-[#3E6B48] hover:shadow-md transition-all cursor-pointer group`;
    card.onclick = () => openReader(mod.id);

    card.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center justify-between gap-2">
          <span class="px-2.5 py-1 rounded-full bg-[#EEF3EB] text-[#2D5A3C] text-[11px] font-semibold">
            ${mod.category}
          </span>
          ${
            isDone
              ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#3E6B48]/15 text-[#2D5A3C] text-[11px] font-bold">
                   <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                     <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                   </svg>
                   Selesai
                 </span>`
              : `<span class="text-xs font-medium text-muted">${mod.subtes || mod.level}</span>`
          }
        </div>

        <h3 class="font-editorial text-lg font-bold text-ink leading-snug group-hover:text-[#2D5A3C] transition-colors">
          ${mod.title}
        </h3>

        <p class="text-sm text-muted leading-relaxed line-clamp-3">
          ${mod.subtitle}
        </p>
      </div>

      <div class="pt-4 border-t border-borderWarm flex items-center justify-between text-xs">
        <div class="flex items-center gap-2.5 text-muted">
          <span>${mod.readTime}</span>
          <span>&bull;</span>
          <span>${mod.quiz.length} Soal Kuis</span>
        </div>
        <span class="font-semibold text-[#3E6B48] inline-flex items-center gap-1">
          Baca Materi
          <svg class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </span>
      </div>
    `;

    grid.appendChild(card);
  });
}

/* ==================== RUANG BACA & MINI KUIS + TANYA KAK AI ==================== */
function openReader(moduleId) {
  const mod = MODULES.find(m => m.id === moduleId);
  if (!mod) return;

  state.activeModuleId = moduleId;

  document.getElementById('reader-category').textContent = `${mod.category} • ${mod.subtes || 'UTBK'}`;
  document.getElementById('reader-meta').textContent = `${mod.readTime} • Tingkat ${mod.level}`;
  document.getElementById('reader-title').textContent = mod.title;
  document.getElementById('reader-subtitle').textContent = mod.subtitle;

  // Render isi bacaan + kotak tips Kak AI
  const bodyEl = document.getElementById('reader-body');
  bodyEl.innerHTML =
    mod.sections
      .map(
        sec => `
        <div class="space-y-3">
          <h3 class="font-editorial text-lg sm:text-xl font-bold text-ink pt-2">${sec.heading}</h3>
          ${sec.paragraphs.map(p => `<p>${p}</p>`).join('')}
        </div>
      `
      )
      .join('') +
    (mod.aiTip
      ? `
        <div class="mt-6 p-4 rounded-2xl bg-[#EEF3EB] border border-[#9CAF88]/50 flex items-start justify-between gap-3">
          <div class="space-y-1">
            <p class="text-xs font-bold uppercase tracking-wider text-[#2D5A3C]">💡 Trik Cepat Kak AI (UTBK-SNBT)</p>
            <p class="text-xs sm:text-sm text-stone-800 leading-relaxed">${mod.aiTip}</p>
          </div>
          <button
            type="button"
            onclick="toggleKakAiModal(true, 'Jelaskan lebih detail tentang ${mod.title}')"
            class="shrink-0 px-3.5 py-2 rounded-full bg-[#3E6B48] text-white text-xs font-semibold hover:bg-[#2D5A3C] transition-colors cursor-pointer"
          >
            Tanya Kak AI
          </button>
        </div>
      `
      : '');

  // Render intisari bacaan
  const takeawaysEl = document.getElementById('reader-takeaways');
  takeawaysEl.innerHTML = `
    <p class="text-xs font-semibold uppercase tracking-widest text-[#2D5A3C] mb-3">Intisari Bacaan</p>
    <ul class="space-y-2.5 text-sm text-ink/90">
      ${mod.takeaways
        .map(
          item => `
        <li class="flex items-start gap-2.5">
          <span class="w-1.5 h-1.5 rounded-full bg-[#3E6B48] mt-2 shrink-0"></span>
          <span class="leading-relaxed">${item}</span>
        </li>
      `
        )
        .join('')}
    </ul>
  `;

  updateReaderCompleteButtons();
  renderModuleQuiz(mod);

  const modal = document.getElementById('reader-modal');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('reader-scroll-container').scrollTop = 0;
}
window.openReader = openReader;

function closeReader() {
  const modal = document.getElementById('reader-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
  state.activeModuleId = null;
}
window.closeReader = closeReader;

function updateReaderCompleteButtons() {
  if (!state.activeModuleId) return;
  const isDone = state.completedIds.includes(state.activeModuleId);

  const topBtn = document.getElementById('reader-complete-btn');
  const bottomBtn = document.getElementById('reader-bottom-complete-btn');

  if (isDone) {
    topBtn.className = 'px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#EEF3EB] text-[#2D5A3C] hover:bg-[#DCE5D7] transition-colors flex items-center gap-1.5 cursor-pointer';
    topBtn.innerHTML = `
      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
      <span>Selesai Dibaca</span>
    `;

    bottomBtn.className = 'w-full sm:w-auto px-5 py-2.5 rounded-full text-sm font-semibold border border-[#3E6B48]/30 bg-[#EEF3EB] text-[#2D5A3C] hover:bg-[#DCE5D7] transition-colors cursor-pointer';
    bottomBtn.textContent = 'Batalkan Status Selesai';
  } else {
    topBtn.className = 'px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#3E6B48] text-white hover:bg-[#2D5A3C] transition-colors flex items-center gap-1.5 cursor-pointer';
    topBtn.innerHTML = `<span>Tandai Selesai</span>`;

    bottomBtn.className = 'w-full sm:w-auto px-5 py-2.5 rounded-full text-sm font-semibold bg-[#3E6B48] text-white hover:bg-[#2D5A3C] transition-colors cursor-pointer';
    bottomBtn.textContent = 'Tandai Selesai Dibaca';
  }
}

function toggleCurrentModuleComplete() {
  const id = state.activeModuleId;
  if (!id) return;

  const idx = state.completedIds.indexOf(id);
  if (idx === -1) {
    state.completedIds.push(id);
    showToast('Materi ditandai selesai dibaca! 🔥 Progres & Streak diperbarui.');
    if (typeof window.incrementDailyStreak === 'function') {
      window.incrementDailyStreak('Menyelesaikan Modul Bacaan');
    }
  } else {
    state.completedIds.splice(idx, 1);
    showToast('Status selesai dibatalkan.');
  }

  saveProgress();
  updateProgressUI();
  updateReaderCompleteButtons();
  renderModuleGrid();
  renderLandingShowcase();
}
window.toggleCurrentModuleComplete = toggleCurrentModuleComplete;

function renderModuleQuiz(mod) {
  const listEl = document.getElementById('reader-quiz-list');
  const badgeEl = document.getElementById('quiz-score-badge');
  const userAnswers = state.quizAnswers[mod.id] || {};

  const answeredCount = Object.keys(userAnswers).length;
  const correctCount = mod.quiz.reduce((acc, q, i) => {
    return acc + (userAnswers[i] === q.correctIndex ? 1 : 0);
  }, 0);

  if (answeredCount === 0) {
    badgeEl.className = 'text-xs font-semibold px-3 py-1 rounded-full bg-stone-100 text-muted self-start sm:self-auto';
    badgeEl.textContent = 'Belum dijawab';
  } else {
    badgeEl.className =
      correctCount === mod.quiz.length
        ? 'text-xs font-semibold px-3 py-1 rounded-full bg-[#EEF3EB] text-[#2D5A3C] self-start sm:self-auto'
        : 'text-xs font-semibold px-3 py-1 rounded-full bg-terracottaSoft text-terracotta self-start sm:self-auto';
    badgeEl.textContent = `Skor: ${correctCount} dari ${mod.quiz.length} benar`;
  }

  listEl.innerHTML = '';

  mod.quiz.forEach((q, qIdx) => {
    const selectedOpt = userAnswers[qIdx];
    const hasAnswered = selectedOpt !== undefined;
    const isCorrect = selectedOpt === q.correctIndex;

    const qCard = document.createElement('div');
    qCard.className = 'bg-white border border-borderWarm rounded-2xl p-5 space-y-4';

    const optionsHtml = q.options
      .map((opt, oIdx) => {
        let btnStyle = 'border-borderWarm bg-paper/50 text-ink hover:border-[#3E6B48] hover:bg-white';

        if (hasAnswered) {
          if (oIdx === q.correctIndex) {
            btnStyle = 'border-[#3E6B48] bg-[#EEF3EB] text-[#1B4332] font-semibold';
          } else if (oIdx === selectedOpt && oIdx !== q.correctIndex) {
            btnStyle = 'border-terracotta bg-terracottaSoft text-terracotta font-semibold';
          } else {
            btnStyle = 'border-borderWarm bg-stone-50 text-muted opacity-75';
          }
        }

        const letter = String.fromCharCode(65 + oIdx);
        return `
          <button
            type="button"
            onclick="selectQuizOption('${mod.id}', ${qIdx}, ${oIdx})"
            class="w-full text-left px-4 py-3 rounded-xl border text-sm transition-all flex items-start gap-3 cursor-pointer ${btnStyle}"
          >
            <span class="font-semibold shrink-0">${letter}.</span>
            <span>${opt}</span>
          </button>
        `;
      })
      .join('');

    qCard.innerHTML = `
      <p class="font-semibold text-sm sm:text-base text-ink leading-snug">
        <span class="text-[#3E6B48] font-bold mr-1.5">${qIdx + 1}.</span>${q.question}
      </p>
      <div class="space-y-2.5">
        ${optionsHtml}
      </div>
      ${
        hasAnswered
          ? `<div class="p-4 rounded-xl text-xs sm:text-sm leading-relaxed space-y-2 ${
              isCorrect ? 'bg-[#EEF3EB] text-[#1B4332]' : 'bg-terracottaSoft text-terracotta'
            }">
               <div class="flex items-center justify-between">
                 <p class="font-bold">${isCorrect ? '✓ Jawaban tepat!' : '✕ Belum tepat.'}</p>
                 <button
                   type="button"
                   onclick="toggleKakAiModal(true, 'Bahas soal: ${q.question.replace(/'/g, '')}')"
                   class="text-xs font-bold underline underline-offset-2 text-[#2D5A3C] cursor-pointer"
                 >
                   Tanya Kak AI →
                 </button>
               </div>
               <p class="text-ink/90">${q.explanation}</p>
               ${
                 q.aiStepByStep
                   ? `<p class="text-xs text-stone-600 pt-1 border-t border-black/10"><strong>Langkah Penalaran:</strong> ${q.aiStepByStep}</p>`
                   : ''
               }
             </div>`
          : ''
      }
    `;

    listEl.appendChild(qCard);
  });
}

function selectQuizOption(moduleId, questionIndex, optionIndex) {
  if (!state.quizAnswers[moduleId]) {
    state.quizAnswers[moduleId] = {};
  }
  state.quizAnswers[moduleId][questionIndex] = optionIndex;

  const mod = MODULES.find(m => m.id === moduleId);
  if (mod) {
    renderModuleQuiz(mod);
    const answered = Object.keys(state.quizAnswers[moduleId]).length;
    if (answered === mod.quiz.length && typeof window.incrementDailyStreak === 'function') {
      window.incrementDailyStreak('Menyelesaikan Mini Kuis Modul');
    }
  }
}
window.selectQuizOption = selectQuizOption;

/* ==================== ATUR ULANG PROGRES ==================== */
function toggleResetConfirm(show) {
  const box = document.getElementById('reset-confirm-box');
  if (!box) return;
  if (show) {
    box.classList.remove('hidden');
  } else {
    box.classList.add('hidden');
  }
}
window.toggleResetConfirm = toggleResetConfirm;

function resetAllProgress() {
  state.completedIds = [];
  state.quizAnswers = {};
  saveProgress();
  updateProgressUI();
  renderModuleGrid();
  renderLandingShowcase();
  toggleResetConfirm(false);
  showToast('Seluruh progres belajar telah diatur ulang.');
}
window.resetAllProgress = resetAllProgress;

/* ==================== INISIALISASI GLOBAL ==================== */
window.addEventListener('DOMContentLoaded', () => {
  loadProgress();
  updateProgressUI();
  renderLandingShowcase(0);
  renderTryoutMini();
  // Tampilkan Halaman Pertama (Landing Page Eco-Green) saat dibuka
  switchView('landing');

  const readerModal = document.getElementById('reader-modal');
  if (readerModal) {
    readerModal.addEventListener('click', e => {
      if (e.target.id === 'reader-modal') {
        closeReader();
      }
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && state.activeModuleId) {
      closeReader();
    }
  });
});
