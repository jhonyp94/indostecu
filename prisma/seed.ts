import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.article.deleteMany();
  await prisma.category.deleteMany();

  // ── Categories ──────────────────────────────
  const categories = await Promise.all([
    prisma.category.create({ data: { name: "Nasional", slug: "nasional" } }),
    prisma.category.create({ data: { name: "Ekonomi", slug: "ekonomi" } }),
    prisma.category.create({ data: { name: "Olahraga", slug: "olahraga" } }),
    prisma.category.create({ data: { name: "Teknologi", slug: "teknologi" } }),
    prisma.category.create({ data: { name: "Hiburan", slug: "hiburan" } }),
    prisma.category.create({ data: { name: "Internasional", slug: "internasional" } }),
  ]);

  const [nasional, ekonomi, olahraga, teknologi, hiburan, internasional] = categories;

  console.log(`✅ Created ${categories.length} categories`);

  // ── Articles ─────────────────────────────────
  const articles = [
    // NASIONAL
    {
      title: "Presiden Resmikan Jalan Tol Trans Sumatera Ruas Terbaru, Percepat Konektivitas Antar Provinsi",
      slug: "presiden-resmikan-jalan-tol-trans-sumatera-ruas-terbaru",
      content: `<p><span style="color: #e60000"><strong>JAKARTA, INDOSTECU</strong></span> — Presiden Republik Indonesia secara resmi meresmikan ruas terbaru Jalan Tol Trans Sumatera yang menghubungkan dua provinsi strategis di pulau tersebut. Peresmian dilakukan dalam sebuah upacara megah yang dihadiri oleh para menteri, gubernur, dan pejabat daerah terkait.</p>

<p>Pembangunan ruas tol sepanjang 127 kilometer ini merupakan bagian dari program besar pemerintah untuk menyatukan Pulau Sumatera melalui infrastruktur darat kelas dunia. Proyek ini dikerjakan selama tiga tahun oleh konsorsium perusahaan BUMN dan swasta nasional.</p>

<h2>Dampak Positif bagi Perekonomian Daerah</h2>

<p>Dengan beroperasinya ruas tol ini, waktu tempuh antar kota yang sebelumnya memakan 8 jam kini dapat dipangkas menjadi hanya 3 jam. Hal ini diharapkan mendorong pertumbuhan ekonomi daerah secara signifikan, terutama di sektor logistik dan pariwisata.</p>

<p>"Infrastruktur adalah fondasi kemajuan. Dengan tol ini, kita membuka pintu peluang bagi jutaan warga Sumatera," ujar Presiden dalam sambutannya.</p>

<h2>Tarif dan Jadwal Operasional</h2>

<p>Tarif yang ditetapkan untuk kendaraan golongan I adalah Rp 1.500 per kilometer. Jalan tol ini beroperasi penuh 24 jam sehari, 7 hari seminggu, dilengkapi dengan fasilitas rest area modern setiap 20 kilometer.</p>`,
      author: "Ahmad Fauzi",
      categoryId: nasional.id,
      isFeatured: true,
      imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1280&q=80",
      metaTitle: "Presiden Resmikan Jalan Tol Trans Sumatera Terbaru",
      metaDescription: "Presiden RI meresmikan ruas terbaru Jalan Tol Trans Sumatera yang akan mempersingkat waktu tempuh antar provinsi.",
      metaKeywords: "jalan tol, trans sumatera, infrastruktur, presiden",
    },
    {
      title: "DPR Sahkan RUU Kelautan, Perkuat Kedaulatan Maritim Indonesia di Perairan Internasional",
      slug: "dpr-sahkan-ruu-kelautan-perkuat-kedaulatan-maritim",
      content: `<p><span style="color: #e60000"><strong>JAKARTA, INDOSTECU</strong></span> — Dewan Perwakilan Rakyat (DPR) RI resmi mengesahkan Rancangan Undang-Undang (RUU) Kelautan menjadi Undang-Undang dalam sidang paripurna yang berlangsung di Gedung DPR, Jakarta.</p>

<p>UU Kelautan yang baru ini mencakup sejumlah pasal penting terkait pengelolaan sumber daya laut, penegakan hukum di perairan Indonesia, serta kerja sama internasional dalam bidang kelautan.</p>

<h2>Poin Utama UU Kelautan Baru</h2>

<p>Beberapa poin krusial dalam undang-undang ini antara lain pengaturan zona ekonomi eksklusif, perlindungan terumbu karang dan ekosistem laut, serta mekanisme penanganan konflik di perairan perbatasan.</p>

<p>Ketua DPR menyatakan bahwa undang-undang ini merupakan jawaban atas tantangan kesejahteraan nelayan dan kedaulatan bangsa di era modern.</p>`,
      author: "Siti Rahayu",
      categoryId: nasional.id,
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1280&q=80",
      metaTitle: "DPR Sahkan RUU Kelautan untuk Perkuat Kedaulatan Maritim",
      metaDescription: "DPR RI mengesahkan RUU Kelautan yang mencakup pengelolaan sumber daya laut dan penegakan hukum di perairan Indonesia.",
      metaKeywords: "DPR, RUU kelautan, maritim, indonesia",
    },
    {
      title: "Gempa Bumi 6,2 SR Guncang Sulawesi Tengah, BNPB Kerahkan Tim Tanggap Darurat",
      slug: "gempa-bumi-62-sr-guncang-sulawesi-tengah",
      content: `<p><span style="color: #e60000"><strong>PALU, INDOSTECU</strong></span> — Gempa bumi berkekuatan 6,2 magnitudo mengguncang wilayah Sulawesi Tengah pada Selasa pagi, memaksa ribuan warga mengungsi ke tempat yang lebih aman.</p>

<p>Badan Nasional Penanggulangan Bencana (BNPB) langsung mengerahkan tim tanggap darurat ke lokasi terdampak untuk melakukan evakuasi dan asesmen awal kerusakan yang terjadi.</p>

<h2>Kondisi Terkini</h2>

<p>Berdasarkan laporan sementara, sejumlah bangunan mengalami kerusakan, terutama di wilayah pesisir. Tidak ada laporan korban jiwa hingga berita ini diturunkan. Masyarakat diminta untuk menjauhi wilayah pantai dan waspada terhadap kemungkinan gempa susulan.</p>`,
      author: "Budi Santoso",
      categoryId: nasional.id,
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1477554193778-9562c28588c0?w=1280&q=80",
      metaTitle: "Gempa 6,2 SR Guncang Sulawesi Tengah",
      metaDescription: "Gempa bumi 6,2 SR mengguncang Sulawesi Tengah. BNPB kerahkan tim darurat untuk evakuasi dan asesmen kerusakan.",
      metaKeywords: "gempa, sulawesi tengah, BNPB, bencana alam",
    },

    // EKONOMI
    {
      title: "Rupiah Menguat ke Level Rp15.800 per Dolar AS, Terbaik dalam Tiga Bulan Terakhir",
      slug: "rupiah-menguat-ke-level-rp15800-per-dolar-as",
      content: `<p><span style="color: #e60000"><strong>JAKARTA, INDOSTECU</strong></span> — Nilai tukar rupiah terhadap dolar Amerika Serikat menguat ke posisi Rp15.800, menjadi level terkuat dalam tiga bulan terakhir. Penguatan ini didorong oleh surplus neraca perdagangan dan meningkatnya kepercayaan investor asing.</p>

<p>Bank Indonesia menyatakan bahwa fundamental ekonomi yang solid menjadi faktor utama penguatan rupiah. Cadangan devisa yang berada di level aman juga memberikan kepercayaan diri di pasar valuta asing.</p>

<h2>Faktor Pendorong Penguatan Rupiah</h2>

<p>Analis memperkirakan penguatan ini akan berlanjut jika surplus perdagangan terjaga dan inflasi tetap terkendali di bawah 3 persen. Ekspor komoditas seperti batu bara, CPO, dan nikel yang masih kuat menjadi tulang punggung neraca perdagangan Indonesia.</p>`,
      author: "Dewi Kartika",
      categoryId: ekonomi.id,
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1280&q=80",
      metaTitle: "Rupiah Menguat ke Rp15.800 per Dolar AS",
      metaDescription: "Nilai tukar rupiah menguat ke level Rp15.800 per dolar AS, terkuat dalam tiga bulan terakhir didorong surplus neraca perdagangan.",
      metaKeywords: "rupiah, dolar, nilai tukar, ekonomi, bank indonesia",
    },
    {
      title: "Harga Minyak Goreng Curah Turun Drastis, Pedagang Pasar Tradisional Bernafas Lega",
      slug: "harga-minyak-goreng-curah-turun-drastis",
      content: `<p><span style="color: #e60000"><strong>JAKARTA, INDOSTECU</strong></span> — Harga minyak goreng curah di pasar tradisional turun drastis ke kisaran Rp13.000 per liter setelah pemerintah memperkuat operasi pasar dan memastikan kelancaran distribusi dari produsen ke konsumen.</p>

<p>Kementerian Perdagangan memastikan pasokan minyak goreng di seluruh Indonesia mencukupi kebutuhan masyarakat hingga akhir bulan. Operasi pasar murah juga digelar di 500 titik di seluruh Indonesia.</p>

<h2>Respons Pedagang</h2>

<p>"Alhamdulillah, sekarang harganya sudah wajar. Pembeli kembali ramai beli minyak goreng," ujar Pak Hasan, seorang pedagang di Pasar Senen, Jakarta.</p>`,
      author: "Rina Anggraini",
      categoryId: ekonomi.id,
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1280&q=80",
      metaTitle: "Harga Minyak Goreng Curah Turun, Pedagang Lega",
      metaDescription: "Harga minyak goreng curah di pasar tradisional turun ke Rp13.000 per liter setelah pemerintah perkuat operasi pasar.",
      metaKeywords: "minyak goreng, harga pangan, pasar, ekonomi",
    },

    // OLAHRAGA
    {
      title: "Timnas Indonesia Raih Hasil Gemilang, Kalahkan Vietnam 3-1 di Kualifikasi Piala Dunia 2026",
      slug: "timnas-indonesia-kalahkan-vietnam-3-1-kualifikasi-piala-dunia-2026",
      content: `<p><span style="color: #e60000"><strong>JAKARTA, INDOSTECU</strong></span> — Timnas Indonesia meraih kemenangan gemilang dengan mengalahkan Vietnam 3-1 dalam laga Kualifikasi Piala Dunia 2026 zona Asia yang digelar di Stadion Gelora Bung Karno, Jakarta.</p>

<p>Tiga gol kemenangan Indonesia dicetak oleh Egy Maulana Vikri pada menit ke-12, Rafael Struick di menit 34, dan gol indah Witan Sulaeman pada menit ke-71. Vietnam sempat memperkecil ketertinggalan lewat gol Nguyen Tien Linh di menit ke-55.</p>

<h2>Komentar Pelatih</h2>

<p>"Para pemain bertanding dengan hati hari ini. Kemenangan ini untuk seluruh rakyat Indonesia," ujar pelatih timnas usai pertandingan.</p>

<h2>Klasemen Terkini</h2>

<p>Dengan kemenangan ini, Indonesia naik ke posisi dua klasemen Grup C dengan 10 poin dari 5 pertandingan, berselisih 2 poin dari Australia yang memimpin klasemen.</p>`,
      author: "Wahyu Pratama",
      categoryId: olahraga.id,
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1280&q=80",
      metaTitle: "Timnas Indonesia Kalahkan Vietnam 3-1 di Kualifikasi Piala Dunia",
      metaDescription: "Indonesia menang 3-1 atas Vietnam di Kualifikasi Piala Dunia 2026, naik ke posisi dua klasemen Grup C.",
      metaKeywords: "timnas indonesia, piala dunia, vietnam, sepak bola, kualifikasi",
    },
    {
      title: "Kevin/Marcus Juara Lagi! Pasangan Ganda Putra Indonesia Raih Gelar All England 2026",
      slug: "kevin-marcus-juara-all-england-2026",
      content: `<p><span style="color: #e60000"><strong>BIRMINGHAM, INDOSTECU</strong></span> — Pasangan ganda putra andalan Indonesia, Kevin Sanjaya Sukamuljo dan Marcus Fernaldi Gideon, berhasil merebut gelar juara All England 2026 untuk yang ketiga kalinya secara beruntun.</p>

<p>Dalam final yang berlangsung di Utilita Arena Birmingham, Inggris, Kevin/Marcus mengalahkan pasangan tuan rumah asal Inggris dengan rubber game 21-18, 19-21, 21-15 dalam pertandingan yang berlangsung sengit selama 68 menit.</p>

<h2>Aksi Spektakuler</h2>

<p>Kemenangan ini semakin menguatkan posisi Kevin/Marcus sebagai salah satu pasangan ganda putra terbaik sepanjang masa. Keduanya kini mengoleksi total 23 gelar turnamen BWF World Tour sejak berduet pada 2015.</p>`,
      author: "Andi Prasetyo",
      categoryId: olahraga.id,
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1280&q=80",
      metaTitle: "Kevin/Marcus Juara All England 2026 untuk Ketiga Kalinya",
      metaDescription: "Kevin/Marcus meraih gelar All England 2026 ketiga beruntun setelah mengalahkan pasangan Inggris di final.",
      metaKeywords: "kevin marcus, all england, badminton, bulu tangkis, indonesia",
    },

    // TEKNOLOGI
    {
      title: "Apple Umumkan iPhone 17 dengan Fitur AI Canggih, Siap Meluncur September 2026",
      slug: "apple-umumkan-iphone-17-dengan-fitur-ai-canggih",
      content: `<p><span style="color: #e60000"><strong>CUPERTINO, INDOSTECU</strong></span> — Apple resmi mengumumkan iPhone 17 dalam acara tahunan Apple Event yang berlangsung di Steve Jobs Theater, Cupertino, California. iPhone 17 hadir dengan sejumlah fitur kecerdasan buatan (AI) yang diklaim sebagai yang paling canggih di industri smartphone saat ini.</p>

<p>Chip A19 Bionic yang mentenagai iPhone 17 diklaim 40% lebih cepat dari pendahulunya, dengan kemampuan pemrosesan AI on-device yang jauh lebih superior.</p>

<h2>Harga dan Ketersediaan</h2>

<p>iPhone 17 akan tersedia dalam empat varian dengan harga mulai dari USD 799. Pre-order dibuka mulai 12 September dengan pengiriman perdana pada 19 September 2026.</p>

<h2>Respons Pasar</h2>

<p>Saham Apple langsung melonjak 4,2% pasca pengumuman ini di bursa NASDAQ, mencerminkan antusiasme investor terhadap lini produk terbaru yang fokus pada integrasi AI.</p>`,
      author: "Reza Firmansyah",
      categoryId: teknologi.id,
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=1280&q=80",
      metaTitle: "iPhone 17 Diumumkan Apple dengan Fitur AI Terdepan",
      metaDescription: "Apple mengumumkan iPhone 17 dengan chip A19 Bionic dan fitur AI canggih. Harga mulai USD 799, tersedia September 2026.",
      metaKeywords: "iphone 17, apple, smartphone, ai, teknologi",
    },
    {
      title: "Indonesia Resmi Luncurkan Satelit Nusantara-4, Perkuat Konektivitas Digital Nasional",
      slug: "indonesia-luncurkan-satelit-nusantara-4",
      content: `<p><span style="color: #e60000"><strong>JAKARTA, INDOSTECU</strong></span> — Indonesia resmi meluncurkan satelit Nusantara-4 menggunakan roket SpaceX Falcon 9 dari Cape Canaveral, Florida. Peluncuran sukses ini menandai tonggak baru dalam upaya Indonesia memperkuat infrastruktur digital nasional.</p>

<p>Satelit berkapasitas 80 Gbps ini akan mengcover seluruh wilayah Indonesia, termasuk daerah 3T (Terdepan, Terluar, dan Tertinggal) yang selama ini kesulitan mendapatkan akses internet berkualitas.</p>

<h2>Manfaat bagi Masyarakat</h2>

<p>Dengan beroperasinya Nusantara-4, diperkirakan 20.000 desa yang belum terjangkau internet akan mendapatkan akses konektivitas broadband. Ini sejalan dengan target pemerintah untuk mencapai 100% desa berinternetnya pada 2027.</p>`,
      author: "Fajar Nugroho",
      categoryId: teknologi.id,
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1516849677043-ef67c9557e16?w=1280&q=80",
      metaTitle: "Satelit Nusantara-4 Diluncurkan, Percepat Digital Indonesia",
      metaDescription: "Indonesia luncurkan satelit Nusantara-4 berkapasitas 80 Gbps yang akan memperkuat konektivitas digital di seluruh wilayah.",
      metaKeywords: "satelit, nusantara, digital, internet, teknologi, spacex",
    },

    // HIBURAN
    {
      title: "Film 'Laskar Pelangi 2' Pecah Rekor, Raih 5 Juta Penonton dalam Sepekan Pertama",
      slug: "film-laskar-pelangi-2-pecah-rekor-5-juta-penonton",
      content: `<p><span style="color: #e60000"><strong>JAKARTA, INDOSTECU</strong></span> — Film "Laskar Pelangi 2" berhasil memecahkan rekor penonton bioskop Indonesia dengan meraih 5 juta penonton hanya dalam sepekan penayangan perdana.</p>

<p>Sekuel dari film legendaris tahun 2008 ini mengisahkan petualangan Ikal dan kawan-kawan dewasa setelah meninggalkan Belitung untuk mengejar mimpi mereka. Disutradarai oleh Mira Lesmana, film ini menampilkan kembali sebagian besar pemeran orisinal.</p>

<h2>Cerita di Balik Layar</h2>

<p>"Kami ingin memberikan jawaban atas pertanyaan jutaan penonton yang sudah 18 tahun menantikan kelanjutan cerita ini," ujar produser film.</p>`,
      author: "Nadia Putri",
      categoryId: hiburan.id,
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1280&q=80",
      metaTitle: "Laskar Pelangi 2 Raih 5 Juta Penonton dalam Sepekan",
      metaDescription: "Film Laskar Pelangi 2 memecahkan rekor bioskop Indonesia dengan 5 juta penonton hanya dalam sepekan pertama tayang.",
      metaKeywords: "laskar pelangi 2, film indonesia, bioskop, rekor penonton",
    },

    // INTERNASIONAL
    {
      title: "PBB Serukan Gencatan Senjata Segera di Timur Tengah, Krisis Kemanusiaan Kian Memburuk",
      slug: "pbb-serukan-gencatan-senjata-timur-tengah",
      content: `<p><span style="color: #e60000"><strong>NEW YORK, INDOSTECU</strong></span> — Dewan Keamanan Perserikatan Bangsa-Bangsa (PBB) mengeluarkan resolusi yang menyerukan gencatan senjata segera di wilayah konflik Timur Tengah menyusul memburuknya situasi kemanusiaan.</p>

<p>Resolusi yang didukung oleh 13 dari 15 anggota Dewan Keamanan ini merupakan sinyal kuat dari komunitas internasional bahwa konflik berkepanjangan ini harus segera diakhiri melalui jalur diplomatik.</p>

<h2>Situasi Kemanusiaan</h2>

<p>Badan kemanusiaan PBB (OCHA) melaporkan lebih dari 2,5 juta warga sipil terdampak konflik ini, dengan kebutuhan mendesak akan makanan, air bersih, dan obat-obatan.</p>`,
      author: "Hendra Saputra",
      categoryId: internasional.id,
      isFeatured: false,
      imageUrl: "https://images.unsplash.com/photo-1521651201144-634f700b36ef?w=1280&q=80",
      metaTitle: "PBB Serukan Gencatan Senjata di Timur Tengah",
      metaDescription: "Dewan Keamanan PBB keluarkan resolusi gencatan senjata segera di Timur Tengah menyusul krisis kemanusiaan yang memburuk.",
      metaKeywords: "PBB, gencatan senjata, timur tengah, kemanusiaan, konflik",
    },
  ];

  for (const article of articles) {
    await prisma.article.create({ data: article });
  }

  console.log(`✅ Created ${articles.length} articles`);
  console.log("🎉 Seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
