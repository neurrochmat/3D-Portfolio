import {
  ArenaConnect,
  DiaraTimeschool,
  DiaraTimeschool1,
  DiaraTimeschool2,
  MarketplaceHandycraft,
  Sirkular,
  SmartVillage,
  WasteDetector,
  SmartIrrigationPlaceholder,
  PlantDiseasePlaceholder,
  portfolio,
  about,
  achievements,
  testimonials,
  project,
  skills,
  contact,
  logo,
  github,
  menu,
  close,
  ideas,
  concepts,
  designs,
  code,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "achievement",
    title: "Achievement",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const achievementsData = [
  {
    title: ["Oracle Academy"],
    company_name: "Oracle Academy",
    icon: concepts, // Use beautiful concepts svg icon as badge
    iconBg: "#383E56",
    date: "2024 - 2025",
    points: [
      "Database Programming with SQL Certificate",
      "Database Design Certificate",
    ],
    credential: [
      "https://academy.oracle.com/",
      "https://academy.oracle.com/",
    ],
  },
  {
    title: ["Dicoding Indonesia - Front-End & Web"],
    company_name: "Dicoding Indonesia",
    icon: code, // Use code svg icon as badge
    iconBg: "#E6DEDD",
    date: "2024 - 2025",
    points: [
      "Belajar Dasar Pemrograman Web",
      "Belajar Dasar Pemrograman JavaScript",
      "Belajar Membuat Front-End Web untuk Pemula",
      "Belajar Dasar Structured Query Language (SQL)",
    ],
    credential: [
      "https://www.dicoding.com/",
      "https://www.dicoding.com/",
      "https://www.dicoding.com/",
      "https://www.dicoding.com/",
    ],
  },
  {
    title: ["Dicoding Indonesia - Back-End"],
    company_name: "Dicoding Indonesia",
    icon: ideas, // Use ideas svg icon as badge
    iconBg: "#111522",
    date: "2025",
    points: [
      "Belajar Membuat Aplikasi Back-End Pemula dengan JavaScript",
      "Membangun REST API sederhana dengan integrasi Postman & Hapi.js",
    ],
    credential: [
      "https://www.dicoding.com/",
      "https://www.dicoding.com/",
    ],
  },
];

const testimonialsData = [
  {
    testimonial:
      "Saya sangat terkesan dengan dedikasi Nur Rahmat dalam mengembangkan modul Smart Village Ecosystem. Hasil kerjanya rapi dan andal.",
    name: "Citiasia Intern",
    designation: "Project Manager",
    company: "PT Citiasia International",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    testimonial:
      "Nur Rahmat adalah developer yang cepat belajar dan memiliki kemampuan integrasi REST API dan payment gateway yang luar biasa.",
    name: "Violet Global",
    designation: "Lead Developer",
    company: "PT Violet Global Indonesia",
    image: "https://randomuser.me/api/portraits/men/44.jpg",
  },
];

const projects = [
  {
    name: "Handycraft Marketplace",
    description:
      "Platform e-commerce multi-vendor premium untuk pengrajin handycraft dan IKM, dibangun dengan arsitektur decoupled Laravel 13 API + Next.js 16 frontend.",
    tags: [
      {
        name: "Laravel 13 API",
        color: "ruby-text-gradient",
      },
      {
        name: "Next.js 16",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "violet-text-gradient",
      },
      {
        name: "Xendit",
        color: "pink-text-gradient",
      },
      {
        name: "Redis",
        color: "orange-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "green-text-gradient",
      },
    ],
    image: MarketplaceHandycraft,
    images: [MarketplaceHandycraft],
    source_code_link: "https://github.com/neurrochmat/marketplace-handycraft",
    live_demo_link: "https://www.sentrakriya.app/",
    metrics: {
      stars: 12,
      forks: 3,
      views: "230",
    },
    features: [
      "Implementasi hybrid token auth (Laravel Sanctum + HttpOnly Cookie) dengan Axios interceptor otomatis.",
      "Integrasi Xendit (Invoice, Webhook, Disbursement) dan RajaOngkir dengan Redis caching.",
      "Sistem escrow wallet dengan auto-release setelah konfirmasi pembeli.",
      "Real-time WebSocket dengan Laravel Reverb, admin panel Filament v3 + 2FA, deploy ke Microsoft Azure VM.",
    ],
  },
  {
    name: "Smart Village Ecosystem",
    description:
      "Platform digitalisasi desa dengan website profil desa, dashboard pemerintah daerah, dan aplikasi mobile komunitas untuk warga desa.",
    tags: [
      {
        name: "Laravel",
        color: "ruby-text-gradient",
      },
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "PHP",
        color: "orange-text-gradient",
      },
      {
        name: "JavaScript",
        color: "violet-text-gradient",
      },
      {
        name: "Leaflet JS",
        color: "green-text-gradient",
      },
      {
        name: "MySQL",
        color: "pink-text-gradient",
      },
    ],
    image: SmartVillage,
    images: [SmartVillage],
    source_code_link: "https://github.com/neurrochmat",
    live_demo_link: "http://smart-village-web.citiasiainc.id",
    metrics: {
      stars: 8,
      forks: 1,
      views: "120",
    },
    features: [
      "Pengembangan REST API dan modul admin untuk pengelolaan data desa secara real-time.",
      "Membangun tiga komponen utama: website profil desa, dashboard pemerintah daerah, dan mobile app warga.",
    ],
  },
  {
    name: "Sirkular App",
    description:
      "Platform pengelolaan sampah yang menghubungkan pengepul dan warga melalui web panel admin dan aplikasi mobile untuk mempermudah transaksi daur ulang sampah.",
    tags: [
      {
        name: "Laravel",
        color: "ruby-text-gradient",
      },
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Dart",
        color: "violet-text-gradient",
      },
      {
        name: "Midtrans Snap",
        color: "pink-text-gradient",
      },
      {
        name: "RESTful API",
        color: "orange-text-gradient",
      },
    ],
    image: Sirkular,
    images: [Sirkular],
    source_code_link: "https://github.com/neurrochmat",
    live_demo_link: "http://smart-environment-mobile.citiasiainc.id",
    metrics: {
      stars: 7,
      forks: 2,
      views: "95",
    },
    features: [
      "Integrasi Midtrans Snap untuk transaksi pembayaran antara warga dan pengepul.",
      "Pengembangan REST API dan modul admin untuk manajemen area, collector, dan artikel.",
    ],
  },
  {
    name: "Diara TimeSchool",
    description:
      "Aplikasi web manajemen presensi siswa, poin prestasi, dan pelanggaran, dikerjakan secara kolaboratif sebagai proyek PBL di Politeknik Negeri Semarang.",
    tags: [
      {
        name: "Laravel 11",
        color: "ruby-text-gradient",
      },
      {
        name: "PHP",
        color: "orange-text-gradient",
      },
      {
        name: "JavaScript",
        color: "blue-text-gradient",
      },
      {
        name: "MySQL",
        color: "violet-text-gradient",
      },
      {
        name: "Docker",
        color: "pink-text-gradient",
      },
    ],
    image: DiaraTimeschool,
    images: [DiaraTimeschool, DiaraTimeschool1, DiaraTimeschool2],
    source_code_link: "https://github.com/iammburg/presensi-pbl",
    live_demo_link: "https://github.com/iammburg/presensi-pbl",
    metrics: {
      stars: 15,
      forks: 4,
      views: "180",
    },
    features: [
      "Kontributor pengembangan modul manajemen data siswa dan sistem poin prestasi/pelanggaran.",
      "Containerisasi aplikasi menggunakan Docker untuk konsistensi lingkungan development dan produksi.",
    ],
  },
  {
    name: "Waste Detector App",
    description:
      "Aplikasi Android klasifikasi sampah organik dan anorganik secara real-time menggunakan kecerdasan buatan (AI) berbasis TensorFlow Lite dengan mode offline.",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Dart",
        color: "violet-text-gradient",
      },
      {
        name: "Python",
        color: "orange-text-gradient",
      },
      {
        name: "TensorFlow",
        color: "pink-text-gradient",
      },
      {
        name: "TFLite",
        color: "ruby-text-gradient",
      },
    ],
    image: WasteDetector,
    images: [WasteDetector],
    source_code_link: "https://github.com/neurrochmat/waste-detector",
    live_demo_link: "https://github.com/neurrochmat/waste-detector",
    metrics: {
      stars: 20,
      forks: 5,
      views: "220",
    },
    features: [
      "Training model klasifikasi sampah dengan TensorFlow/Keras, diekspor ke TFLite untuk inferensi on-device.",
      "Aplikasi berjalan penuh secara offline tanpa koneksi internet sama sekali.",
    ],
  },
  /*
  {
    name: "Smart Irrigation System",
    description:
      "Sistem irigasi otomatis berbasis ESP32 dengan monitoring kelembapan tanah secara real-time dan kontrol pompa air via aplikasi mobile.",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "C++",
        color: "violet-text-gradient",
      },
      {
        name: "PlatformIO",
        color: "orange-text-gradient",
      },
      {
        name: "Firebase",
        color: "pink-text-gradient",
      },
      {
        name: "IoT",
        color: "green-text-gradient",
      },
      {
        name: "ESP32",
        color: "ruby-text-gradient",
      },
    ],
    image: SmartIrrigationPlaceholder,
    images: [SmartIrrigationPlaceholder],
    source_code_link: "https://github.com/neurrochmat/Smart_Irigation",
    live_demo_link: "https://youtu.be/6HXGanmEfS4",
    metrics: {
      stars: 18,
      forks: 3,
      views: "350",
    },
    features: [
      "Komunikasi real-time antara mikrokontroler ESP32 dan aplikasi mobile melalui Firebase Realtime Database.",
      "Dua mode operasi: otomatis (berdasarkan sensor kelembaban tanah) dan manual (dari aplikasi mobile).",
    ],
  },
  */
  {
    name: "ArenaConnect App",
    description:
      "Aplikasi mobile marketplace untuk pemesanan lapangan futsal dan badminton yang terhubung ke backend API terpisah secara dinamis.",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Dart",
        color: "violet-text-gradient",
      },
      {
        name: "REST API",
        color: "orange-text-gradient",
      },
      {
        name: "Laravel",
        color: "ruby-text-gradient",
      },
      {
        name: "MySQL",
        color: "pink-text-gradient",
      },
    ],
    image: ArenaConnect,
    images: [ArenaConnect],
    source_code_link: "https://github.com/neurrochmat/Arena-Connect",
    live_demo_link: "https://github.com/neurrochmat/Arena-Connect",
    metrics: {
      stars: 10,
      forks: 2,
      views: "140",
    },
    features: [
      "Pengembangan antarmuka pengguna (UI/UX) untuk booking lapangan futsal & badminton secara dinamis.",
      "Integrasi dengan REST API backend Arena-Connect-API untuk manajemen jadwal yang aman.",
    ],
  },
  /*
  {
    name: "Plant Disease Detection",
    description:
      "Sistem deteksi penyakit tanaman yang menggabungkan pipeline Machine Learning (ML) Python/TensorFlow dengan aplikasi mobile Flutter untuk inferensi on-device secara cepat.",
    tags: [
      {
        name: "Python",
        color: "orange-text-gradient",
      },
      {
        name: "TensorFlow",
        color: "pink-text-gradient",
      },
      {
        name: "Keras",
        color: "ruby-text-gradient",
      },
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Dart",
        color: "violet-text-gradient",
      },
    ],
    image: PlantDiseasePlaceholder,
    images: [PlantDiseasePlaceholder],
    source_code_link: "https://github.com/neurrochmat/plant-disease",
    live_demo_link: "https://github.com/neurrochmat/plant-disease",
    metrics: {
      stars: 22,
      forks: 6,
      views: "410",
    },
    features: [
      "Pipeline ML lengkap: EDA, training model, fine-tuning, dan evaluasi menggunakan confusion matrix.",
      "Aplikasi mobile Flutter untuk deteksi penyakit tanaman langsung menggunakan kamera smartphone secara offline.",
    ],
  },
  */
];

const words = [
  { text: "Ideas", imgPath: ideas, font: "Arial, sans-serif" },
  {
    text: "Concepts",
    imgPath: concepts,
    font: "'Courier New', Courier, monospace",
  },
  {
    text: "Designs",
    imgPath: designs,
    font: "'Times New Roman', Times, serif",
  },
  { text: "Code", imgPath: code, font: "'Fira Mono', monospace" },
  {
    text: "Ideas",
    imgPath: ideas,
    font: "'Comic Sans MS', cursive, sans-serif",
  },
  { text: "Concepts", imgPath: concepts, font: "'Roboto', sans-serif" },
  { text: "Designs", imgPath: designs, font: "'Georgia', serif" },
  { text: "Code", imgPath: code, font: "'Source Code Pro', monospace" },
];

export { achievementsData as achievements, projects, testimonialsData as testimonials, words };
