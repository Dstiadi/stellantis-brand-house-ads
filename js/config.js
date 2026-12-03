/**
 * ============================================================================
 * KONFIGURASI UTAMA - STELLANTIS BRAND HOUSE (INDOMOBIL GROUP)
 * PT. Wahana Wirawan Palembang — Freedom of Mobility for Everyone
 * ============================================================================
 */

window.SITE_CONFIG = {
  // 1. IDENTITAS BRAND HOUSE & PERUSAHAAN RESMI (SESUAI BROSUR)
  business: {
    brandName: "Stellantis Brand House",
    subBrandTagline: "JEEP • CITROËN • LEAPMOTOR",
    legalEntity: "PT. Wahana Wirawan Palembang (Indomobil Group)",
    motto: "Freedom of Mobility for Everyone",
    address: "Showroom Citroën Palembang / Stellantis Brand House, Palembang, Sumatera Selatan",
    operationalHours: "Senin - Sabtu: 08.30 - 17.00 WIB | Minggu: By Appointment",
    email: "sales@stellantispalembang.id",
    cityArea: "Palembang, Sumatera Selatan & Seluruh Indonesia",
    promoDeadlineText: "PT. Wahana Wirawan Palembang (Indomobil Group) • Freedom of Mobility for Everyone"
  },

  // 2. PROFIL SALES CONSULTANT (ISI SESUAI KARTU NAMA SALES ANDA)
  salesConsultant: {
    name: "Nama Sales Anda",
    role: "Sales Consultant — PT. Wahana Wirawan Palembang",
    branch: "Stellantis Brand House (Indomobil Group)",
    badge: "Authorized Sales Advisor",
    experienceText: "Melayani Cash & Kredit, Trade In, Garansi Baterai Seumur Hidup*, Free Service & Part*"
  },

  // 3. KONTAK KONVERSI (TELEPON & WHATSAPP SALES)
  contact: {
    // Ganti dengan nomor WhatsApp aktif Anda (format 628..., tanpa '+' dan spasi)
    whatsappNumber: "6281234567890",
    phoneDisplay: "0812-3456-7890",
    phoneHref: "+6281234567890",
    defaultWaMessage: "Halo Sales Stellantis Brand House Palembang, saya melihat brosur/iklan Jeep, Citroën & Leapmotor. Boleh minta info promo & simulasi kreditnya?"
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

  // 6. HIGHLIGHT VIDEO SHOWCASE (Bisa pakai 'reel', 'mp4', atau 'youtube')
  videoHighlights: [
    {
      id: "hl-rubicon",
      brand: "JEEP",
      title: "Jeep (4 Doors, 2 Doors, Gladiator) — Mulai Rp 2.471.000.000",
      description: "Tonton unit display Jeep Wrangler Rubicon di showroom kami. Ikon 4x4 tangguh dengan layanan resmi Indomobil Group.",
      duration: "01:15",
      videoType: "reel",
      videoUrl: "",
      posterImage: "assets/images/jeep-rubicon-showroom.jpg",
      carId: "jeep-wrangler-rubicon",
      frames: [
        { image: "assets/images/jeep-rubicon-showroom.jpg", caption: "Jeep Wrangler Rubicon — Ready Display di Showroom" },
        { image: "assets/images/jeep-rubicon-angle.jpg", caption: "Tersedia Varian 4 Doors, 2 Doors & Gladiator — Rp 2.471.000.000" },
        { image: "assets/images/brosur-stellantis-palembang.jpg", caption: "Penawaran Resmi PT. Wahana Wirawan Palembang (Indomobil Group)" }
      ]
    },
    {
      id: "hl-ec3",
      brand: "CITROËN",
      title: "Citroën Ë-C3 & C3 Aircross — Mulai Rp 245.000.000",
      description: "Citroën Ë-C3 (Rp 245 Jt) dengan range 320 km & DC Fast Charging, serta C3 Aircross 7-Seater (Rp 308,9 Jt).",
      duration: "01:05",
      videoType: "reel",
      videoUrl: "",
      posterImage: "assets/images/citroen-ec3-range.jpg",
      carId: "citroen-ec3",
      frames: [
        { image: "assets/images/citroen-ec3-range.jpg", caption: "Citroën Ë-C3 All Electric — Harga Rp 245.000.000 (Range 320 km)" },
        { image: "assets/images/citroen-ec3-front.jpg", caption: "Gratis Home Charging & Portable Charger + Garansi Baterai*" },
        { image: "assets/images/citroen-ec3-interior.jpg", caption: "Port DC Fast Charging CCS-2 & Kabin Nyaman Khas Prancis" },
        { image: "assets/images/showroom-overview.jpg", caption: "Citroën C3 Aircross Rp 308.900.000 — Promo DP 20Jt-an" }
      ]
    },
    {
      id: "hl-leapmotor",
      brand: "LEAPMOTOR",
      title: "Leapmotor B10 (Rp 490 Jt) & C10 (Rp 509 Jt) — Smart Electric SUV",
      description: "Lini SUV listrik pintar terbaru di Stellantis Brand House dengan Garansi Baterai Seumur Hidup* dan Free Service & Part*.",
      duration: "00:55",
      videoType: "reel",
      videoUrl: "",
      posterImage: "assets/images/showroom-exterior.jpg",
      carId: "leapmotor-b10",
      frames: [
        { image: "assets/images/brosur-stellantis-palembang.jpg", caption: "Leapmotor B10 (Rp 490 Jt) & Leapmotor C10 (Rp 509 Jt)" },
        { image: "assets/images/car-ev.svg", caption: "Garansi Baterai Seumur Hidup* & Free Service & Part*" },
        { image: "assets/images/showroom-exterior.jpg", caption: "Didukung Resmi PT. Wahana Wirawan Palembang — Indomobil Group" }
      ]
    }
  ],

  // 7. KATALOG PRODUK RESMI SESUAI BROSUR (5 MODEL)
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
        "Free Service & Part* (Syarat & Ketentuan Berlaku)",
        "Terima Trade In Mobil Lama",
        "Tersedia Pembelian Cash & Kredit"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "01:15",
        title: "Video Unit Jeep Wrangler Rubicon (4 Doors / 2 Doors / Gladiator)",
        frames: [
          { image: "assets/images/jeep-rubicon-showroom.jpg", caption: "Jeep Wrangler Rubicon — Unit Showroom Palembang" },
          { image: "assets/images/jeep-rubicon-angle.jpg", caption: "Harga Mulai Rp 2.471.000.000 • Ready Konsultasi Sales" },
          { image: "assets/images/brosur-stellantis-palembang.jpg", caption: "Brosur Resmi Stellantis Brand House — Indomobil Group" }
        ]
      }
    },
    {
      id: "citroen-ec3",
      name: "Citroën Ë-C3 All Electric",
      category: "citroen",
      categoryLabel: "CITROËN",
      badge: "Rp 245 Jt • Best EV Value",
      otrPrice: 245000000,
      dpStart: 36750000,
      monthlyStart: 4550000,
      transmission: "Automatic EV",
      seats: "5 Penumpang",
      fuel: "100% Listrik (320 km)",
      image: "assets/images/citroen-ec3-front.jpg",
      highlights: [
        "Garansi Baterai Seumur Hidup* & Free Service & Part*",
        "DC Fast Charging CCS-2 + Bonus Charger*",
        "Terima Trade In • Cash & Kredit"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "01:05",
        title: "Video Walkaround Citroën Ë-C3 All Electric",
        frames: [
          { image: "assets/images/citroen-ec3-range.jpg", caption: "Citroën Ë-C3 — Range 320 Km • Harga Rp 245.000.000" },
          { image: "assets/images/citroen-ec3-front.jpg", caption: "Tampilan Modern & Suspensi Nyaman Khas Citroën" },
          { image: "assets/images/citroen-ec3-interior.jpg", caption: "Kabin Luas + Port DC Fast Charging CCS-2" },
          { image: "assets/images/citroen-ec3-expo.jpg", caption: "Promo Gratis Home Charging & Portable Charger*" }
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
      image: "assets/images/showroom-overview.jpg",
      highlights: [
        "Free Service & Part* Resmi Indomobil Group",
        "Kabin 7 Penumpang + Promo DP Ringan",
        "Terima Trade In • Cash & Kredit"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "00:50",
        title: "Video Showroom Citroën C3 Aircross SUV",
        frames: [
          { image: "assets/images/showroom-overview.jpg", caption: "Citroën C3 Aircross — Rp 308.900.000 (Promo DP 20Jt-an)" },
          { image: "assets/images/showroom-exterior.jpg", caption: "Showroom Resmi Citroën Palembang — Stellantis Brand House" }
        ]
      }
    },
    {
      id: "leapmotor-b10",
      name: "Leapmotor B10 Electric SUV",
      category: "leapmotor",
      categoryLabel: "LEAPMOTOR",
      badge: "Rp 490 Jt • New Smart EV",
      otrPrice: 490000000,
      dpStart: 73500000,
      monthlyStart: 9100000,
      transmission: "Single Speed EV",
      seats: "5 Penumpang",
      fuel: "100% Listrik",
      image: "assets/images/car-ev.svg",
      highlights: [
        "Garansi Baterai Seumur Hidup* & Free Service & Part*",
        "SUV Listrik Compact Cerdas Generasi Terbaru",
        "Terima Trade In • Cash & Kredit"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "00:55",
        title: "Video Preview Leapmotor B10 Electric SUV",
        frames: [
          { image: "assets/images/brosur-stellantis-palembang.jpg", caption: "Leapmotor B10 — Harga Rp 490.000.000" },
          { image: "assets/images/car-ev.svg", caption: "Garansi Baterai Seumur Hidup* & Layanan Indomobil Group" }
        ]
      }
    },
    {
      id: "leapmotor-c10",
      name: "Leapmotor C10 Flagship EV SUV",
      category: "leapmotor",
      categoryLabel: "LEAPMOTOR",
      badge: "Rp 509 Jt • Flagship EV",
      otrPrice: 509000000,
      dpStart: 76350000,
      monthlyStart: 9450000,
      transmission: "Single Speed EV",
      seats: "5 Penumpang",
      fuel: "100% Listrik",
      image: "assets/images/car-ev.svg",
      highlights: [
        "Garansi Baterai Seumur Hidup* & Free Service & Part*",
        "Teknologi Baterai Cell-to-Chassis & Fitur ADAS",
        "Terima Trade In • Cash & Kredit"
      ],
      video: {
        videoType: "reel",
        videoUrl: "",
        duration: "00:55",
        title: "Video Preview Leapmotor C10 Flagship EV",
        frames: [
          { image: "assets/images/brosur-stellantis-palembang.jpg", caption: "Leapmotor C10 — Harga Rp 509.000.000" },
          { image: "assets/images/showroom-exterior.jpg", caption: "Didukung Resmi PT. Wahana Wirawan Palembang" }
        ]
      }
    }
  ]
};
