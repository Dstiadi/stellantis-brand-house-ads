/**
 * ============================================================================
 * KONFIGURASI UTAMA - INDOMOBIL STELLANTIS PALEMBANG
 * PT. Wahana Wirawan Palembang (Indomobil Group)
 * Jl. Demang Lebar Daun No.24, Depan RS. Siti Khodijah, Palembang
 * ============================================================================
 */

window.SITE_CONFIG = {
  // 1. IDENTITAS BRAND HOUSE & PERUSAHAAN RESMI
  business: {
    brandName: "Indomobil Stellantis",
    subBrandTagline: "JEEP • CITROËN • LEAPMOTOR",
    legalEntity: "PT. Wahana Wirawan Palembang (Indomobil Group)",
    motto: "Freedom of Mobility for Everyone",
    address: "Jl. Demang Lebar Daun No.24, Depan RS. Siti Khodijah, Palembang",
    operationalHours: "Senin - Sabtu: 08.30 - 17.00 WIB | Minggu: By Appointment",
    email: "sales@stellantispalembang.id",
    cityArea: "Palembang, Sumatera Selatan & Seluruh Indonesia",
    promoDeadlineText: "Angsuran Ringan & Murah • Program 2x BAYAR • Indomobil Stellantis Palembang"
  },

  // 2. PROFIL SALES CONSULTANT
  salesConsultant: {
    name: "Nama Sales Anda",
    role: "Sales Consultant — Indomobil Stellantis Palembang",
    branch: "PT. Wahana Wirawan Palembang (Indomobil Group)",
    badge: "Authorized Sales Advisor",
    experienceText: "Angsuran Ringan & Murah • Program 2x Bayar • Trade In • Cash & Kredit"
  },

  // 3. KONTAK KONVERSI (TELEPON & WHATSAPP SALES)
  contact: {
    whatsappNumber: "6281234567890",
    phoneDisplay: "0812-3456-7890",
    phoneHref: "+6281234567890",
    defaultWaMessage: "Halo Sales Indomobil Stellantis Palembang (Jl. Demang Lebar Daun No.24), saya melihat brosur Jeep / Citroën / Leapmotor. Boleh minta info promo Angsuran Ringan & Program 2x Bayarnya?"
  },

  // 4. GOOGLE ADS & ANALYTICS TRACKING IDs
  tracking: {
    gtmId: "GTM-XXXXXXX",
    googleAdsId: "AW-XXXXXXXXX",
    conversionLabelLead: "AbCdEfGhIjKlMnOpQrSt",
    conversionLabelWhatsApp: "UvWxYz1234567890AbCd",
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

  // 6. HIGHLIGHT VIDEO SHOWCASE
  videoHighlights: [
    {
      id: "hl-leapmotor-c10",
      brand: "LEAPMOTOR C10",
      title: "Video Unit Leapmotor C10 — Range 503 Km (Rp 628.000.000)",
      description: "Tonton video asli Leapmotor C10 Flagship EV SUV. Dilengkapi Garansi Baterai Seumur Hidup*, Free Service & Part*, serta Program 2x Bayar.",
      duration: "Video Asli",
      videoType: "mp4",
      videoUrl: "assets/videos/leapmotor-c10.mp4",
      posterImage: "assets/images/leapmotor-c10-1.jpeg",
      carId: "leapmotor-c10"
    },
    {
      id: "hl-rubicon",
      brand: "JEEP",
      title: "Jeep (4 Doors, 2 Doors, Gladiator) — Rp 2.471.000.000",
      description: "Walkaround Jeep Wrangler Rubicon unit display di showroom Indomobil Stellantis Palembang. Siap Cash, Kredit & Trade In.",
      duration: "01:15",
      videoType: "reel",
      videoUrl: "",
      posterImage: "assets/images/jeep-rubicon-showroom.jpg",
      carId: "jeep-wrangler-rubicon",
      frames: [
        { image: "assets/images/jeep-rubicon-showroom.jpg", caption: "Jeep Wrangler Rubicon — Ready Display Showroom Palembang" },
        { image: "assets/images/jeep-rubicon-angle.jpg", caption: "Jeep 4 Doors, 2 Doors, Gladiator — Rp 2.471.000.000" },
        { image: "assets/images/brosur-stellantis-palembang.jpg", caption: "Indomobil Stellantis — Jl. Demang Lebar Daun No.24 Palembang" }
      ]
    },
    {
      id: "hl-c3-aircross",
      brand: "CITROËN",
      title: "Citroën C3 Aircross (Rp 308,9 Jt) & Ë-C3 320 Km (Rp 245 Jt)",
      description: "Foto detail unit Citroën C3 Aircross 7-Seater dan Citroën Ë-C3 Electric dengan program Angsuran Ringan & Murah.",
      duration: "01:10",
      videoType: "reel",
      videoUrl: "",
      posterImage: "assets/images/c3-aircross-1.jpeg",
      carId: "citroen-c3-aircross",
      frames: [
        { image: "assets/images/c3-aircross-1.jpeg", caption: "Citroën C3 Aircross — Rp 308.900.000 (SUV 7 Penumpang)" },
        { image: "assets/images/c3-aircross-2.jpeg", caption: "Desain Eksterior Tangguh & Suspensi Nyaman Khas Citroën" },
        { image: "assets/images/c3-aircross-3.jpeg", caption: "Detail Unit Citroën C3 Aircross — Siap Test Drive" },
        { image: "assets/images/citroen-ec3-range.jpg", caption: "Citroën Ë-C3 Electric — Range 320 Km • Rp 245.000.000" }
      ]
    },
    {
      id: "hl-leapmotor-b10",
      brand: "LEAPMOTOR B10",
      title: "Leapmotor B10 — Jarak Tempuh 516 Km (Rp 509.000.000)",
      description: "Lihat tampilan detail Leapmotor B10 dengan jarak tempuh terjauh 516 km, Garansi Baterai Seumur Hidup*, dan Free Service & Part*.",
      duration: "00:55",
      videoType: "reel",
      videoUrl: "",
      posterImage: "assets/images/leapmotor-b10-1.jpeg",
      carId: "leapmotor-b10",
      frames: [
        { image: "assets/images/leapmotor-b10-1.jpeg", caption: "Leapmotor B10 — Jarak Tempuh 516 Km • Rp 509.000.000" },
        { image: "assets/images/leapmotor-b10-2.jpeg", caption: "Garansi Baterai Seumur Hidup* & Program 2x Bayar" }
      ]
    }
  ],

  // 7. KATALOG 5 PRODUK RESMI (FOTO & HARGA SESUAI BROSUR + FOLDER D:\Job)
  cars: [
    {
      id: "jeep-wrangler-rubicon",
      name: "Jeep (4 Doors, 2 Doors, Gladiator)",
      category: "jeep",
      categoryLabel: "JEEP",
      badge: "Ready Showroom • 4x4 Legend",
      otrPrice: 2471000000,
      dpStart: 494200000,
      monthlyStart: 46200000,
      transmission: "8-Speed AT 4x4",
      seats: "4 / 2 Doors & Gladiator",
      fuel: "2.0L Turbo 4x4",
      image: "assets/images/jeep-rubicon-showroom.jpg",
      highlights: [
        "Free Service & Part* (S&K Berlaku)",
        "Angsuran Ringan & Program 2x Bayar",
        "Terima Trade In • Cash & Kredit"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "01:15",
        title: "Video Unit Jeep (4 Doors, 2 Doors, Gladiator)",
        frames: [
          { image: "assets/images/jeep-rubicon-showroom.jpg", caption: "Jeep Wrangler Rubicon — Unit Showroom Palembang" },
          { image: "assets/images/jeep-rubicon-angle.jpg", caption: "Harga Rp 2.471.000.000 • Indomobil Stellantis" },
          { image: "assets/images/brosur-stellantis-palembang.jpg", caption: "Brosur Resmi PT. Wahana Wirawan Palembang" }
        ]
      }
    },
    {
      id: "citroen-ec3",
      name: "Citroën Ë-C3 All Electric",
      category: "citroen",
      categoryLabel: "CITROËN",
      badge: "Range 320 km • Rp 245 Jt",
      otrPrice: 245000000,
      dpStart: 36750000,
      monthlyStart: 4550000,
      transmission: "Automatic EV",
      seats: "5 Penumpang",
      fuel: "Listrik (320 km)",
      image: "assets/images/citroen-ec3-front.jpg",
      highlights: [
        "Jarak Tempuh 320 Km • Garansi Baterai Seumur Hidup*",
        "Free Service & Part* + DC Fast Charging CCS-2",
        "Angsuran Ringan & Program 2x Bayar"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "01:05",
        title: "Video Walkaround Citroën Ë-C3 (320 km)",
        frames: [
          { image: "assets/images/citroen-ec3-range.jpg", caption: "Citroën Ë-C3 — Jarak Tempuh 320 km • Rp 245.000.000" },
          { image: "assets/images/citroen-ec3-front.jpg", caption: "Desain Stylish & Suspensi Nyaman Khas Prancis" },
          { image: "assets/images/citroen-ec3-interior.jpg", caption: "Kabin Nyaman + Port Fast Charging CCS-2" }
        ]
      }
    },
    {
      id: "citroen-c3-aircross",
      name: "Citroën C3 Aircross SUV",
      category: "citroen",
      categoryLabel: "CITROËN",
      badge: "Rp 308,9 Jt • SUV 7-Seater",
      otrPrice: 308900000,
      dpStart: 25000000,
      monthlyStart: 5800000,
      transmission: "6-Speed Automatic",
      seats: "7 Penumpang",
      fuel: "1.2L PureTech Turbo",
      image: "assets/images/c3-aircross-1.jpeg",
      highlights: [
        "Free Service & Part* Resmi Indomobil Group",
        "Angsuran Ringan & Murah • Program 2x Bayar",
        "Terima Trade In • Cash & Kredit"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "00:55",
        title: "Video Unit Citroën C3 Aircross SUV",
        frames: [
          { image: "assets/images/c3-aircross-1.jpeg", caption: "Citroën C3 Aircross — Rp 308.900.000" },
          { image: "assets/images/c3-aircross-2.jpeg", caption: "SUV 7-Seater Nyaman untuk Keluarga" },
          { image: "assets/images/c3-aircross-3.jpeg", caption: "Unit Ready di Indomobil Stellantis Palembang" },
          { image: "assets/images/c3-aircross-4.jpeg", caption: "Program Angsuran Ringan & 2x Bayar" }
        ]
      }
    },
    {
      id: "leapmotor-b10",
      name: "Leapmotor B10 Electric SUV",
      category: "leapmotor",
      categoryLabel: "LEAPMOTOR",
      badge: "Range 516 km • Rp 509 Jt",
      otrPrice: 509000000,
      dpStart: 76350000,
      monthlyStart: 9450000,
      transmission: "Single Speed EV",
      seats: "5 Penumpang",
      fuel: "Listrik (516 km)",
      image: "assets/images/leapmotor-b10-1.jpeg",
      highlights: [
        "Jarak Tempuh 516 Km • Garansi Baterai Seumur Hidup*",
        "Free Service & Part* Resmi Indomobil Group",
        "Angsuran Ringan & Program 2x Bayar"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "00:50",
        title: "Video Unit Leapmotor B10 (Range 516 km)",
        frames: [
          { image: "assets/images/leapmotor-b10-1.jpeg", caption: "Leapmotor B10 — Jarak Tempuh 516 Km • Rp 509.000.000" },
          { image: "assets/images/leapmotor-b10-2.jpeg", caption: "Garansi Baterai Seumur Hidup* & Free Service & Part*" }
        ]
      }
    },
    {
      id: "leapmotor-c10",
      name: "Leapmotor C10 Flagship EV SUV",
      category: "leapmotor",
      categoryLabel: "LEAPMOTOR",
      badge: "Range 503 km • Rp 628 Jt",
      otrPrice: 628000000,
      dpStart: 94200000,
      monthlyStart: 11650000,
      transmission: "Single Speed EV",
      seats: "5 Penumpang",
      fuel: "Listrik (503 km)",
      image: "assets/images/leapmotor-c10-1.jpeg",
      highlights: [
        "Jarak Tempuh 503 Km • Garansi Baterai Seumur Hidup*",
        "Free Service & Part* • Video Asli Unit Tersedia",
        "Angsuran Ringan & Program 2x Bayar"
      ],
      video: {
        videoType: "mp4",
        videoUrl: "assets/videos/leapmotor-c10.mp4",
        duration: "Video MP4",
        title: "Video Asli Unit Leapmotor C10 (Range 503 km)"
      }
    }
  ]
};
