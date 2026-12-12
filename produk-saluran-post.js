// ============================================================
// PRODUK SALURAN & DRAINASE — POST
// v2.0.0 — Early Exit + generateBreadcrumbShared + Fix Label
// ============================================================

console.log('[produk-saluran-post] 📄 File loaded, waiting for DOM...');

const urlMappingBuisBetonFromMoneyMasterToMoneyPage = {
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton.html": "Harga Buis Beton" // Pricing Hub
};

const urlMappingBoxCulvertFromMoneyMasterToMoneyPage = {
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-beton-precast.html": "Harga Box Culvert Beton Precast"
};

const urlMappingUDitchFromMoneyMasterToMoneyPage = {
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch.html": "Harga U Ditch" // Pricing Hub
};

const urlMappingGorongGorongFromMoneyMasterToMoneyPage = {
  "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton.html": "Gorong-Gorong Beton",
  "https://www.betonjayareadymix.com/2022/02/harga-gorong-gorong-beton.html": "Harga Gorong-Gorong Beton"
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: harga-gorong-gorong-beton (Money-Page / Pricing Hub)
// ➔ CHILD: Money-Child (Lokasi - Intent Harga Lokal)
// ═════════════════════════════════════════════════════════════════════
const urlMappingHargaGorongGorongBetonFromMoneyPageToMoneyChild = {
  "https://www.betonjayareadymix.com/2022/02/harga-gorong-gorong-beton-jakarta.html": "Harga Gorong Gorong Beton Jakarta",
  "https://www.betonjayareadymix.com/2022/02/harga-gorong-gorong-beton-bogor.html": "Harga Gorong Gorong Beton Bogor",
  "https://www.betonjayareadymix.com/2022/02/harga-gorong-gorong-beton-depok.html": "Harga Gorong Gorong Beton Depok",
  "https://www.betonjayareadymix.com/2022/02/harga-gorong-gorong-beton-tangerang.html": "Harga Gorong Gorong Beton Tangerang",
  "https://www.betonjayareadymix.com/2022/02/harga-gorong-gorong-beton-bekasi.html": "Harga Gorong Gorong Beton Bekasi",
  "https://www.betonjayareadymix.com/2022/02/harga-gorong-gorong-beton-karawang.html": "Harga Gorong Gorong Beton Karawang"
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: gorong-gorong-beton (Money-Page)
// ➔ CHILD: Variant (Ukuran, Aplikasi, & Standar)
// ═════════════════════════════════════════════════════════════════════
const urlMappingGorongGorongBetonFromMoneyPageToVariant = {
  
  // ─── UKURAN SPESIFIK (DIMENSI) ───
  "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-40x40-cm.html": "Gorong Gorong Beton 40x40 cm",
  "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-50x50-cm.html": "Gorong Gorong Beton 50x50 cm",
  "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-60x60-cm.html": "Gorong Gorong Beton 60x60 cm",

  // ─── APLIKASI & FUNGSI ───
  "https://www.betonjayareadymix.com/2022/02/ukuran-gorong-gorong-beton-perumahan.html": "Ukuran Gorong Gorong Beton Perumahan",
  "https://www.betonjayareadymix.com/2022/02/ukuran-gorong-gorong-beton-jalan.html": "Ukuran Gorong Gorong Beton Jalan",
  "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-sesuai-kapasitas-air.html": "Gorong Gorong Beton Sesuai Kapasitas Air",

  // ─── STANDAR, PERBANDINGAN & UMUM ───
 // "https://www.betonjayareadymix.com/2022/02/ukuran-standar-gorong-gorong-beton.html": "Ukuran Standar Gorong Gorong Beton",
  "https://www.betonjayareadymix.com/2022/02/perbandingan-ukuran-gorong-gorong-beton.html": "Perbandingan Ukuran Gorong Gorong Beton",
  "https://www.betonjayareadymix.com/2022/02/ukuran-gorong-gorong-beton-per-meter.html": "Ukuran Gorong Gorong Beton Per Meter",
  "https://www.betonjayareadymix.com/2022/02/ukuran-gorong-gorong-beton.html": "Ukuran Gorong Gorong Beton"
};

const urlMappingPipaBetonFromMoneyMasterToMoneyPage = {
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase.html": "Pipa Beton Drainase",
    "https://www.betonjayareadymix.com/2022/02/pipa-beton-scg.html": "Pipa Beton SCG", 
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-precast.html": "Pipa Beton Precast",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-cor.html": "Pipa Beton Cor",
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton.html": "Harga Pipa Beton"
 // "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-precast.html": "Harga Pipa Beton Precast"
  //  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-scg.html": "Harga Pipa Beton SCG"
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: pipa-beton-precast (Money-Page / Tipe Spesifik)
// ➔ CHILD: Money-Child (Lokasi - Intent Produk Precast Lokal)
// ═════════════════════════════════════════════════════════════════════
const urlMappingPipaBetonPrecastFromMoneyPageToMoneyChild = {
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-precast-jakarta.html": "Pipa Beton Precast Jakarta",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-precast-bogor.html": "Pipa Beton Precast Bogor",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-precast-depok.html": "Pipa Beton Precast Depok",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-precast-tangerang.html": "Pipa Beton Precast Tangerang",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-precast-bekasi.html": "Pipa Beton Precast Bekasi",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-precast-karawang.html": "Pipa Beton Precast Karawang",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-precast-bandung.html": "Pipa Beton Precast Bandung",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-precast-purwakarta.html": "Pipa Beton Precast Purwakarta"
};
// Saluran Beton tidak memiliki MP terpisah di bawahnya
// Semua variant langsung di bawah MM


// VARIANT
// Gorong-Gorong tidak memiliki variant langsung di bawah MM
// Semua variant berada di bawah MP gorong-gorong-beton
// 📂 PARENT: buis-beton (Money-Master)
// ➔ CHILD: Variant (Aplikasi, Merek, & Spesifikasi Harga)
// ═════════════════════════════════════════════════════════════════════
const urlMappingBuisBetonFromMoneyMasterToVariant = {
    // ─── BRAND ───
    "https://www.betonjayareadymix.com/2021/03/buis-beton-precon.html": "Buis Beton Precon",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-asiacon.html": "Buis Beton Asiacon",
 /// "https://www.betonjayareadymix.com/2021/03/buis-beton-dusaspun.html": "Buis Beton Dusaspun",
  "https://www.betonjayareadymix.com/2022/01/buis-beton-scg.html": "Buis Beton SCG",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-cisangkan.html": "Buis Beton Cisangkan",
  
  // ─── TIPE / BENTUK ───
    "https://www.betonjayareadymix.com/2021/03/buis-beton-bulat.html": "Buis Beton Bulat",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-kotak.html": "Buis Beton Kotak",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-bertulang.html": "Buis Beton Bertulang",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-belah.html": "Buis Beton Belah",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-setengah-lingkaran.html": "Buis Beton Setengah Lingkaran",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-tanpa-lubang.html": "Buis Beton Tanpa Lubang",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-rcp.html": "Buis Beton RCP",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-bertulang.html": "Buis Beton Bertulang",
  
  // ─── APLIKASI ───
   "https://www.betonjayareadymix.com/2021/03/buis-beton-sumur-resapan.html": "Buis Beton Sumur Resapan",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-gorong-gorong.html": "Buis Beton Gorong-Gorong",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-riol.html": "Buis Beton Riol",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-saluran.html": "Buis Beton Saluran",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-u.html": "Buis Beton U",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-biopori.html": "Buis Beton Biopori",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-kolam.html": "Buis Beton Kolam",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-pondasi-cyclop.html": "Buis Beton Pondasi Cyclop",
  "https://www.betonjayareadymix.com/2021/03/sumur-resapan-buis-beton-scg.html": "Sumur Resapan Buis Beton SCG",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-saluran-air.html": "Buis Beton Saluran Air",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-proyek.html": "Buis Beton Proyek",
  
  // ─── UKURAN ───
    "https://www.betonjayareadymix.com/2021/03/ukuran-buis-beton-diameter-80-cm.html": "Ukuran Buis Beton Diameter 80 cm",
  "https://www.betonjayareadymix.com/2021/03/ukuran-buis-beton-diameter-100-cm.html": "Ukuran Buis Beton Diameter 100 cm",
  "https://www.betonjayareadymix.com/2021/03/ukuran-buis-beton-untuk-sumur.html": "Ukuran Buis Beton untuk Sumur",
  "https://www.betonjayareadymix.com/2021/03/ukuran-buis-beton-saluran-air.html": "Ukuran Buis Beton Saluran Air",
  "https://www.betonjayareadymix.com/2021/03/buis-beton-diameter-100-cm.html": "Buis Beton Diameter 100 cm",
  "https://www.betonjayareadymix.com/2021/03/ukuran-buis-beton-u.html": "Ukuran Buis Beton U",
  "https://www.betonjayareadymix.com/2021/03/ukuran-buis-beton-untuk-septic-tank.html": "Ukuran Buis Beton untuk Septic Tank",
  "https://www.betonjayareadymix.com/2021/03/ukuran-buis-beton-belah.html": "Ukuran Buis Beton Belah",
  
  // ─── MODIFIER / INTENT ───
  "https://www.betonjayareadymix.com/2021/03/buis-beton-murah.html": "Buis Beton Murah",
  "https://www.betonjayareadymix.com/2021/03/jual-buis-beton-dusaspun.html": "Jual Buis Beton Dusaspun"
    
};
const urlMappingHargaBuisBetonFromMoneyPageToVariant = {
   // ─── HARGA PER UKURAN / DIMENSI ───
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-diameter-30-cm.html": "Harga Buis Beton Diameter 30 cm",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-diameter-40-cm.html": "Harga Buis Beton Diameter 40 cm",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-diameter-50-cm.html": "Harga Buis Beton Diameter 50 cm",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-diameter-60-cm.html": "Harga Buis Beton Diameter 60 cm",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-diameter-80-cm.html": "Harga Buis Beton Diameter 80 cm",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-diameter-150-cm.html": "Harga Buis Beton Diameter 150 cm",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-diameter-100-cm.html": "Harga Buis Beton Diameter 100 cm",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-diameter-90.html": "Harga Buis Beton Diameter 90",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-80-cm.html": "Harga Buis Beton 80 cm",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-12-diameter-20-cm.html": "Harga Buis Beton 12 Diameter 20 cm",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-12-dia-30-cm.html": "Harga Buis Beton 12 Dia 30 cm",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-80-x-100.html": "Harga Buis Beton 80x100",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-100-x-100.html": "Harga Buis Beton 100x100",
  
  // ─── HARGA PER BRAND ───
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-asiacon.html": "Harga Buis Beton Asiacon",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-dusaspun.html": "Harga Buis Beton Dusaspun",
  
  // ─── HARGA PER TIPE / BENTUK ───
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-belah.html": "Harga Buis Beton Belah",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-kecil.html": "Harga Buis Beton Kecil",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-lingkaran.html": "Harga Buis Beton Lingkaran",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-12-lingkaran.html": "Harga Buis Beton 1/2 Lingkaran",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-rcp.html": "Harga Buis Beton RCP",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-bertulang.html": "Harga Buis Beton Bertulang",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-bulat.html": "Harga Buis Beton Bulat",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-kotak.html": "Harga Buis Beton Kotak",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-setengah-lingkaran.html": "Harga Buis Beton Setengah Lingkaran",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-tanpa-tulangan.html": "Harga Buis Beton Tanpa Tulangan",
  
  
  // ─── HARGA PER APLIKASI ───
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-saluran-air.html": "Harga Buis Beton Saluran Air",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-untuk-saluran-air.html": "Harga Buis Beton untuk Saluran Air",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-buat-sumur.html": "Harga Buis Beton buat Sumur",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-sepiteng.html": "Harga Buis Beton Sepiteng",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-selokan.html": "Harga Buis Beton Selokan",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-wc.html": "Harga Buis Beton WC",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-gorong-gorong.html": "Harga Buis Beton Gorong Gorong",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-sumur-resapan.html": "Harga Buis Beton Sumur Resapan",
  
  // ─── HARGA MODIFIER ───
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-termurah.html": "Harga Buis Beton Termurah",
  "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-paling-murah.html": "Harga Buis Beton Paling Murah"
  
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: pipa-beton (Money-Master)
// ➔ CHILD: Variant (Info, Spesifikasi, Ukuran, Modifier)
// ═════════════════════════════════════════════════════════════════════
const urlMappingPipaBetonFromMoneyMasterToVariant = {
  // ─── INFO & MODIFIER UMUM ───
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-murah.html": "Pipa Beton Murah",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-terbaru.html": "Pipa Beton Terbaru",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-ukuran.html": "Pipa Beton Ukuran",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-diameter.html": "Pipa Beton Diameter",
  
  // ─── SPESIFIKASI & UKURAN DETAIL ───
  "https://www.betonjayareadymix.com/2022/02/ukuran-pipa-beton-150-mm.html": "Ukuran Pipa Beton 150 mm",
  "https://www.betonjayareadymix.com/2022/02/ukuran-pipa-beton-200-mm.html": "Ukuran Pipa Beton 200 mm",
  "https://www.betonjayareadymix.com/2022/02/ukuran-pipa-beton-300-mm.html": "Ukuran Pipa Beton 300 mm",
  "https://www.betonjayareadymix.com/2022/02/ukuran-pipa-beton-400-mm.html": "Ukuran Pipa Beton 400 mm",
  "https://www.betonjayareadymix.com/2022/02/ukuran-pipa-beton-untuk-gorong-gorong.html": "Ukuran Pipa Beton untuk Gorong Gorong",
  "https://www.betonjayareadymix.com/2022/02/ukuran-pipa-beton-vs-kapasitas-aliran.html": "Ukuran Pipa Beton vs Kapasitas Aliran",
  "https://www.betonjayareadymix.com/2022/02/ketebalan-dinding-pipa-beton.html": "Ketebalan Dinding Pipa Beton",
  "https://www.betonjayareadymix.com/2022/02/ukuran-pipa-beton-untuk-drainase.html": "Ukuran Pipa Beton untuk Drainase",
  "https://www.betonjayareadymix.com/2022/02/ukuran-pipa-beton-standar-sni.html": "Ukuran Pipa Beton Standar SNI"
};

// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: saluran-beton (Money-Master)
// ➔ CHILD: Variant (Info, Harga, Ukuran, Kelebihan/Kekurangan)
// ═════════════════════════════════════════════════════════════════════
const urlMappingSaluranBetonFromMoneyMasterToVariant = {
  // ─── HARGA & JUAL (Intent Komersial) ───
  "https://www.betonjayareadymix.com/2022/02/harga-saluran-beton.html": "Harga Saluran Beton",
  "https://www.betonjayareadymix.com/2022/02/jual-saluran-beton.html": "Jual Saluran Beton",
  
  // ─── SPESIFIKASI & UKURAN ───
  "https://www.betonjayareadymix.com/2022/02/ukuran-saluran-beton.html": "Ukuran Saluran Beton",
  "https://www.betonjayareadymix.com/2022/02/kekuatan-saluran-beton.html": "Kekuatan Saluran Beton",
  
  // ─── INFO & EDUKASI ───
  "https://www.betonjayareadymix.com/2022/02/kelebihan-saluran-beton.html": "Kelebihan Saluran Beton",
  "https://www.betonjayareadymix.com/2022/02/kekurangan-saluran-beton.html": "Kekurangan Saluran Beton",
  "https://www.betonjayareadymix.com/2022/02/kegunaan-saluran-beton.html": "Kegunaan Saluran Beton",
  "https://www.betonjayareadymix.com/2022/02/arti-saluran-beton.html": "Arti Saluran Beton"
};

// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: box-culvert (Money-Master)
// ➔ CHILD: Variant (Ukuran, Merek, & Aplikasi)
// ═════════════════════════════════════════════════════════════════════
const urlMappingBoxCulvertFromMoneyMasterToVariant = {
   // ─── INFORMASI & ANALISA ───
  "https://www.betonjayareadymix.com/2021/04/box-culvert-indonesia.html": "Box Culvert Indonesia",
  // ini jasa "https://www.betonjayareadymix.com/2021/04/analisa-pemasangan-box-culvert.html": "Analisa Pemasangan Box Culvert",
  "https://www.betonjayareadymix.com/2021/04/arti-box-culvert.html": "Arti Box Culvert",
  "https://www.betonjayareadymix.com/2021/04/kekuatan-box-culvert.html": "Kekuatan Box Culvert",
  "https://www.betonjayareadymix.com/2021/04/kekurangan-box-culvert.html": "Kekurangan Box Culvert",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-sni.html": "Box Culvert SNI",
  
  // ─── SPESIFIKASI UKURAN (TANPA KATA HARGA) ───
  "https://www.betonjayareadymix.com/2021/04/ukuran-box-culvert-dusaspun.html": "Ukuran Box Culvert Dusaspun",
  "https://www.betonjayareadymix.com/2021/04/ukuran-box-culvert-calvary.html": "Ukuran Box Culvert Calvary",
  "https://www.betonjayareadymix.com/2021/04/ukuran-box-culvert-100x100x100.html": "Ukuran Box Culvert 100x100x100",
  "https://www.betonjayareadymix.com/2021/04/ukuran-box-culvert-100x100.html": "Ukuran Box Culvert 100x100",
  "https://www.betonjayareadymix.com/2021/04/ukuran-box-culvert-60x60.html": "Ukuran Box Culvert 60x60",
  
  "https://www.betonjayareadymix.com/2021/04/box-culvert-1500x1500.html": "Box Culvert 1500x1500",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-600-x-600.html": "Box Culvert 600x600",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-300x300.html": "Box Culvert 300x300",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-200x200.html": "Box Culvert 200x200",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-50x50.html": "Box Culvert 50x50",

  // ─── INTENT KOMERSIAL UMUM (TANPA LOKASI) ───
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert.html": "Jual Box Culvert",
  
  // Ukuran
  "https://www.betonjayareadymix.com/2021/04/box-culvert-100-x-100.html": "Box Culvert 100x100",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-80x80.html": "Box Culvert 80x80",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-600-x-600.html": "Box Culvert 600 x 600",
    // Merek
  "https://www.betonjayareadymix.com/2021/04/box-culvert-dusaspun.html": "Box Culvert Dusaspun",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-wika-beton.html": "Box Culvert Wika Beton",
  
   // ─── APLIKASI & FUNGSI ───
  "https://www.betonjayareadymix.com/2021/04/aplikasi-box-culvert.html": "Aplikasi Box Culvert",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-jalan-umum.html": "Box Culvert Jalan Umum",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-irigasi.html": "Box Culvert Irigasi",
  "https://www.betonjayareadymix.com/2021/04/u-drain-box-culvert.html": "U Drain Box Culvert",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-jembatan.html": "Box Culvert Jembatan",
  "https://www.betonjayareadymix.com/2021/04/gorong-gorong-box-culvert.html": "Gorong Gorong Box Culvert",

  "https://www.betonjayareadymix.com/2021/04/kegunaan-box-culvert.html": "Kegunaan Box Culvert",
  "https://www.betonjayareadymix.com/2021/04/saluran-box-culvert.html": "Saluran Box Culvert",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-jalan-tol.html": "Box Culvert Jalan Tol",
  "https://www.betonjayareadymix.com/2021/04/ukuran-box-culvert-precast.html": "Ukuran Box Culvert Precast",
  "https://www.betonjayareadymix.com/2021/04/kelebihan-box-culvert.html": "Kelebihan Box Culvert"
  
};
const urlMappingHargaBoxCulvertFromMoneyPageToVariant = {
  // ─── HARGA PER SPESIFIKASI UKURAN ───
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-80x80x120.html": "Harga Box Culvert 80x80x120",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-100-x-100.html": "Harga Box Culvert 100x100",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-100x100x120.html": "Harga Box Culvert 100x100x120",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-1200-x-1200.html": "Harga Box Culvert 1200x1200",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-1500x1500.html": "Harga Box Culvert 1500x1500",

  // ─── HARGA PER BRAND / MANUFAKTUR ───
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-wika-beton.html": "Harga Box Culvert Wika Beton",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-dusaspun.html": "Harga Box Culvert Dusaspun",
  
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-40x40.html": "Harga Box Culvert 40x40",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-50x50.html": "Harga Box Culvert 50x50",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-60x60.html": "Harga Box Culvert 60x60",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-80x80x100.html": "Harga Box Culvert 80x80x100",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-100x100x100.html": "Harga Box Culvert 100x100x100",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-150x150.html": "Harga Box Culvert 150x150",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-200x200.html": "Harga Box Culvert 200x200",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-300x300.html": "Harga Box Culvert 300x300",
  
  // Merek
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-wika-beton.html": "Harga Box Culvert Wika Beton",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-calvary.html": "Harga Box Culvert Calvary"
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: u-ditch (Money-Master)
// ➔ CHILD: Variant (Ukuran, Merek, & Biaya)
// ═════════════════════════════════════════════════════════════════════
const urlMappingUDitchFromMoneyMasterToVariant = {    
  // ─── BRAND ───
  "https://www.betonjayareadymix.com/2022/01/u-ditch-scg.html": "U Ditch SCG",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-bep.html": "U Ditch BEP",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-precon.html": "U Ditch Precon",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-megacon.html": "U Ditch Megacon",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-calvary.html": "U Ditch Calvary",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-varia-usaha-beton.html": "U Ditch Varia Usaha Beton",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-precast.html": "U Ditch Precast",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-dusaspun.html": "U Ditch Dusaspun",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-scg.html": "U Ditch SCG",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-wika-beton.html": "U Ditch Wika Beton",
  
  // ─── APLIKASI & FUNGSI ───
  "https://www.betonjayareadymix.com/2021/04/gorong-gorong-u-ditch.html": "Gorong Gorong U Ditch",
  "https://www.betonjayareadymix.com/2022/12/saluran-u-ditch-jalan.html": "Saluran U Ditch Jalan",
  "https://www.betonjayareadymix.com/2021/04/saluran-u-ditch-type-ds-1.html": "Saluran U Ditch Type DS 1",
  "https://www.betonjayareadymix.com/2021/04/fungsi-u-ditch.html": "Fungsi U Ditch",
  
  // ─── UKURAN (Tanpa kata 'harga') ───
  "https://www.betonjayareadymix.com/2021/04/u-ditch-120.html": "U Ditch 120",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-60x70.html": "U Ditch 60x70",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-50-x-60.html": "U Ditch 50x60",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-40-x-50.html": "U Ditch 40x50",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-40-x-40.html": "U Ditch 40x40",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-40-x-60.html": "U Ditch 40x60",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-30x40x120.html": "U Ditch 30x40x120",
  "https://www.betonjayareadymix.com/2021/04/ukuran-u-ditch-80x80.html": "Ukuran U Ditch 80x80",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-40x40x120.html": "U Ditch 40x40x120",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-60x60.html": "U Ditch 60x60",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-70x70.html": "U Ditch 70x70",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-80x80.html": "U Ditch 80x80",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-90x90.html": "U Ditch 90x90",
  
  // ─── TYPE DS ───
  "https://www.betonjayareadymix.com/2021/04/u-ditch-type-ds-2.html": "U Ditch Type DS 2",
  "https://www.betonjayareadymix.com/2021/04/ukuran-u-ditch-type-ds-4.html": "Ukuran U Ditch Type DS 4",
  "https://www.betonjayareadymix.com/2021/04/ukuran-u-ditch-type-ds-2.html": "Ukuran U Ditch Type DS 2",
  "https://www.betonjayareadymix.com/2021/04/ukuran-u-ditch-type-ds-1.html": "Ukuran U Ditch Type DS 1",
  "https://www.betonjayareadymix.com/2021/04/ukuran-u-ditch-type-ds-3.html": "Ukuran U Ditch Type DS 3",
  
  // ─── INFO TUTUP/COVER ───
  "https://www.betonjayareadymix.com/2021/04/cetakan-tutup-u-ditch.html": "Cetakan Tutup U Ditch",
  "https://www.betonjayareadymix.com/2021/04/berat-cover-u-ditch.html": "Berat Cover U Ditch",
  
  // ─── MODIFIER ───
  "https://www.betonjayareadymix.com/2021/04/u-ditch-murah.html": "U Ditch Murah",
  
  // ─── JUAL UMUM ───
  "https://www.betonjayareadymix.com/2021/04/jual-u-ditch-bekas.html": "Jual U Ditch Bekas",
  
  // Informasi & Biaya
  "https://www.betonjayareadymix.com/2021/04/fungsi-u-ditch.html": "Fungsi U Ditch",
  // ini jasa "https://www.betonjayareadymix.com/2021/04/analisa-pemasangan-u-ditch.html": "Analisa Pemasangan U Ditch",
  "https://www.betonjayareadymix.com/2021/04/saluran-u-ditch-jalan.html": "Saluran U Ditch Jalan",
  "https://www.betonjayareadymix.com/2021/04/jual-tutup-u-ditch.html": "Jual Tutup U Ditch",
  // ini jasa "https://www.betonjayareadymix.com/2021/04/biaya-pemasangan-u-ditch.html": "Biaya Pemasangan U Ditch",
  "https://www.betonjayareadymix.com/2021/04/ukuran-u-ditch-beton.html": "Ukuran U Ditch Beton",
  "https://www.betonjayareadymix.com/2021/04/ukuran-cover-u-ditch.html": "Ukuran Cover U Ditch"

};
const urlMappingHargaUDitchFromMoneyPageToVariant = {
    // ─── HARGA PER UKURAN ───
   "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-40-x-40.html": "Harga U Ditch 40x40",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-40-x-60.html": "Harga U Ditch 40x60",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-60x80x120.html": "Harga U Ditch 60x80x120",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-40x40x120.html": "Harga U Ditch 40x40x120",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-40-x-40-x-120.html": "Harga U Ditch 40x40x120",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-400-x-600.html": "Harga U Ditch 400x600",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-50-x-50.html": "Harga U Ditch 50x50",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-60-x-80.html": "Harga U Ditch 60x80",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-60x60.html": "Harga U Ditch 60x60",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-60-x-60.html": "Harga U Ditch 60x60",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-ukuran-30.html": "Harga U Ditch Ukuran 30",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-30-x-30.html": "Harga U Ditch 30x30",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-100x100x120.html": "Harga U Ditch 100x100x120",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-30-cm.html": "Harga U Ditch 30 cm",
  
  // ─── HARGA PER MUTU BETON ───
  
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-k350.html": "Harga U Ditch K350",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-k450.html": "Harga U Ditch K450",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-k250.html": "Harga U Ditch K250",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-k400.html": "Harga U Ditch K400",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-k300.html": "Harga U Ditch K300",
  
  // ─── HARGA PER BRAND ───
  
   "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-dusaspun.html": "Harga U Ditch Dusaspun",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-duracon.html": "Harga U Ditch Duracon",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-precon.html": "Harga U Ditch Precon",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-asiacon.html": "Harga U Ditch Asiacon",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-scg.html": "Harga U Ditch SCG",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-calvary.html": "Harga U Ditch Calvary",
  "https://www.betonjayareadymix.com/2021/04/daftar-harga-u-ditch-calvary.html": "Daftar Harga U Ditch Calvary",
  "https://www.betonjayareadymix.com/2021/04/harga-saluran-u-ditch-dusaspun.html": "Harga Saluran U Ditch Dusaspun",
  "https://www.betonjayareadymix.com/2021/04/daftar-harga-u-ditch-boral.html": "Daftar Harga U Ditch Boral",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-megacon.html": "Harga U Ditch Megacon",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-inticon.html": "Harga U Ditch Inticon",
  
  // ─── HARGA UMUM / MODIFIER ───
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-beton.html": "Harga U Ditch Beton",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-terbaru.html": "Harga U Ditch Terbaru",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-precast.html": "Harga U Ditch Precast",
  "https://www.betonjayareadymix.com/2021/04/harga-beton-precast-u-ditch.html": "Harga Beton Precast U Ditch",
  "https://www.betonjayareadymix.com/2021/04/harga-saluran-u-ditch.html": "Harga Saluran U Ditch",
  "https://www.betonjayareadymix.com/2021/04/daftar-harga-u-ditch-beton.html": "Daftar Harga U Ditch Beton",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-kecil.html": "Harga U Ditch Kecil",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-murah.html": "Harga U Ditch Murah",
  
  // ─── HARGA TUTUP/COVER ───
  
  "https://www.betonjayareadymix.com/2021/04/harga-cover-tutup-u-ditch.html": "Harga Cover Tutup U Ditch",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-dan-tutup.html": "Harga U Ditch dan Tutup",
  "https://www.betonjayareadymix.com/2021/04/harga-tutup-saluran-u-ditch.html": "Harga Tutup Saluran U Ditch",
  "https://www.betonjayareadymix.com/2021/04/harga-cover-tutup-u-ditch-calvary.html": "Harga Cover Tutup U Ditch Calvary",
  "https://www.betonjayareadymix.com/2021/04/harga-cover-u-ditch-dusaspun.html": "Harga Cover U Ditch Dusaspun",
  "https://www.betonjayareadymix.com/2021/04/harga-tutup-u-ditch-40x40x120.html": "Harga Tutup U Ditch 40x40x120",
  "https://www.betonjayareadymix.com/2021/04/harga-tutup-u-ditch-30-x-30.html": "Harga Tutup U Ditch 30x30"

};
// ═══════════════════════════════════════════════════════════
// [BAGIAN 1] DEFINISI SEMUA MAPPING
// ═══════════════════════════════════════════════════════════

// ============================================================
// 📁 GORONG-GORONG BETON
// Parent: Gorong Gorong Beton (/p/gorong-gorong-beton.html)
// ============================================================
const urlMappingGorongBetonFromMoneyPageToMoneyChild = {
    // [MONEY_MASTER]
  //  "https://www.betonjayareadymix.com/2022/02/harga-gorong-gorong-beton.html": "Harga Gorong Gorong Beton",
   // "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-sesuai-kapasitas-air.html": "Gorong gorong beton Kapasitas Air",
    // [MONEY_CHILD]
    "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-jakarta.html": "Gorong Gorong Beton Jakarta",
    "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-bogor.html": "Gorong Gorong Beton Bogor",
    "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-depok.html": "Gorong Gorong Beton Depok",
    "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-tangerang.html": "Gorong Gorong Beton Tangerang",
    "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-bekasi.html": "Gorong Gorong Beton Bekasi",
    "https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton-karawang.html": "Gorong Gorong Beton Karawang"
};

// ============================================================
// 📁 SALURAN BETON
// Parent: Saluran Beton (/p/saluran-beton.html)
// ============================================================
const urlMappingSaluranBeton = {
    // [MONEY_MASTER]
    //"https://www.betonjayareadymix.com/2022/02/harga-saluran-beton.html": "Harga Saluran Beton",
    // [MONEY_CHILD]
    "https://www.betonjayareadymix.com/2022/02/saluran-beton-jakarta.html": "Saluran Beton Jakarta",
    "https://www.betonjayareadymix.com/2022/02/saluran-beton-bogor.html": "Saluran Beton Bogor",
    "https://www.betonjayareadymix.com/2022/02/saluran-beton-depok.html": "Saluran Beton Depok",
    "https://www.betonjayareadymix.com/2022/02/saluran-beton-tangerang.html": "Saluran Beton Tangerang",
    "https://www.betonjayareadymix.com/2022/02/saluran-beton-bekasi.html": "Saluran Beton Bekasi",
    "https://www.betonjayareadymix.com/2022/02/saluran-beton-karawang.html": "Saluran Beton Karawang"
    /*
    // [SUB2]
    "https://www.betonjayareadymix.com/2022/02/arti-saluran-beton.html": "Arti Saluran Beton",
    "https://www.betonjayareadymix.com/2022/02/kegunaan-saluran-beton.html": "Kegunaan Saluran Beton",
    "https://www.betonjayareadymix.com/2022/02/kelebihan-saluran-beton.html": "Kelebihan Saluran Beton",
    "https://www.betonjayareadymix.com/2022/02/kekurangan-saluran-beton.html": "Kekurangan Saluran Beton",
    "https://www.betonjayareadymix.com/2022/02/ukuran-saluran-beton.html": "Ukuran Saluran Beton",
    // [MONEY_MASTER] - jual
    "https://www.betonjayareadymix.com/2022/02/jual-saluran-beton.html": "Jual Saluran Beton"
    */
};

// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: pipa-beton (Money-Master)
// ➔ CHILD: Money-Child (Lokasi - Intent Produk Umum)
// ═════════════════════════════════════════════════════════════════════
const urlMappingPipaBetonFromMoneyMasterToMoneyChild = {
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-jakarta.html": "Pipa Beton Jakarta",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-bogor.html": "Pipa Beton Bogor",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-depok.html": "Pipa Beton Depok",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-tangerang.html": "Pipa Beton Tangerang",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-bekasi.html": "Pipa Beton Bekasi",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-karawang.html": "Pipa Beton Karawang"
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: pipa-beton-scg (Money-Page / Brand Hub)
// ➔ CHILD: Variant (Info, Harga, Spesifikasi SCG)
// ═════════════════════════════════════════════════════════════════════
const urlMappingPipaBetonScgFromMoneyPageToVariant = {
  // Info & Brand
  "https://www.betonjayareadymix.com/2022/02/pipa-scg.html": "Pipa SCG",
 // "https://www.betonjayareadymix.com/2022/02/pipa-beton-scg.html": "Pipa Beton SCG",
  
  // Spesifikasi & Keunggulan
  "https://www.betonjayareadymix.com/2022/02/keunggulan-pipa-beton-scg.html": "Keunggulan Pipa Beton SCG",
  "https://www.betonjayareadymix.com/2022/02/perbandingan-pipa-scg-vs-lokal.html": "Perbandingan Pipa SCG vs Lokal",
  "https://www.betonjayareadymix.com/2022/02/spesifikasi-pipa-scg.html": "Spesifikasi Pipa SCG"
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: pipa-beton-scg (Money-Page / Brand Hub)
// ➔ CHILD: Money-Child (Lokasi - Intent Brand SCG)
// ═════════════════════════════════════════════════════════════════════
const urlMappingPipaBetonScgFromMoneyPageToMoneyChild = {
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-scg-jakarta.html": "Pipa Beton SCG Jakarta",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-scg-bogor.html": "Pipa Beton SCG Bogor",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-scg-depok.html": "Pipa Beton SCG Depok",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-scg-tangerang.html": "Pipa Beton SCG Tangerang",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-scg-bekasi.html": "Pipa Beton SCG Bekasi",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-scg-karawang.html": "Pipa Beton SCG Karawang"
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: pipa-beton-drainase (Money-Page / Application Hub)
// ➔ CHILD: Variant (Aplikasi Spesifik & Fungsi)
// ═════════════════════════════════════════════════════════════════════
const urlMappingPipaBetonDrainaseFromMoneyPageToVariant = {
  
  // ─── APLIKASI BERDASARKAN SEKTOR ───
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-bandara.html": "Pipa Beton Drainase Bandara",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-pertanian.html": "Pipa Beton Drainase Pertanian",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-industri.html": "Pipa Beton Drainase Industri",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-perumahan.html": "Pipa Beton Drainase Perumahan",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-jalan-raya.html": "Pipa Beton Drainase Jalan Raya",
  
  // ─── FUNGSI SPESIFIK ───
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-gorong-gorong.html": "Pipa Beton Gorong Gorong",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-saluran-air.html": "Pipa Beton Saluran Air"
};


// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: pipa-beton-drainase (Money-Page / Application Hub)
// ➔ CHILD: Money-Child (Lokasi - Intent Aplikasi Drainase)
// ═════════════════════════════════════════════════════════════════════
const urlMappingPipaBetonDrainaseFromMoneyPageToMoneyChild = {
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-jakarta.html": "Pipa Beton Drainase Jakarta",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-bogor.html": "Pipa Beton Drainase Bogor",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-depok.html": "Pipa Beton Drainase Depok",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-tangerang.html": "Pipa Beton Drainase Tangerang",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-bekasi.html": "Pipa Beton Drainase Bekasi",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-karawang.html": "Pipa Beton Drainase Karawang",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-bandung.html": "Pipa Beton Drainase Bandung",
  "https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase-surabaya.html": "Pipa Beton Drainase Surabaya"
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: harga-pipa-beton (Money-Page / Pricing Hub)
// ➔ CHILD: Variant (Harga Spesifik)
// ═════════════════════════════════════════════════════════════════════
const urlMappingHargaPipaBetonFromMoneyPageToVariant = {
 // "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton.html": "Harga Pipa Beton",
    "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-scg.html": "Harga Pipa Beton SCG",
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-precast.html": "Harga Pipa Beton Precast"
};
// ═════════════════════════════════════════════════════════════════════
// 📂 PARENT: harga-pipa-beton (Money-Page / Pricing Hub)
// ➔ CHILD: Money-Child (Lokasi - Intent Harga)
// ═════════════════════════════════════════════════════════════════════
const urlMappingHargaPipaBetonFromMoneyPageToMoneyChild = {
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-jakarta.html": "Harga Pipa Beton Jakarta",
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-bogor.html": "Harga Pipa Beton Bogor",
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-depok.html": "Harga Pipa Beton Depok",
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-tangerang.html": "Harga Pipa Beton Tangerang",
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-bekasi.html": "Harga Pipa Beton Bekasi",
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-karawang.html": "Harga Pipa Beton Karawang",
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-bandung.html": "Harga Pipa Beton Bandung",
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-purwakarta.html": "Harga Pipa Beton Purwakarta",
  "https://www.betonjayareadymix.com/2022/02/harga-pipa-beton-surabaya.html": "Harga Pipa Beton Surabaya"
};
// ============================================================
// 📁 BUIS BETON
// Parent: Buis Beton Precast (/p/buis-beton-precast.html)
// ============================================================
const urlMappingBuisBetonFromMoneyMasterToChild = {
       // [MONEY_CHILD] - lokasi
     "https://www.betonjayareadymix.com/2021/03/buis-beton-terdekat.html": "Buis Beton Terdekat",
     "https://www.betonjayareadymix.com/2021/03/jual-buis-beton-terdekat.html": "Jual Buis Beton Terdekat",
    "https://www.betonjayareadymix.com/2021/03/buis-beton-jakarta.html": "Buis Beton Jakarta",
    "https://www.betonjayareadymix.com/2021/03/buis-beton-bogor.html": "Buis Beton Bogor",
    "https://www.betonjayareadymix.com/2021/03/buis-beton-depok.html": "Buis Beton Depok",
    "https://www.betonjayareadymix.com/2021/03/buis-beton-tangerang.html": "Buis Beton Tangerang",
    "https://www.betonjayareadymix.com/2021/03/buis-beton-bekasi.html": "Buis Beton Bekasi",
    "https://www.betonjayareadymix.com/2021/03/buis-beton-bandung.html": "Buis Beton Bandung",
    "https://www.betonjayareadymix.com/2021/03/buis-beton-karawang.html": "Buis Beton Karawang",
    "https://www.betonjayareadymix.com/2021/03/buis-beton-surabaya.html": "Buis Beton Surabaya",
    "https://www.betonjayareadymix.com/2021/03/buis-beton-serang.html": "Buis Beton Serang",

    "https://www.betonjayareadymix.com/2021/03/buis-beton-cirebon.html": "Buis Beton Cirebon",
    "https://www.betonjayareadymix.com/2021/03/buis-beton-purwakarta.html": "Buis Beton Purwakarta",
    "https://www.betonjayareadymix.com/2021/03/jual-buis-beton-bekasi.html": "Jual Buis Beton Bekasi",
    "https://www.betonjayareadymix.com/2021/03/jual-buis-beton-depok.html": "Jual Buis Beton Depok",

    "https://www.betonjayareadymix.com/2021/03/jual-buis-beton-bali.html": "Jual Buis Beton Bali",
  "https://www.betonjayareadymix.com/2021/03/jual-buis-beton-di-bogor.html": "Jual Buis Beton di Bogor",
  "https://www.betonjayareadymix.com/2021/03/jual-buis-beton-bandung.html": "Jual Buis Beton Bandung"
    
};
const urlMappingHargaBuisBetonFromMoneyPageToChild = {
    // [MONEY_CHILD] - lokasi
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-jakarta.html": "Harga Buis Beton Jakarta",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-bogor.html": "Harga Buis Beton Bogor",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-depok.html": "Harga Buis Beton Depok",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-tangerang.html": "Harga Buis Beton Tangerang",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-bekasi.html": "Harga Buis Beton Bekasi",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-bandung.html": "Harga Buis Beton Bandung",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-karawang.html": "Harga Buis Beton Karawang",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-surabaya.html": "Harga Buis Beton Surabaya",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-semarang.html": "Harga Buis Beton Semarang",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-tasikmalaya.html": "Harga Buis Beton Tasikmalaya",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-cirebon.html": "Harga Buis Beton Cirebon",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-mojokerto.html": "Harga Buis Beton Mojokerto",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-80-cm-jogja.html": "Harga Buis Beton 80 cm Jogja",
    "https://www.betonjayareadymix.com/2021/03/harga-buis-beton-gresik.html": "Harga Buis Beton Gresik"
};

// ============================================================
// 📁 BOX CULVERT
// Parent: Box Culvert Beton Precast (/p/box-culvert-beton-precast.html)
// ============================================================
const urlMappingBoxCulvertFromMoneyMasterToChild = {
  // ─── PRODUK + LOKASI ───
  "https://www.betonjayareadymix.com/2021/04/box-culvert-jakarta.html": "Box Culvert Jakarta",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-bogor.html": "Box Culvert Bogor",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-depok.html": "Box Culvert Depok",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-tangerang.html": "Box Culvert Tangerang",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-bekasi.html": "Box Culvert Bekasi",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-bandung.html": "Box Culvert Bandung",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-majalengka.html": "Box Culvert Majalengka",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-jogja.html": "Box Culvert Jogja",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-jawatimur.html": "Box Culvert Jawa Timur",
  "https://www.betonjayareadymix.com/2021/04/box-culvert-surabaya.html": "Box Culvert Surabaya",
  
  // ─── JUAL + LOKASI ───
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-cirebon.html": "Jual Box Culvert Cirebon",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-tasikmalaya.html": "Jual Box Culvert Tasikmalaya",
  
    // [MONEY_CHILD] - lokasi
  // ─── JUAL + LOKASI (Intent Availability/Supplier Lokal) ───
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-jakarta.html": "Jual Box Culvert Jakarta",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-surabaya.html": "Jual Box Culvert Surabaya",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-semarang.html": "Jual Box Culvert Semarang",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-balikpapan.html": "Jual Box Culvert Balikpapan",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-bogor.html": "Jual Box Culvert Bogor",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-depok.html": "Jual Box Culvert Depok",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-tangerang.html": "Jual Box Culvert Tangerang",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-bekasi.html": "Jual Box Culvert Bekasi",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-karawang.html": "Jual Box Culvert Karawang",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-bandung.html": "Jual Box Culvert Bandung",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-purwakarta.html": "Jual Box Culvert Purwakarta",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-tasikmalaya.html": "Jual Box Culvert Tasikmalaya",
  "https://www.betonjayareadymix.com/2021/04/jual-box-culvert-cirebon.html": "Jual Box Culvert Cirebon",
  // Catatan: URL "harga-box-culvert-purwakarta" mengandung lokasi. 
    "https://www.betonjayareadymix.com/2021/04/box-culvert-malang.html": "Box Culvert Malang"
  
};
const urlMappingHargaBoxCulvertFromMoneyPageToChild = {
    "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-jakarta.html": "Harga Box Culvert Jakarta",
    "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-bogor.html": "Harga Box Culvert Bogor",
    "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-depok.html": "Harga Box Culvert Depok",
    "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-tangerang.html": "Harga Box Culvert Tangerang",
    "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-bekasi.html": "Harga Box Culvert Bekasi",
    "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-karawang.html": "Harga Box Culvert Karawang",
    "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-bandung.html": "Harga Box Culvert Bandung",
    "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-surabaya.html": "Harga Box Culvert Surabaya",

    "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-majalengka.html": "Harga Box Culvert Majalengka",
  "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-purwakarta.html": "Harga Box Culvert Purwakarta",
    
    "https://www.betonjayareadymix.com/2021/04/harga-box-culvert-bali.html": "Harga Box Culvert Bali"
};
// ============================================================
// 📁 U DITCH
// Parent: U Ditch Tutup Beton Precast (/p/u-ditch-tutup-beton-precast.html)
// ============================================================
const urlMappingUDitchFromMoneyMasterToChild = {
   // ─── JUAL + LOKASI ───
  "https://www.betonjayareadymix.com/2021/04/jual-u-ditch-banjarmasin.html": "Jual U Ditch Banjarmasin",
  "https://www.betonjayareadymix.com/2021/04/jual-u-ditch-bandung.html": "Jual U Ditch Bandung",
  "https://www.betonjayareadymix.com/2021/04/jual-u-ditch-depok.html": "Jual U Ditch Depok",
  "https://www.betonjayareadymix.com/2021/04/jual-u-ditch-cikarang.html": "Jual U Ditch Cikarang",
  "https://www.betonjayareadymix.com/2021/04/jual-u-ditch-bekasi.html": "Jual U Ditch Bekasi",
  
  // ─── PRODUK + LOKASI ───
  "https://www.betonjayareadymix.com/2021/04/u-ditch-terdekat.html": "U Ditch Terdekat",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-jakarta.html": "U Ditch Jakarta",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-bogor.html": "U Ditch Bogor",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-depok.html": "U Ditch Depok",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-tangerang.html": "U Ditch Tangerang",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-bekasi.html": "U Ditch Bekasi",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-bandung.html": "U Ditch Bandung",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-karawang.html": "U Ditch Karawang",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-surabaya.html": "U Ditch Surabaya",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-mojokerto.html": "U Ditch Mojokerto",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-cirebon.html": "U Ditch Cirebon",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-sidoarjo.html": "U Ditch Sidoarjo",
    "https://www.betonjayareadymix.com/2021/04/u-ditch-gresik.html": "U Ditch Gresik",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-semarang.html": "U Ditch Semarang",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-pasuruan.html": "U Ditch Pasuruan",
  "https://www.betonjayareadymix.com/2021/04/u-ditch-jogja.html": "U Ditch Jogja",
  
  // ─── COVER/TUTUP + LOKASI ───
  "https://www.betonjayareadymix.com/2021/08/cover-u-ditch-surabaya.html": "Cover U Ditch Surabaya"

};
const urlMappingHargaUDitchFromMoneyPageToChild = {
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-jakarta.html": "Harga U Ditch Jakarta",
      "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-precast-jakarta.html": "Harga U Ditch Precast Jakarta",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-bogor.html": "Harga U Ditch Bogor",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-depok.html": "Harga U Ditch Depok",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-tangerang.html": "Harga U Ditch Tangerang",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-bekasi.html": "Harga U Ditch Bekasi",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-bandung.html": "Harga U Ditch Bandung",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-karawang.html": "Harga U Ditch Karawang",
   "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-cilegon.html": "Harga U Ditch Cilegon",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-surabaya.html": "Harga U Ditch Surabaya",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-mojokerto.html": "Harga U Ditch Mojokerto",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-cirebon.html": "Harga U Ditch Cirebon",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-sidoarjo.html": "Harga U Ditch Sidoarjo",
    "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-gresik.html": "Harga U Ditch Gresik",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-jogja.html": "Harga U Ditch Jogja",
  "https://www.betonjayareadymix.com/2021/04/harga-u-ditch-jawa-tengah.html": "Harga U Ditch Jawa Tengah"
};
// ═══════════════════════════════════════════════════════════
// [BAGIAN 2] EARLY EXIT — PENDEKATAN C
// ═══════════════════════════════════════════════════════════

(function() {
    'use strict';

    var cleanUrl = window.location.href.split(/[?#]/)[0];
    console.log('[produk-saluran-post] 🔍 Check URL: ' + cleanUrl);

    var ALL_MAPPINGS = [
        urlMappingGorongGorongFromMoneyMasterToMoneyPage,
        urlMappingHargaGorongGorongBetonFromMoneyPageToMoneyChild,
        urlMappingGorongGorongBetonFromMoneyPageToVariant,
        urlMappingGorongBetonFromMoneyPageToMoneyChild,
      
        urlMappingSaluranBetonFromMoneyMasterToVariant,
        urlMappingSaluranBeton,
        urlMappingPipaBetonFromMoneyMasterToMoneyPage,
        urlMappingPipaBetonPrecastFromMoneyPageToMoneyChild,
        urlMappingPipaBetonFromMoneyMasterToVariant,
        urlMappingPipaBetonFromMoneyMasterToMoneyChild,
        urlMappingPipaBetonScgFromMoneyPageToVariant,
        urlMappingPipaBetonScgFromMoneyPageToMoneyChild,

        urlMappingPipaBetonDrainaseFromMoneyPageToVariant,
        urlMappingPipaBetonDrainaseFromMoneyPageToMoneyChild,
  
        urlMappingHargaPipaBetonFromMoneyPageToVariant,
        urlMappingHargaPipaBetonFromMoneyPageToMoneyChild,
      
        urlMappingBuisBetonFromMoneyMasterToMoneyPage,
         urlMappingBuisBetonFromMoneyMasterToChild,
        urlMappingBuisBetonFromMoneyMasterToVariant,  
        urlMappingHargaBuisBetonFromMoneyPageToVariant,
        urlMappingHargaBuisBetonFromMoneyPageToChild,
      
        urlMappingBoxCulvertFromMoneyMasterToMoneyPage,
        urlMappingBoxCulvertFromMoneyMasterToVariant,
        urlMappingBoxCulvertFromMoneyMasterToChild,
        urlMappingHargaBoxCulvertFromMoneyPageToVariant,
        urlMappingHargaBoxCulvertFromMoneyPageToChild,
      
        urlMappingUDitchFromMoneyMasterToMoneyPage,
        urlMappingUDitchFromMoneyMasterToVariant,
        urlMappingUDitchFromMoneyMasterToChild,
       urlMappingHargaUDitchFromMoneyPageToVariant,
       urlMappingHargaUDitchFromMoneyPageToChild
      
      
    ];

    var foundIndex = -1;
    var foundMappingName = '';

    for (var i = 0; i < ALL_MAPPINGS.length; i++) {
        if (!ALL_MAPPINGS[i] || typeof ALL_MAPPINGS[i] !== 'object') {
            console.warn('[produk-saluran-post] ⚠️ Mapping #' + (i + 1) + ' bukan object — skip');
            continue;
        }
        if (ALL_MAPPINGS[i][cleanUrl]) {
            foundIndex = i;
            foundMappingName = ALL_MAPPINGS[i][cleanUrl];
            break;
        }
    }

    if (foundIndex === -1) {
        console.log('[produk-saluran-post] ⏭️ SKIP — URL tidak cocok di semua cluster');
        window.__produkSaluranPostActive = false;
        return;
    }

    window.__produkSaluranPostActive = true;
    window.__produkSaluranPostMatchIndex = foundIndex;
    window.__produkSaluranPostMatchMappingName = foundMappingName;

    console.log(
        '[produk-saluran-post] ✅ Match di mapping #' + (foundIndex + 1) +
        ' — Label: "' + foundMappingName + '" — EXECUTE flag set'
    );
})();

// ═══════════════════════════════════════════════════════════
// [BAGIAN 3] FUNGSI UTAMA
// ═══════════════════════════════════════════════════════════

function initProdukSaluranPost() {
    // ⚡ Guard flag
    if (!window.__produkSaluranPostActive) {
        console.log('[produk-saluran-post] ⏭️ Execute SKIP — URL tidak cocok');
        return;
    }

    console.log('[produk-saluran-post] 🚀 Execute — URL cocok');

    var cleanUrlProdukSaluranKons = window.location.href.split(/[?#]/)[0];

    // ✅ Guard elemen DOM
    var ProdukKonsSaluranPost = document.getElementById("ProdukKonsSaluranPost");
    if (!ProdukKonsSaluranPost) {
        console.error("[produk-saluran-post] ❌ elemen Id ProdukKonsSaluranPost kondisi terhapus");
        return;
    }

    // ───────────────────────────────────────────────────────
    // [BLOK 1] GORONG-GORONG BETON
    // ───────────────────────────────────────────────────────
  if (urlMappingGorongGorongFromMoneyMasterToMoneyPage[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingGorongGorongFromMoneyMasterToMoneyPage,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Gorong Gorong', url: 'https://www.betonjayareadymix.com/p/gorong-gorong.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingHargaGorongGorongBetonFromMoneyPageToMoneyChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingHargaGorongGorongBetonFromMoneyPageToMoneyChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Gorong Gorong', url: 'https://www.betonjayareadymix.com/p/gorong-gorong.html' },
                 { name: 'Gorong Gorong Beton', url: 'https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
  
   if (urlMappingGorongGorongBetonFromMoneyPageToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingGorongGorongBetonFromMoneyPageToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Gorong Gorong', url: 'https://www.betonjayareadymix.com/p/gorong-gorong.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
  
    if (urlMappingGorongBetonFromMoneyPageToMoneyChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingGorongBetonFromMoneyPageToMoneyChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                 { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Gorong Gorong', url: 'https://www.betonjayareadymix.com/p/gorong-gorong.html' },
                { name: 'Gorong Gorong Beton', url: 'https://www.betonjayareadymix.com/2022/02/gorong-gorong-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }

    // ───────────────────────────────────────────────────────
    // [BLOK 2] SALURAN BETON
    // ───────────────────────────────────────────────────────
    if (urlMappingSaluranBetonFromMoneyMasterToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingSaluranBetonFromMoneyMasterToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Saluran Beton', url: 'https://www.betonjayareadymix.com/p/saluran-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingSaluranBeton[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingSaluranBeton,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Saluran Beton', url: 'https://www.betonjayareadymix.com/p/saluran-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }

    // ───────────────────────────────────────────────────────
    // [BLOK 3] PIPA BETON
    // ───────────────────────────────────────────────────────
    if (urlMappingPipaBetonFromMoneyMasterToMoneyPage[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingPipaBetonFromMoneyMasterToMoneyPage,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Pipa Beton', url: 'https://www.betonjayareadymix.com/p/pipa-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
  if (urlMappingPipaBetonPrecastFromMoneyPageToMoneyChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingPipaBetonPrecastFromMoneyPageToMoneyChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Pipa Beton', url: 'https://www.betonjayareadymix.com/p/pipa-beton.html' },
                { name: 'Pipa Beton Precast', url: 'https://www.betonjayareadymix.com/2022/02/pipa-beton-precast.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
  
    if (urlMappingPipaBetonFromMoneyMasterToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingPipaBetonFromMoneyMasterToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Pipa Beton', url: 'https://www.betonjayareadymix.com/p/pipa-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingPipaBetonFromMoneyMasterToMoneyChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingPipaBetonFromMoneyMasterToMoneyChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Pipa Beton', url: 'https://www.betonjayareadymix.com/p/pipa-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
   if (urlMappingPipaBetonScgFromMoneyPageToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingPipaBetonScgFromMoneyPageToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Pipa Beton', url: 'https://www.betonjayareadymix.com/p/pipa-beton.html' },
                { name: 'Pipa Beton Scg', url: 'https://www.betonjayareadymix.com/2022/02/pipa-beton-scg.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingPipaBetonScgFromMoneyPageToMoneyChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingPipaBetonScgFromMoneyPageToMoneyChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Pipa Beton', url: 'https://www.betonjayareadymix.com/p/pipa-beton.html' },
                { name: 'Pipa Beton Scg', url: 'https://www.betonjayareadymix.com/2022/02/pipa-beton-scg.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingPipaBetonDrainaseFromMoneyPageToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingPipaBetonDrainaseFromMoneyPageToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Pipa Beton', url: 'https://www.betonjayareadymix.com/p/pipa-beton.html' },
                { name: 'Pipa Beton Drainase', url: 'https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingPipaBetonDrainaseFromMoneyPageToMoneyChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingPipaBetonDrainaseFromMoneyPageToMoneyChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Pipa Beton', url: 'https://www.betonjayareadymix.com/p/pipa-beton.html' },
                { name: 'Pipa Beton Drainase', url: 'https://www.betonjayareadymix.com/2022/02/pipa-beton-drainase.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
  
  if (urlMappingHargaPipaBetonFromMoneyPageToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingHargaPipaBetonFromMoneyPageToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Pipa Beton', url: 'https://www.betonjayareadymix.com/p/pipa-beton.html' },
                { name: 'Harga Pipa Beton', url: 'https://www.betonjayareadymix.com/2022/02/harga-pipa-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
   if (urlMappingHargaPipaBetonFromMoneyPageToMoneyChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingHargaPipaBetonFromMoneyPageToMoneyChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Pipa Beton', url: 'https://www.betonjayareadymix.com/p/pipa-beton.html' },
                { name: 'Harga Pipa Beton', url: 'https://www.betonjayareadymix.com/2022/02/harga-pipa-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }

    // ───────────────────────────────────────────────────────
    // [BLOK 4] BUIS BETON
    // ───────────────────────────────────────────────────────
    if (urlMappingBuisBetonFromMoneyMasterToMoneyPage[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingBuisBetonFromMoneyMasterToMoneyPage,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Buis Beton', url: 'https://www.betonjayareadymix.com/p/buis-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingBuisBetonFromMoneyMasterToChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingBuisBetonFromMoneyMasterToChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Buis Beton', url: 'https://www.betonjayareadymix.com/p/buis-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
  
    if (urlMappingBuisBetonFromMoneyMasterToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingBuisBetonFromMoneyMasterToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Buis Beton', url: 'https://www.betonjayareadymix.com/p/buis-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingHargaBuisBetonFromMoneyPageToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingHargaBuisBetonFromMoneyPageToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Buis Beton', url: 'https://www.betonjayareadymix.com/p/buis-beton.html' },
                { name: 'Harga Buis Beton', url: 'https://www.betonjayareadymix.com/2021/03/harga-buis-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingHargaBuisBetonFromMoneyPageToChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingHargaBuisBetonFromMoneyPageToChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Buis Beton', url: 'https://www.betonjayareadymix.com/p/buis-beton.html' },
                { name: 'Harga Buis Beton', url: 'https://www.betonjayareadymix.com/2021/03/harga-buis-beton.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }

    // ───────────────────────────────────────────────────────
    // [BLOK 5] BOX CULVERT
    // ───────────────────────────────────────────────────────
    if (urlMappingBoxCulvertFromMoneyMasterToMoneyPage[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingBoxCulvertFromMoneyMasterToMoneyPage,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Box Culvert', url: 'https://www.betonjayareadymix.com/p/box-culvert.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingBoxCulvertFromMoneyMasterToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingBoxCulvertFromMoneyMasterToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Box Culvert', url: 'https://www.betonjayareadymix.com/p/box-culvert.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingBoxCulvertFromMoneyMasterToChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingBoxCulvertFromMoneyMasterToChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Box Culvert', url: 'https://www.betonjayareadymix.com/p/box-culvert.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingHargaBoxCulvertFromMoneyPageToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingHargaBoxCulvertFromMoneyPageToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Box Culvert', url: 'https://www.betonjayareadymix.com/p/box-culvert.html' },
                { name: 'Harga Box Culvert Beton Precast', url: 'https://www.betonjayareadymix.com/2021/04/harga-box-culvert-beton-precast.html'}
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingHargaBoxCulvertFromMoneyPageToChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingHargaBoxCulvertFromMoneyPageToChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'Box Culvert', url: 'https://www.betonjayareadymix.com/p/box-culvert.html' },
                { name: 'Harga Box Culvert Beton Precast', url: 'https://www.betonjayareadymix.com/2021/04/harga-box-culvert-beton-precast.html'}
            ],
            'PRODUK_KONSTRUKSI'
        );
    }

    // ───────────────────────────────────────────────────────
    // [BLOK 6] U DITCH
    // ───────────────────────────────────────────────────────
  if (urlMappingUDitchFromMoneyMasterToMoneyPage[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingUDitchFromMoneyMasterToMoneyPage,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'U Ditch', url: 'https://www.betonjayareadymix.com/p/u-ditch.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingUDitchFromMoneyMasterToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingUDitchFromMoneyMasterToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'U Ditch', url: 'https://www.betonjayareadymix.com/p/u-ditch.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingUDitchFromMoneyMasterToChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingUDitchFromMoneyMasterToChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'U Ditch', url: 'https://www.betonjayareadymix.com/p/u-ditch.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
    if (urlMappingHargaUDitchFromMoneyPageToVariant[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingHargaUDitchFromMoneyPageToVariant,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'U Ditch', url: 'https://www.betonjayareadymix.com/p/u-ditch.html' },
                { name: 'Harga U Ditch', url: 'https://www.betonjayareadymix.com/2021/04/harga-u-ditch.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
  if (urlMappingHargaUDitchFromMoneyPageToChild[cleanUrlProdukSaluranKons]) {
        generateBreadcrumbShared(
            urlMappingHargaUDitchFromMoneyPageToChild,
            cleanUrlProdukSaluranKons,
            [
                { name: 'Produk Konstruksi', url: 'https://www.betonjayareadymix.com/p/produk-konstruksi.html' },
                { name: 'Daftar Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/daftar-produk-saluran-drainase.html' },
                { name: 'Perbandingan Produk Saluran Drainase', url: 'https://www.betonjayareadymix.com/p/perbandingan-produk-saluran-drainase.html' },
                { name: 'U Ditch', url: 'https://www.betonjayareadymix.com/p/u-ditch.html' },
                { name: 'Harga U Ditch', url: 'https://www.betonjayareadymix.com/2021/04/harga-u-ditch.html' }
            ],
            'PRODUK_KONSTRUKSI'
        );
    }
  
  
//akhir tag initProdukSaluranPost
}
// ═══════════════════════════════════════════════════════════
// [BAGIAN 4] AUTO-INIT
// ═══════════════════════════════════════════════════════════

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProdukSaluranPost);
} else {
    initProdukSaluranPost();
}
