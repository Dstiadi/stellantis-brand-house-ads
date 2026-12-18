/**
 * ============================================================================
 * KONFIGURASI UTAMA - JEEP INDOMOBIL PALEMBANG
 * PT. Wahana Wirawan Palembang (Indomobil Group)
 * Jl. Demang Lebar Daun No.24, Depan RS. Siti Khodijah, Palembang
 * ============================================================================
 */

window.SITE_CONFIG = {
  // 1. IDENTITAS BRAND & PERUSAHAAN RESMI
  business: {
    brandName: "Jeep Indomobil Palembang",
    subBrandTagline: "PT. WAHANA WIRAWAN PALEMBANG • INDOMOBIL GROUP",
    legalEntity: "PT. Wahana Wirawan Palembang (Indomobil Group)",
    motto: "Freedom of Mobility for Everyone",
    address: "Jl. Demang Lebar Daun No.24, Depan RS. Siti Khodijah, Palembang",
    operationalHours: "Senin - Sabtu: 08.30 - 17.00 WIB | Minggu: By Appointment",
    email: "sales@jeepindomobilpalembang.id",
    cityArea: "Palembang, Sumatera Selatan & Seluruh Indonesia",
    promoDeadlineText: "Jeep Indomobil Palembang • Angsuran Ringan & Murah • Program 2x BAYAR"
  },

  // 2. PROFIL SALES HEAD
  salesConsultant: {
    name: "Feby Fiona",
    role: "Sales Head — Jeep Indomobil Palembang",
    branch: "PT. Wahana Wirawan Palembang (Indomobil Group)",
    badge: "Sales Head",
    experienceText: "Angsuran Ringan & Murah • Program 2x Bayar • Trade In • Cash & Kredit"
  },

  // 3. KONTAK KONVERSI (TELEPON & WHATSAPP SALES)
  contact: {
    whatsappNumber: "6282183991720",
    phoneDisplay: "0821-8399-1720",
    phoneHref: "+6282183991720",
    defaultWaMessage: "Halo Ibu Feby Fiona (Sales Head Jeep Indomobil Palembang - Jl. Demang Lebar Daun No.24), saya melihat penawaran Jeep di website. Boleh minta info pricelist, promo Angsuran Ringan & Program 2x Bayarnya?"
  },

  // 4. GOOGLE ADS & ANALYTICS TRACKING IDs
  tracking: {
    gtmId: "GTM-N5M3GB69",
    googleAdsId: "AW-XXXXXXXXX",
    conversionLabelLead: "AbCdEfGhIjKlMnOpQrSt",
    conversionLabelWhatsApp: "UvWxYz2183991720AbCd",
    conversionLabelPhone: "EfGhIjKlMnOpQrStUvWx",
    ga4MeasurementId: "G-XXXXXXXXXX",
    redirectThankYouUrl: "thank-you.html"
  },

  // 5. PARAMETER SIMULASI KREDIT DEFAULT
  creditDefaults: {
    annualInterestRatePercent: 4.5,
    adminAndInsurancePercent: 5.5,
    minDpPercent: 15,
    maxDpPercent: 50
  },

  // 6. HIGHLIGHT VIDEO SHOWCASE JEEP INDOMOBIL PALEMBANG
  videoHighlights: [
    {
      id: "hl-rubicon-4d",
      brand: "JEEP WRANGLER RUBICON 4-DOOR",
      title: "Walkaround Jeep Wrangler Rubicon 4-Door — Showroom Indomobil Palembang",
      description: "Lihat langsung tampilan eksterior ikonik, kabin luas 4-pintu, dan sistem penggerak 4x4 tangguh Jeep Wrangler Rubicon yang siap dipesan.",
      duration: "01:15",
      videoType: "reel",
      videoUrl: "",
      posterImage: "assets/images/jeep-rubicon-showroom.jpg",
      carId: "jeep-wrangler-4door",
      frames: [
        { image: "assets/images/jeep-rubicon-showroom.jpg", caption: "Jeep Wrangler Rubicon 4-Door — Ready Display Showroom Palembang" },
        { image: "assets/images/jeep-rubicon-angle.jpg", caption: "Desain Ikonik 4x4 • Harga Mulai Rp 2.471.000.000" },
        { image: "assets/images/brosur-stellantis-palembang.jpg", caption: "Penawaran Resmi Jeep Indomobil Palembang (Indomobil Group)" }
      ]
    },
    {
      id: "hl-rubicon-2d",
      brand: "JEEP WRANGLER 2-DOOR & GLADIATOR",
      title: "Jeep Wrangler 2-Door & Jeep Gladiator 4x4 — Ikon Off-Road Sejati",
      description: "Pilihan varian Jeep 2-Door yang lincah dan Jeep Gladiator double-cabin tangguh untuk kebutuhan hobi, ekspedisi, maupun gaya hidup.",
      duration: "01:05",
      videoType: "reel",
      videoUrl: "",
      posterImage: "assets/images/jeep-rubicon-angle.jpg",
      carId: "jeep-wrangler-2door",
      frames: [
        { image: "assets/images/jeep-rubicon-angle.jpg", caption: "Jeep Wrangler Rubicon — Ground Clearance Tinggi & Ban All-Terrain" },
        { image: "assets/images/showroom-overview.jpg", caption: "Tersedia di Showroom Indomobil Palembang • Siap Konsultasi" },
        { image: "assets/images/jeep-rubicon-showroom.jpg", caption: "Free Service & Part* • Program Angsuran Ringan & 2x Bayar" }
      ]
    },
    {
      id: "hl-showroom-palembang",
      brand: "SHOWROOM INDOMOBIL PALEMBANG",
      title: "Showroom Tour Jeep Indomobil Palembang — Jl. Demang Lebar Daun No.24",
      description: "Kunjungi showroom resmi PT. Wahana Wirawan Palembang di Jl. Demang Lebar Daun No.24 (Depan RS. Siti Khodijah) atau jadwalkan test drive bersama Ibu Feby Fiona.",
      duration: "00:55",
      videoType: "reel",
      videoUrl: "",
      posterImage: "assets/images/showroom-exterior.jpg",
      carId: "jeep-gladiator",
      frames: [
        { image: "assets/images/showroom-exterior.jpg", caption: "Fasad Resmi Showroom Indomobil Palembang (Depan RS. Siti Khodijah)" },
        { image: "assets/images/showroom-overview.jpg", caption: "Area Display Unit Showroom & Konsultasi Sales Head" },
        { image: "assets/images/jeep-rubicon-showroom.jpg", caption: "Layanan Cash, Kredit, Trade In & Test Drive Resmi" }
      ]
    }
  ],

  // 7. KATALOG UNIT RESMI JEEP INDOMOBIL PALEMBANG
  cars: [
    {
      id: "jeep-wrangler-4door",
      name: "Jeep Wrangler Rubicon 4-Door",
      category: "wrangler-4d",
      categoryLabel: "JEEP WRANGLER • 4 DOORS",
      badge: "Ready Showroom • Best Seller 4x4",
      otrPrice: 2471000000,
      dpStart: 494200000,
      monthlyStart: 46200000,
      transmission: "8-Speed AT 4x4",
      seats: "5 Penumpang (4-Door)",
      fuel: "2.0L Turbo (270 HP)",
      image: "assets/images/jeep-rubicon-showroom.jpg",
      highlights: [
        "Sistem 4x4 Rock-Trac Heavy Duty & Tru-Lok®",
        "Free Service & Part* Resmi Indomobil Group",
        "Angsuran Ringan, Program 2x Bayar & Trade In"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "01:15",
        title: "Video Unit Jeep Wrangler Rubicon 4-Door",
        frames: [
          { image: "assets/images/jeep-rubicon-showroom.jpg", caption: "Jeep Wrangler Rubicon 4-Door — Unit Display Palembang" },
          { image: "assets/images/jeep-rubicon-angle.jpg", caption: "Harga Mulai Rp 2.471.000.000 • Jeep Indomobil Palembang" },
          { image: "assets/images/showroom-overview.jpg", caption: "Konsultasi Resmi Bersama Sales Head Feby Fiona" }
        ]
      }
    },
    {
      id: "jeep-wrangler-2door",
      name: "Jeep Wrangler Rubicon 2-Door",
      category: "wrangler-2d",
      categoryLabel: "JEEP WRANGLER • 2 DOORS",
      badge: "Iconic 2-Door • 4x4 Legend",
      otrPrice: 2471000000,
      dpStart: 494200000,
      monthlyStart: 46200000,
      transmission: "8-Speed AT 4x4",
      seats: "4 Penumpang (2-Door)",
      fuel: "2.0L Turbo (270 HP)",
      image: "assets/images/jeep-rubicon-angle.jpg",
      highlights: [
        "Wheelbase Kompak Lincah untuk Medan Off-Road Ekstrem",
        "Free Service & Part* Resmi Indomobil Group",
        "Tersedia Pembelian Cash, Kredit & Trade In"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "01:05",
        title: "Video Unit Jeep Wrangler Rubicon 2-Door",
        frames: [
          { image: "assets/images/jeep-rubicon-angle.jpg", caption: "Jeep Wrangler 2-Door — Ikon Klasik Off-Road" },
          { image: "assets/images/jeep-rubicon-showroom.jpg", caption: "Atap & Pintu Modular Khas Wrangler" },
          { image: "assets/images/brosur-stellantis-palembang.jpg", caption: "Informasi Resmi Jeep Indomobil Palembang" }
        ]
      }
    },
    {
      id: "jeep-gladiator",
      name: "Jeep Gladiator Rubicon 4x4",
      category: "gladiator",
      categoryLabel: "JEEP GLADIATOR • DOUBLE CABIN",
      badge: "4x4 Utility & Lifestyle",
      otrPrice: 2471000000,
      dpStart: 494200000,
      monthlyStart: 46200000,
      transmission: "8-Speed AT 4x4",
      seats: "5 Penumpang + Bak",
      fuel: "4x4 Heavy Duty",
      image: "assets/images/showroom-overview.jpg",
      highlights: [
        "Kapasitas Angkut & Towing Tangguh Khas Jeep",
        "Free Service & Part* Resmi Indomobil Group",
        "Angsuran Ringan, Program 2x Bayar & Trade In"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "00:55",
        title: "Video Preview Jeep Gladiator — Indomobil Palembang",
        frames: [
          { image: "assets/images/showroom-exterior.jpg", caption: "Showroom Resmi Jeep Indomobil Palembang" },
          { image: "assets/images/showroom-overview.jpg", caption: "Lineup Jeep 4 Doors, 2 Doors & Gladiator" },
          { image: "assets/images/jeep-rubicon-showroom.jpg", caption: "Hubungi Feby Fiona (0821-8399-1720) untuk Ketersediaan Unit" }
        ]
      }
    }
  ]
};
