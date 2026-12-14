import type { ProjectData } from '@/types/portfolio';
import { siteConfig } from './siteConfig';

export const projectsData: ProjectData[] = [
  {
    slug: 'scholar-indo',
    route: '/projects/scholar-indo',
    categories: ['web'],
    name: {
      en: 'Scholar Indo Web Application',
      id: 'Aplikasi Web Scholar Indo',
    },
    shortDescription: {
      en: "A full-stack web application I independently developed to digitalize foreign language class management, student registration, and Scholar Indo's administration.",
      id: 'Aplikasi web full-stack yang saya kembangkan secara mandiri untuk mendigitalisasi pengelolaan kelas bahasa asing, pendaftaran peserta, dan administrasi Scholar Indo.',
    },
    period: {
      en: 'November 2025 – Present',
      id: 'November 2025 – Sekarang',
    },
    role: {
      en: 'Full-Stack Web Developer',
      id: 'Full-Stack Web Developer',
    },
    projectType: {
      en: 'Independent Project',
      id: 'Proyek Independen',
    },
    status: {
      en: 'In Development',
      id: 'Dalam Pengembangan',
    },
    thumbnail: '/projects/scholar-indo/beranda.png',
    thumbnailAlt: {
      en: 'Scholar Indo homepage showing class overview and navigation',
      id: 'Tampilan beranda aplikasi web Scholar Indo',
    },
    featured: true,
    techBadges: [
      'TypeScript',
      'React 18',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Hono',
      'SQLite',
      'Cloudflare D1',
      'Cloudflare Workers',
    ],
    overview: [
      {
        en: 'Scholar Indo is a community-based educational initiative providing free foreign language and skill classes for the public. The Scholar Indo web application was developed to digitalize class information delivery, participant registration, and administrative management.',
        id: 'Scholar Indo merupakan program pembelajaran bahasa asing dan keterampilan gratis bagi masyarakat. Website Scholar Indo dikembangkan untuk mendukung digitalisasi pengelolaan kelas, pendaftaran peserta, dan kegiatan administrasi organisasi.',
      },
      {
        en: 'The publicly deployed Cloudflare Workers demo focuses on the frontend experience with simulated registration, deposit, and admin workflows, while the broader architecture incorporates backend services with Express.js, Hono, SQLite, and Cloudflare D1.',
        id: 'Versi demonstrasi yang dideploy pada Cloudflare Workers berfokus pada pengalaman antarmuka pengguna dan simulasi dashboard admin, sedangkan pengembangan arsitektur sistem juga mencakup layanan backend menggunakan Express.js, Hono, SQLite, dan Cloudflare D1.',
      },
    ],
    problemStatement: [
      {
        en: 'Manual participant data recording and class coordination created repetitive administrative tasks.',
        id: 'Pengelolaan data peserta secara manual menimbulkan pekerjaan administratif yang berulang.',
      },
      {
        en: 'Prospective participants often found it difficult to understand registration steps from promotional posters alone, leading to repeated inquiries to administrators.',
        id: 'Calon peserta sering kesulitan memahami prosedur pendaftaran dari poster promosi sehingga memunculkan pertanyaan berulang kepada admin.',
      },
      {
        en: 'Class schedules, quotas, and volunteer instructor details were not yet centralized in a structured catalog.',
        id: 'Informasi jadwal, kuota, dan pengajar kelas belum terorganisasi dalam satu katalog terpusat.',
      },
    ],
    objectives: [
      {
        en: 'Provide a clear, structured public catalog for browsing available classes, schedules, quotas, and registration guides.',
        id: 'Menyediakan katalog publik yang terstruktur untuk menelusuri kelas, jadwal, kuota, dan panduan pendaftaran.',
      },
      {
        en: 'Streamline participant registration, feedback submission, and deposit confirmation workflows.',
        id: 'Menyederhanakan alur pendaftaran peserta, penyampaian umpan balik, serta pencatatan deposit kelas.',
      },
      {
        en: 'Equip administrators with a unified dashboard for managing classes, volunteers, quotas, approvals, and Excel exports.',
        id: 'Menyediakan dashboard admin terpadu untuk mengelola kelas, volunteer, kuota, persetujuan pendaftar, dan ekspor data Excel.',
      },
    ],
    solution: [
      {
        en: 'Built a dual-interface web application separating public learner views (Home, Class Catalog, Class Detail, Registration, FAQ, Feedback) from the Admin Dashboard.',
        id: 'Mengembangkan aplikasi web dengan pemisahan antarmuka publik (Beranda, Katalog Kelas, Detail Kelas, Pendaftaran, FAQ, Ulasan) dan Dashboard Administrator.',
      },
      {
        en: 'Implemented clean, minimal UI patterns with step-by-step registration guidance and client-side input validation to reduce confusion for first-time visitors.',
        id: 'Menerapkan desain antarmuka yang sederhana dengan panduan pendaftaran bertahap dan validasi masukan agar mudah digunakan oleh calon peserta.',
      },
    ],
    personalContribution: [
      {
        en: 'Defined project requirements and operational objectives through field observation and interviews with Scholar Indo administrators.',
        id: 'Menentukan kebutuhan fungsional dan tujuan pengembangan melalui observasi dan wawancara dengan pihak administrasi Scholar Indo.',
      },
      {
        en: 'Designed the user interface, information architecture, and responsive layouts across public and admin views.',
        id: 'Merancang antarmuka pengguna, struktur navigasi, dan tata letak responsif pada halaman publik maupun admin.',
      },
      {
        en: 'Implemented frontend components and integrated backend and database layers (Express.js, Hono, SQLite, Cloudflare D1).',
        id: 'Mengimplementasikan komponen frontend serta mengintegrasikan backend dan database (Express.js, Hono, SQLite, Cloudflare D1).',
      },
      {
        en: 'Conducted functional testing, usability evaluation (SUS), deployed the demo to Cloudflare Workers, and continued iterative improvements.',
        id: 'Melakukan pengujian fungsionalitas, evaluasi usability (SUS), deployment ke Cloudflare Workers, serta pengembangan berkelanjutan.',
      },
    ],
    personalContributionNote: {
      en: 'Transparency note: Muhammad Fikry developed this project independently while utilizing AI tools as a development and writing assistant.',
      id: 'Catatan transparansi: Proyek ini dikembangkan secara independen oleh Muhammad Fikry dengan memanfaatkan perangkat bantu AI selama proses pengembangan.',
    },
    userFeaturesTitle: {
      en: 'Participant & Public Features',
      id: 'Fitur Pengguna & Publik',
    },
    userFeatures: [
      {
        en: 'Homepage with program overview and step-by-step registration guidance.',
        id: 'Halaman beranda berisi pengenalan program dan panduan pendaftaran bertahap.',
      },
      {
        en: 'Foreign language class catalog with keyword search and filtering by category, level, and registration status.',
        id: 'Katalog kelas bahasa asing dengan fitur pencarian kata kunci serta filter kategori, tingkat, dan status pendaftaran.',
      },
      {
        en: 'Detailed class view showing syllabus points, learning outcomes, schedule (WIB), quota availability, and volunteer instructor profile.',
        id: 'Halaman detail kelas yang memuat materi yang dipelajari, hasil belajar, jadwal (WIB), sisa kuota, dan profil pengajar relawan.',
      },
      {
        en: 'Participant registration form with validation and QRIS deposit payment flow (simulated in the public demo; no automated payment gateway verification claimed).',
        id: 'Formulir pendaftaran peserta dengan validasi input dan alur pembayaran deposit melalui QRIS (bersifat simulasi pada mode demo; tidak mengklaim integrasi payment gateway otomatis).',
      },
      {
        en: 'Class feedback and comment submission form for post-class evaluation.',
        id: 'Fitur feedback atau umpan balik peserta terhadap kelas yang diikuti.',
      },
    ],
    adminFeaturesTitle: {
      en: 'Administrator Dashboard Features',
      id: 'Fitur Dashboard Administrator',
    },
    adminFeatures: [
      {
        en: 'Summary dashboard displaying total classes, open classes, applicant counts, volunteers, and full-quota alerts.',
        id: 'Dashboard ringkasan untuk memantau jumlah kelas, kelas aktif, total pendaftar, jumlah volunteer, dan kelas penuh.',
      },
      {
        en: 'Class creation, editing, and quota management.',
        id: 'Pengelolaan informasi kelas serta pengaturan kuota peserta.',
      },
      {
        en: 'Volunteer mentor assignment and management.',
        id: 'Penentuan dan pengelolaan pengajar atau volunteer.',
      },
      {
        en: 'Participant registration verification, approval workflow, and feedback moderation.',
        id: 'Verifikasi serta persetujuan pendaftaran peserta dan moderasi ulasan.',
      },
      {
        en: 'Participant data export to Microsoft Excel format via ExcelJS.',
        id: 'Ekspor data peserta ke dalam format Microsoft Excel menggunakan ExcelJS.',
      },
    ],
    techStackGroups: [
      {
        label: { en: 'Frontend', id: 'Frontend' },
        items: [
          'TypeScript',
          'React 18',
          'React Router DOM',
          'Tailwind CSS',
          'Lucide React',
          'HTML5',
          'CSS3',
          'Vite',
        ],
      },
      {
        label: { en: 'Backend', id: 'Backend' },
        items: ['JavaScript', 'Node.js', 'Express.js', 'Hono'],
      },
      {
        label: { en: 'Database', id: 'Basis Data' },
        items: ['SQLite', 'Cloudflare D1'],
      },
      {
        label: { en: 'Tools & Deployment', id: 'Alat Pendukung & Deployment' },
        items: ['ExcelJS', 'npm', 'Wrangler CLI', 'Git', 'GitHub Actions', 'Cloudflare Workers'],
      },
    ],
    testingSummary: [
      {
        en: 'Functional testing was performed on the demonstration interface using Black Box Testing with Equivalence Partitioning across 25 test scenarios (12 user interface scenarios and 13 administrator interface scenarios).',
        id: 'Pengujian fungsionalitas dilakukan pada antarmuka demonstrasi menggunakan pendekatan Black Box Testing dengan teknik Equivalence Partitioning terhadap 25 skenario uji (12 skenario antarmuka pengguna dan 13 skenario antarmuka administrator).',
      },
      {
        en: 'All 25 tested frontend scenarios produced the expected responses, covering class search, empty states, form input validation, and local admin state interactions (note: demo mode simulations do not verify live production persistence).',
        id: 'Seluruh 25 skenario uji pada antarmuka frontend menghasilkan respons sesuai harapan, meliputi pencarian kelas, penanganan data kosong, validasi formulir, dan simulasi panel admin (catatan: mode demo tidak memverifikasi penyimpanan permanen server produksi).',
      },
      {
        en: 'Usability evaluation using the System Usability Scale (SUS) with 10 respondents resulted in an average score of 75.75 (acceptable range: 65–84; individual scores ranged from 52.5 to 100).',
        id: 'Evaluasi usability menggunakan instrumen System Usability Scale (SUS) terhadap 10 responden menghasilkan skor rata-rata 75,75 yang masuk kategori dapat diterima (acceptable, rentang 65–84; skor responden berkisar 52,5 hingga 100).',
      },
    ],
    testingMetrics: [
      {
        label: { en: 'Black Box Scenarios Passed', id: 'Skenario Black Box Valid' },
        value: '25 / 25',
        note: { en: '12 User UI + 13 Admin UI (Demo scope)', id: '12 UI Pengguna + 13 UI Admin (Cakupan demo)' },
      },
      {
        label: { en: 'Mean SUS Score', id: 'Rata-rata Skor SUS' },
        value: '75.75',
        note: { en: '10 respondents (Acceptable)', id: '10 responden (Kategori Acceptable)' },
      },
    ],
    resultsStatus: [
      {
        en: 'A live frontend demonstration of Scholar Indo is deployed on Cloudflare Workers and actively refined alongside backend integration work.',
        id: 'Versi demonstrasi frontend Scholar Indo telah di-deploy pada Cloudflare Workers dan terus dikembangkan bersama integrasi layanan backend.',
      },
    ],
    lessonsLearned: [
      {
        en: 'Separating public learner journeys from administrative workflows prevents overwhelming first-time visitors with internal controls.',
        id: 'Memisahkan alur calon peserta dari dashboard administrasi membantu menjaga kesederhanaan tampilan bagi pengunjung baru.',
      },
      {
        en: 'Combining functional validation (Black Box) with usability testing (SUS) reveals usability nuances that functional pass/fail checks alone cannot capture.',
        id: 'Menggabungkan pengujian fungsional (Black Box) dan evaluasi usability (SUS) memberikan gambaran yang lebih utuh mengenai pengalaman pengguna.',
      },
    ],
    gallery: [
      {
        id: 'si-home',
        src: '/projects/scholar-indo/beranda.png',
        alt: {
          en: 'Scholar Indo homepage with hero section and quick highlights',
          id: 'Halaman beranda website Scholar Indo',
        },
        caption: {
          en: 'Homepage — Program overview and quick access to class catalog',
          id: 'Beranda — Pengenalan program dan akses cepat menuju katalog kelas',
        },
        variant: 'desktop',
      },
      {
        id: 'si-catalog',
        src: '/projects/scholar-indo/katalog-kelas.png',
        alt: {
          en: 'Scholar Indo class catalog with search and filter controls',
          id: 'Katalog kelas Scholar Indo dengan fitur pencarian dan filter',
        },
        caption: {
          en: 'Class Catalog — Search, category/level/status filters, and quota indicators',
          id: 'Katalog Kelas — Pencarian, filter kategori/tingkat/status, dan indikator kuota',
        },
        variant: 'desktop',
      },
      {
        id: 'si-detail',
        src: '/projects/scholar-indo/deskripsi-kelas.png',
        alt: {
          en: 'Scholar Indo class detail page showing syllabus, schedule, and mentor',
          id: 'Halaman detail kelas Scholar Indo',
        },
        caption: {
          en: 'Class Detail — Syllabus, learning outcomes, schedule, and volunteer profile',
          id: 'Detail Kelas — Materi belajar, hasil belajar, jadwal, dan profil pengajar',
        },
        variant: 'desktop',
      },
      {
        id: 'si-registration',
        src: '/projects/scholar-indo/pendaftaran.png',
        alt: {
          en: 'Scholar Indo demo registration form and QRIS deposit selection',
          id: 'Formulir pendaftaran demo Scholar Indo dan pilihan deposit QRIS',
        },
        caption: {
          en: 'Registration Form (Demo Mode) — Input validation and QRIS deposit simulation',
          id: 'Formulir Pendaftaran (Mode Demo) — Validasi input dan simulasi deposit QRIS',
        },
        variant: 'desktop',
      },
      {
        id: 'si-admin',
        src: '/projects/scholar-indo/dashboard-admin.png',
        alt: {
          en: 'Scholar Indo Admin Dashboard with summary cards and quick actions',
          id: 'Dashboard Admin Scholar Indo dalam mode demonstrasi',
        },
        caption: {
          en: 'Admin Dashboard (Demo Mode) — Summary metrics, full-quota alerts, and management modules',
          id: 'Dashboard Admin (Mode Demo) — Ringkasan data, kelas penuh, dan modul pengelolaan',
        },
        variant: 'desktop',
      },
    ],
    document: {
      title:
        'Perancangan dan Evaluasi Antarmuka Website Scholar Indo Menggunakan Metode System Usability Scale dan Equivalence Partitioning',
      authors: 'Muhammad Fikry, Wawan Setiawan',
      docType: {
        en: 'Project Paper – Unpublished Manuscript',
        id: 'Naskah Ilmiah Proyek – Belum Dipublikasikan',
      },
      statusLabel: {
        en: 'Project Paper – Unpublished Manuscript',
        id: 'Naskah Ilmiah Proyek – Belum Dipublikasikan',
      },
      description: {
        en: 'Project development and UI evaluation manuscript documenting requirements analysis, Black Box Equivalence Partitioning testing, and SUS usability evaluation of the Scholar Indo web interface.',
        id: 'Naskah pengembangan dan evaluasi antarmuka website Scholar Indo yang mendokumentasikan analisis kebutuhan, pengujian Black Box Equivalence Partitioning, dan evaluasi usability SUS.',
      },
      pdfPath: '/documents/projects/scholar-indo-manuscript.pdf',
      note: {
        en: 'This document is an unpublished project manuscript / academic draft and is not listed as an officially peer-reviewed journal publication.',
        id: 'Dokumen ini merupakan naskah proyek yang belum dipublikasikan secara resmi dan bukan merupakan publikasi jurnal ilmiah resmi.',
      },
    },
    liveDemoUrl: siteConfig.scholarIndoDemoUrl,
    sourceCodeUrl: siteConfig.scholarIndoRepoUrl || undefined,
    nextProjectSlug: 'falak-qibla',
  },
  {
    slug: 'falak-qibla',
    route: '/projects/falak-qibla',
    categories: ['mobile'],
    name: {
      en: 'Falak Qibla',
      id: 'Falak Qibla',
    },
    shortDescription: {
      en: 'An Android application designed as an interactive learning medium for Islamic astronomy (Ilmu Falak) and Qibla direction determination through mathematical computation and astronomical visualization.',
      id: 'Aplikasi Android sebagai media pembelajaran interaktif ilmu falak dan penentuan arah kiblat melalui perhitungan matematis dan visualisasi astronomi.',
    },
    period: {
      en: 'September – November 2025',
      id: 'September – November 2025',
    },
    role: {
      en: 'Mobile Application Developer',
      id: 'Mobile Application Developer',
    },
    projectType: {
      en: 'Team Project',
      id: 'Proyek Kelompok',
    },
    platform: 'Android',
    status: {
      en: 'Functional Prototype',
      id: 'Prototipe Fungsional',
    },
    thumbnail: '/projects/falak-qibla/beranda-aplikasi.jpeg',
    thumbnailAlt: {
      en: 'Falak Qibla Android application home screen showing Qibla azimuth and learning modules',
      id: 'Tampilan beranda aplikasi Android Falak Qibla',
    },
    featured: true,
    techBadges: ['Dart', 'Flutter', 'BLoC', 'Geolocator', 'OpenStreetMap', 'VSOP87', 'ELP2000'],
    overview: [
      {
        en: 'Falak Qibla is an Android mobile application built as an interactive educational medium for Ilmu Falak (Islamic astronomy) and Qibla direction determination. It bridges mathematical computation, celestial body astrometry, geolocation, and 2D horizon visualization.',
        id: 'Falak Qibla merupakan aplikasi Android yang dikembangkan sebagai media pembelajaran interaktif ilmu falak dan penentuan arah kiblat, memadukan perhitungan matematis, astrometri benda langit, geolokasi, dan visualisasi horizon 2D.',
      },
    ],
    problemStatement: [
      {
        en: 'Conventional Qibla compass apps typically display only a final pointing arrow without revealing the underlying mathematical steps.',
        id: 'Aplikasi kompas kiblat konvensional umumnya hanya menampilkan hasil akhir tanpa menjelaskan proses matematis yang digunakan.',
      },
      {
        en: 'As a result, learners struggle to grasp spherical trigonometry, celestial coordinate transformations, and how changes in observer location or time affect celestial orientation relative to the Qibla azimuth.',
        id: 'Hal tersebut membuat konsep trigonometri bola, koordinat benda langit, serta hubungan antara posisi pengamat, waktu, dan arah kiblat sulit dipahami secara konseptual.',
      },
    ],
    objectives: [
      {
        en: 'Make Qibla azimuth calculation transparent by presenting step-by-step spherical trigonometry formulas and geodesic distance.',
        id: 'Menyajikan transparansi perhitungan arah kiblat beserta rincian langkah trigonometri bola dan jarak geodetik.',
      },
      {
        en: 'Separate Qibla azimuth computation from celestial ephemeris positioning while uniting both inside an interactive 2D Skyplot for exploratory learning.',
        id: 'Memisahkan sistem perhitungan azimut kiblat dari sistem posisi benda langit serta mempertemukannya dalam visualisasi Skyplot 2D interaktif.',
      },
    ],
    solution: [
      {
        en: 'Developed an educational Flutter application featuring multiple location input modes, step-by-step Qibla math breakdowns, celestial studies (Sun, Moon, Venus, Jupiter), and an interactive 2D Skyplot with Astronomical Position and Drag & Input simulation modes.',
        id: 'Mengembangkan aplikasi edukatif berbasis Flutter dengan beragam mode input lokasi, rincian perhitungan kiblat, kajian benda langit (Matahari, Bulan, Venus, Jupiter), serta Skyplot 2D dengan mode Posisi Astronomis dan Simulasi Drag & Input.',
      },
    ],
    personalContribution: [
      {
        en: 'Integrated core application features within a collaborative team development workflow using Flutter and BLoC state management.',
        id: 'Berkontribusi dalam integrasi berbagai fungsionalitas aplikasi pada proyek pengembangan berkelompok menggunakan Flutter dan arsitektur BLoC.',
      },
      {
        en: 'Connected geolocation inputs, interactive map selection, Qibla compass screens, calculation breakdowns, and 2D skyplot modules.',
        id: 'Mengintegrasikan fitur pemilihan lokasi, peta interaktif, kompas kiblat, rincian perhitungan, dan modul visualisasi skyplot 2D.',
      },
      {
        en: 'Supported functional testing, date/time celestial checks, and UI responsiveness optimization across Android screen sizes.',
        id: 'Mendukung pengujian fungsionalitas, pemeriksaan posisi benda langit berdasarkan tanggal dan waktu, serta optimalisasi responsivitas antarperangkat.',
      },
    ],
    teamContributionNote: {
      en: 'Team attribution: Falak Qibla is a collaborative team project. Muhammad Fikry focused on feature integration and testing rather than claiming solo authorship of the entire codebase or astronomical algorithms.',
      id: 'Atribusi tim: Falak Qibla merupakan proyek kelompok. Muhammad Fikry berperan dalam integrasi fungsionalitas dan pengujian, bukan sebagai pengembang tunggal seluruh aplikasi maupun algoritma astronomi.',
    },
    userFeaturesTitle: {
      en: 'Location & Astronomical Learning Features',
      id: 'Fitur Lokasi, Perhitungan & Pembelajaran',
    },
    userFeatures: [
      {
        en: 'Location services: device GPS, permission state detection, low-accuracy GPS warning, mock-location detection, region search, interactive OpenStreetMap picker, manual lat/long input, and preset cities.',
        id: 'Fitur lokasi: GPS perangkat, deteksi izin lokasi, peringatan akurasi GPS rendah, deteksi mock location, pencarian wilayah, peta interaktif, input lintang-bujur manual, dan daftar kota preset.',
      },
      {
        en: 'Qibla calculation & compass: Qibla azimuth toward True North, geodesic distance to the Kaaba, interactive Qibla compass, and step-by-step spherical trigonometry breakdown.',
        id: 'Perhitungan & kompas kiblat: azimut arah kiblat terhadap Utara Sejati, jarak menuju Ka’bah, kompas kiblat interaktif, serta rincian langkah trigonometri bola.',
      },
      {
        en: 'Celestial & Skyplot learning: Sun (Rashdul Kiblat), Moon, Venus, and critical Jupiter method studies; interactive 2D radar Skyplot; manual drag & input azimuth/altitude simulation; glossary and scientific references.',
        id: 'Kajian benda langit & Skyplot: kajian hisab Matahari (Rashdul Kiblat), Bulan, Venus, serta kajian kritis metode Jupiter; visualisasi radar Skyplot 2D; simulasi drag & input sudut benda langit; glosarium dan referensi ilmiah.',
      },
      {
        en: 'Supports both Light Mode and Dark Mode.',
        id: 'Mendukung tampilan Light Mode dan Dark Mode.',
      },
    ],
    scientificMethods: [
      {
        name: 'Spherical Trigonometry',
        description: {
          en: 'Computes Qibla azimuth from observer latitude/longitude relative to the Kaaba coordinates.',
          id: 'Menghitung azimut arah kiblat dari koordinat lintang dan bujur pengamat terhadap Ka’bah.',
        },
      },
      {
        name: 'Vincenty Geodesic Calculation',
        description: {
          en: 'Calculates ellipsoidal surface distance from the observer location to the Kaaba.',
          id: 'Menghitung jarak geodetik permukaan Bumi dari lokasi pengamat menuju Ka’bah.',
        },
      },
      {
        name: 'VSOP87',
        description: {
          en: 'Planetary theory used for computing solar and planetary ephemeris positions (Sun, Venus, Jupiter).',
          id: 'Model posisi planet untuk menghitung koordinat benda langit seperti Matahari, Venus, dan Jupiter.',
        },
      },
      {
        name: 'ELP2000',
        description: {
          en: 'Lunar ephemeris model used for topocentric lunar position calculations.',
          id: 'Model efemeris Bulan untuk perhitungan posisi Bulan pada koordinat pengamat.',
        },
      },
    ],
    scientificDisclaimer: {
      en: 'Educational disclaimer: Falak Qibla is designed as an interactive learning prototype. It does not claim absolute measurement precision or independent formal scientific validation.',
      id: 'Catatan ilmiah: Falak Qibla dirancang sebagai prototipe media pembelajaran interaktif dan tidak mengklaim akurasi absolut maupun validasi ilmiah independen.',
    },
    techStackGroups: [
      {
        label: {
          en: 'Mobile Framework & State Management',
          id: 'Framework Mobile & State Management',
        },
        items: ['Dart', 'Flutter', 'BLoC'],
      },
      {
        label: { en: 'Maps & Location Services', id: 'Peta & Layanan Lokasi' },
        items: ['Geolocator', 'Flutter Map', 'OpenStreetMap', 'Geocoding'],
      },
      {
        label: { en: 'Local Storage', id: 'Penyimpanan Lokal' },
        items: ['Shared Preferences'],
      },
      {
        label: { en: 'Local Libraries & Build Tools', id: 'Library Lokal & Alat Build' },
        items: ['astronomia', 'geoengine', 'skyplot', 'Gradle', 'Git'],
      },
    ],
    testingSummary: [
      {
        en: 'Verified end-to-end application flows including GPS/manual coordinate switching, Qibla azimuth and distance output, and celestial position updates across dates and times.',
        id: 'Pengujian mencakup fungsionalitas alur utama aplikasi, akurasi keluaran perhitungan arah kiblat, dan pembaruan posisi benda langit berdasarkan tanggal serta waktu pengamatan.',
      },
      {
        en: 'Tested layout responsiveness and interactive controls across different Android devices.',
        id: 'Pengujian pada berbagai perangkat Android serta optimalisasi responsivitas antarmuka.',
      },
    ],
    resultsStatus: [
      {
        en: 'Completed as an Android prototype with a compilable APK build (66.68 MB) and accompanying academic manuscript draft.',
        id: 'Prototipe aplikasi Android telah diselesaikan dengan berkas APK (66,68 MB) dan naskah rancangan ilmiah.',
      },
    ],
    gallery: [
      {
        id: 'fq-home',
        src: '/projects/falak-qibla/beranda-aplikasi.jpeg',
        alt: {
          en: 'Falak Qibla home screen showing observer coordinates, Qibla azimuth, and learning menu',
          id: 'Halaman beranda aplikasi Falak Qibla',
        },
        caption: {
          en: 'Home Screen — Observer coordinates, Qibla azimuth summary, and learning modules',
          id: 'Beranda Aplikasi — Ringkasan koordinat, azimut kiblat, dan menu pembelajaran',
        },
        variant: 'mobile',
      },
      {
        id: 'fq-location',
        src: '/projects/falak-qibla/input-lokasi-waktu.jpeg',
        alt: {
          en: 'Falak Qibla location and observation date/time input screen',
          id: 'Halaman input lokasi dan waktu pengamatan Falak Qibla',
        },
        caption: {
          en: 'Location & Time Selection — Manual coordinates, automatic GPS, and observation timestamp',
          id: 'Pemilihan Lokasi & Waktu — Input manual, GPS otomatis, dan tanggal/waktu pengamatan',
        },
        variant: 'mobile',
      },
      {
        id: 'fq-compass',
        src: '/projects/falak-qibla/kompas-arah-kiblat.jpeg',
        alt: {
          en: 'Falak Qibla Qibla direction compass and distance screen',
          id: 'Tampilan kompas arah kiblat dan jarak menuju Ka’bah',
        },
        caption: {
          en: 'Qibla Compass — Azimuth calculation, distance to Kaaba, and interactive compass dial',
          id: 'Kompas Kiblat — Perhitungan azimut, jarak ke Ka’bah, dan kompas interaktif',
        },
        variant: 'mobile',
      },
      {
        id: 'fq-skyplot-sun',
        src: '/projects/falak-qibla/skyplot-matahari.png',
        alt: {
          en: 'Falak Qibla 2D Skyplot showing solar coordinates and Qibla reference',
          id: 'Visualisasi Skyplot 2D posisi Matahari pada Falak Qibla',
        },
        caption: {
          en: '2D Skyplot (Sun) — Horizon projection comparing Sun azimuth/altitude with Qibla direction',
          id: 'Skyplot 2D (Matahari) — Perbandingan orientasi Matahari terhadap arah kiblat',
        },
        variant: 'desktop',
      },
      {
        id: 'fq-drag-sim',
        src: '/projects/falak-qibla/simulasi-drag-input.png',
        alt: {
          en: 'Falak Qibla Drag and Input horizon simulation mode',
          id: 'Mode Simulasi Drag & Input pada Visualisasi 2D Falak Qibla',
        },
        caption: {
          en: 'Drag & Input Simulation — Interactive azimuth/altitude adjustment and angular delta analysis',
          id: 'Simulasi Drag & Input — Eksplorasi azimut/altitude dan analisis selisih sudut terhadap kiblat',
        },
        variant: 'desktop',
      },
      {
        id: 'fq-moon-jyp',
        src: '/projects/falak-qibla/skyplot-bulan-jayapura.png',
        alt: {
          en: 'Falak Qibla 2D Skyplot lunar simulation in Jayapura',
          id: 'Simulasi posisi Bulan pada Skyplot 2D di Jayapura',
        },
        caption: {
          en: '2D Skyplot (Moon – Jayapura) — Observing celestial movement across different hours',
          id: 'Skyplot 2D (Bulan – Jayapura) — Pengamatan perubahan posisi benda langit berdasarkan waktu',
        },
        variant: 'desktop',
      },
      {
        id: 'fq-moon-srg',
        src: '/projects/falak-qibla/skyplot-bulan-serang.png',
        alt: {
          en: 'Falak Qibla 2D Skyplot comparing Jayapura and Serang coordinates',
          id: 'Perbandingan koordinat Jayapura dan Serang pada Skyplot 2D Falak Qibla',
        },
        caption: {
          en: 'Location Comparison — Comparing observer latitude/longitude effects between Jayapura and Serang',
          id: 'Perbandingan Lokasi — Pengaruh perubahan koordinat antara Jayapura dan Serang',
        },
        variant: 'desktop',
      },
      {
        id: 'fq-flow-calc',
        src: '/projects/falak-qibla/flowchart-perhitungan.webp',
        alt: {
          en: 'Flowchart of Qibla direction and celestial position computation in Falak Qibla',
          id: 'Diagram alir perhitungan arah kiblat dan posisi benda langit Falak Qibla',
        },
        caption: {
          en: 'System Flowchart — Dual calculation pipeline separating Qibla math from ephemeris computation',
          id: 'Alur Perhitungan — Pemisahan jalur perhitungan kiblat dan posisi benda langit',
        },
        variant: 'diagram',
      },
      {
        id: 'fq-flow-explore',
        src: '/projects/falak-qibla/flowchart-eksplorasi.webp',
        alt: {
          en: 'Flowchart of interactive learning exploration modes in Falak Qibla',
          id: 'Diagram alir mode eksplorasi pembelajaran Falak Qibla',
        },
        caption: {
          en: 'Learning Flow — Exploration flow across Astronomical Position and Drag & Input modes',
          id: 'Alur Eksplorasi — Alur pembelajaran pada Mode Posisi Astronomis dan Simulasi Drag & Input',
        },
        variant: 'diagram',
      },
      {
        id: 'fq-team-photo',
        src: '/projects/falak-qibla/falak-qibla-team.jpeg',
        alt: {
          en: 'Falak Qibla development team members outdoors in university almamater jackets',
          id: 'Foto anggota tim pengembang aplikasi Falak Qibla bersama rekan kelompok',
        },
        caption: {
          en: 'Falak Qibla Team — Collaborative Android development team behind the application',
          id: 'Tim Pengembang Falak Qibla — Kebersamaan anggota tim pengembangan proyek kelompok',
        },
        variant: 'photo',
      },
    ],
    apkInfo: {
      platform: 'Android',
      format: 'APK',
      status: {
        en: 'Completed',
        id: 'Selesai',
      },
      distribution: {
        en: 'Direct Download (External Release)',
        id: 'Unduhan Langsung (Rilis Eksternal)',
      },
      fileSize: '66.68 MB',
      disclaimer: {
        en: 'This application has not been published on the Google Play Store. The APK is provided strictly for demonstration purposes and requires manual installation on an Android device. (Because the 66.68 MB APK exceeds static hosting per-file limits, the download button activates once an external release URL is configured in siteConfig.ts.)',
        id: 'Aplikasi belum dipublikasikan melalui Google Play Store. Berkas APK disediakan untuk keperluan demonstrasi dan memerlukan instalasi manual pada perangkat Android. (Karena ukuran APK 66,68 MB melebihi batas file statis Cloudflare Pages, tombol unduh aktif setelah URL rilis eksternal diisi pada siteConfig.ts.)',
      },
      downloadUrl: siteConfig.falakQiblaApkUrl,
    },
    videoDemo: {
      kind: 'youtube',
      title: {
        en: 'Video Documentation',
        id: 'Dokumentasi Video',
      },
      description: {
        en: 'Video documentation of the Falak Qibla application development project.',
        id: 'Dokumentasi proyek pengembangan aplikasi Falak Qibla.',
      },
      embedUrl: siteConfig.falakQiblaYoutubeEmbedUrl,
      externalUrl: siteConfig.falakQiblaVideoUrl,
      externalLabel: {
        en: 'Watch on YouTube',
        id: 'Tonton di YouTube',
      },
    },
    document: {
      title:
        'Perancangan Falak Qibla Sebagai Media Pembelajaran Interaktif Arah Kiblat Berbasis Android Melalui Simulasi Koordinat, Trigonometri Bola, dan Visualisasi Orientasi Astronomis 2D',
      authors: 'Tim Pengembang Falak Qibla (Proyek Kelompok)',
      docType: {
        en: 'Project Paper – Unpublished Manuscript',
        id: 'Naskah Ilmiah Proyek – Belum Dipublikasikan',
      },
      statusLabel: {
        en: 'Project Paper – Unpublished Manuscript',
        id: 'Naskah Ilmiah Proyek – Belum Dipublikasikan',
      },
      description: {
        en: 'Unpublished research manuscript detailing the spatial-thinking design, dual calculation architecture, and interactive 2D visualization modes of Falak Qibla.',
        id: 'Naskah ilmiah yang mendokumentasikan perancangan media pembelajaran, arsitektur perhitungan ganda, dan mode visualisasi 2D interaktif pada aplikasi Falak Qibla.',
      },
      pdfPath: siteConfig.falakQiblaPaperPdfPath,
      note: {
        en: 'Unpublished team project manuscript (original source is a .docx draft; PDF preview/download activates once exported PDF is placed in public/documents/projects/).',
        id: 'Naskah proyek kelompok yang belum dipublikasikan secara resmi (sumber asli berupa draf .docx; preview/unduh PDF aktif setelah berkas PDF hasil ekspor tersedia).',
      },
    },
    sourceCodeUrl: siteConfig.falakQiblaRepoUrl || undefined,
    nextProjectSlug: 'smart-parking',
  },
  {
    slug: 'smart-parking',
    route: '/projects/smart-parking',
    categories: ['iot'],
    name: {
      en: 'Smart Parking System',
      id: 'Sistem Smart Parking',
    },
    shortDescription: {
      en: 'An Internet of Things (IoT)-based automated parking prototype enabling vehicle access control and parking slot availability monitoring through an LCD display and local web dashboard.',
      id: 'Prototipe sistem parkir otomatis berbasis Internet of Things (IoT) yang memungkinkan pengendalian akses kendaraan dan pemantauan ketersediaan slot parkir melalui LCD dan dashboard web lokal.',
    },
    period: {
      en: 'March – May 2025',
      id: 'Maret – Mei 2025',
    },
    role: {
      en: 'IoT Developer',
      id: 'IoT Developer',
    },
    projectType: {
      en: 'Team Project',
      id: 'Proyek Kelompok',
    },
    status: {
      en: 'Functional Prototype',
      id: 'Prototipe Fungsional',
    },
    thumbnail: '/projects/smart-parking/prototipe-dashboard.jpg',
    thumbnailAlt: {
      en: 'Smart Parking prototype showing miniature parking track and mobile web dashboard',
      id: 'Foto prototipe Smart Parking beserta tampilan dashboard monitoring pada ponsel',
    },
    featured: true,
    techBadges: ['ESP32', 'C++', 'Arduino Framework', 'RFID RC522', 'IR Sensor', 'Servo Motor', 'LCD I2C'],
    overview: [
      {
        en: 'Smart Parking is an Internet of Things prototype built to automate vehicle entry/exit access and monitor parking slot availability in real time using an ESP32 microcontroller.',
        id: 'Smart Parking merupakan prototipe sistem parkir otomatis berbasis Internet of Things yang dikembangkan untuk membantu pengelolaan akses kendaraan masuk-keluar serta pemantauan kapasitas area parkir.',
      },
    ],
    problemStatement: [
      {
        en: 'Manual parking area management is prone to vehicle recording errors and makes it difficult for drivers to see available parking capacity before entering.',
        id: 'Pengelolaan area parkir secara manual rentan menimbulkan kesalahan pencatatan kendaraan dan menyulitkan pengguna mengetahui ketersediaan slot parkir.',
      },
    ],
    objectives: [
      {
        en: 'Automate entry gate access using RFID UID verification.',
        id: 'Mengotomatiskan kontrol akses gerbang masuk melalui autentikasi ID kartu dan gelang RFID.',
      },
      {
        en: 'Track parking occupancy and capacity changes on both a local 16x2 I2C LCD and an ESP32-hosted local Wi-Fi web dashboard.',
        id: 'Menampilkan status ketersediaan slot parkir dan status gerbang pada layar LCD I2C 16x2 serta dashboard web melalui jaringan Wi-Fi lokal.',
      },
    ],
    solution: [
      {
        en: 'Integrated an ESP32 controller with an RFID RC522 reader, infrared sensors for entry/exit and slot detection, dual servo motors for entry/exit gates, a 16x2 I2C LCD, status LEDs, and a built-in Wi-Fi web server.',
        id: 'Mengembangkan sistem berbasis ESP32 yang mengintegrasikan modul RFID RC522, sensor inframerah, motor servo, LCD I2C 16x2, indikator LED, dan web server lokal berbasis Wi-Fi.',
      },
    ],
    personalContribution: [
      {
        en: 'Assembled the electronic hardware circuit on breadboards and connected peripheral modules to the ESP32.',
        id: 'Merakit rangkaian elektronik dan menghubungkan komponen perangkat keras ke mikrokontroler ESP32.',
      },
      {
        en: 'Handled physical hardware integration across RFID RC522, IR sensors, servo motors, LCD I2C, and power supply wiring.',
        id: 'Melaksanakan integrasi perangkat keras antara modul RFID RC522, sensor IR, motor servo, LCD I2C, dan modul catu daya.',
      },
      {
        en: 'Supported functional system testing and troubleshooting alongside the firmware and dashboard developers on the team.',
        id: 'Mendukung pengujian fungsionalitas komponen dan integrasi sistem bersama anggota tim pengembang perangkat lunak.',
      },
    ],
    teamContributionNote: {
      en: 'Team attribution: Smart Parking was built as a 6-member team project. Muhammad Fikry led hardware assembly and integration support rather than authoring the entire firmware codebase individually.',
      id: 'Atribusi tim: Smart Parking dikembangkan oleh tim beranggotakan 6 orang. Muhammad Fikry berfokus pada perakitan dan integrasi perangkat keras, bukan pengembang tunggal seluruh kode program.',
    },
    userFeaturesTitle: {
      en: 'Implemented System Features',
      id: 'Fitur Utama Sistem',
    },
    userFeatures: [
      {
        en: 'RFID authentication supporting both registered RFID cards and RFID wristbands, while rejecting unregistered tags.',
        id: 'Autentikasi pengguna menggunakan kartu dan gelang RFID terdaftar serta penolakan otomatis untuk tag yang tidak terdaftar.',
      },
      {
        en: 'Infrared (IR) vehicle detection for entry, exit, and slot occupancy tracking.',
        id: 'Pendeteksian kendaraan masuk, keluar, serta keterisian slot menggunakan sensor inframerah (IR).',
      },
      {
        en: 'Automated entry and exit barrier actuation via servo motors with status LED indicators.',
        id: 'Pengendalian palang parkir masuk dan keluar secara otomatis menggunakan motor servo dengan indikator status LED.',
      },
      {
        en: 'Real-time parking capacity output on a 16x2 I2C LCD and a local ESP32 Wi-Fi web dashboard.',
        id: 'Pemantauan kapasitas slot dan status gerbang secara real-time melalui LCD I2C 16x2 serta dashboard web lokal ESP32.',
      },
    ],
    hardwareComponents: [
      'ESP32',
      'RFID RC522',
      'Kartu RFID',
      'Gelang RFID',
      'Infrared Sensor (IR)',
      'Servo Motor SG90',
      'LCD I2C 16×2',
      'Breadboard',
      'Jumper Wires',
      'LED Indicators',
      'Breadboard Power Supply Module',
    ],
    techStackGroups: [
      {
        label: { en: 'Firmware & Libraries', id: 'Firmware & Library' },
        items: [
          'C++',
          'Arduino Framework',
          'Arduino IDE',
          'ESP32Servo',
          'MFRC522',
          'LiquidCrystal_I2C',
          'WiFi.h',
          'WebServer.h',
          'Serial Monitor',
        ],
      },
    ],
    workflowSteps: [
      {
        title: { en: 'Vehicle Entry Flow', id: 'Alur Kendaraan Masuk' },
        steps: [
          {
            en: '1. Driver taps an RFID card or wristband on the RC522 reader.',
            id: '1. Pengguna menempelkan kartu atau gelang RFID pada pembaca RC522.',
          },
          {
            en: '2. ESP32 checks whether the tag UID is registered.',
            id: '2. ESP32 memeriksa kecocokan ID kartu/gelang terhadap data terdaftar.',
          },
          {
            en: '3. If authorized, the entry servo opens the barrier; unauthorized tags remain blocked.',
            id: '3. Jika akses diterima, motor servo membuka palang masuk; akses tidak terdaftar ditolak.',
          },
          {
            en: '4. The IR sensor detects the passing vehicle and updates slot capacity.',
            id: '4. Sensor IR mendeteksi kendaraan dan memperbarui kapasitas parkir sesuai logika program.',
          },
          {
            en: '5. Updated slot count and gate status appear on the 16x2 LCD and local web dashboard.',
            id: '5. Informasi kapasitas dan status gerbang ditampilkan pada LCD dan dashboard web lokal.',
          },
        ],
      },
      {
        title: { en: 'Vehicle Exit Flow', id: 'Alur Kendaraan Keluar' },
        steps: [
          {
            en: '1. The exit IR sensor detects an outgoing vehicle.',
            id: '1. Sensor IR mendeteksi kendaraan yang akan keluar.',
          },
          {
            en: '2. ESP32 actuates the exit servo barrier.',
            id: '2. ESP32 menggerakkan motor servo untuk membuka palang keluar.',
          },
          {
            en: '3. Available parking slot count is updated per program logic.',
            id: '3. Kapasitas slot parkir diperbarui sesuai logika program.',
          },
          {
            en: '4. Both the I2C LCD and local web dashboard refresh to reflect current availability.',
            id: '4. Layar LCD dan dashboard web memperbarui informasi ketersediaan parkir.',
          },
        ],
      },
    ],
    testingSummary: [
      {
        en: 'Tested RFID card and wristband UID recognition (valid acceptance vs. invalid rejection), IR sensor vehicle detection, servo barrier actuation, 16x2 LCD output, Wi-Fi connectivity, and local web dashboard updates.',
        id: 'Pengujian mencakup pembacaan kartu dan gelang RFID (valid maupun tidak terdaftar), pendeteksian kendaraan oleh sensor IR, pergerakan motor servo, tampilan LCD I2C, koneksi Wi-Fi, dan pembaruan dashboard web.',
      },
      {
        en: 'Across the 8 prototype functional test scenarios documented in the project draft manuscript, all 8 scenarios operated as designed in controlled lab conditions.',
        id: 'Berdasarkan 8 skenario pengujian fungsionalitas prototipe pada naskah rancangan proyek, seluruh skenario berjalan sesuai fungsi yang dirancang pada lingkungan pengujian prototipe.',
      },
    ],
    testingMetrics: [
      {
        label: { en: 'Prototype Test Scenarios', id: 'Skenario Uji Prototipe' },
        value: '8 / 8',
        note: {
          en: 'Controlled prototype bench testing (no real parking lot deployment)',
          id: 'Pengujian prototipe terkontrol (bukan implementasi area parkir nyata)',
        },
      },
    ],
    resultsStatus: [
      {
        en: 'Successfully produced a working hardware-and-software IoT Smart Parking prototype on a miniature test track with local Wi-Fi dashboard monitoring. Because the dashboard runs on the ESP32 local network, no public Live Demo is hosted.',
        id: 'Tim berhasil menghasilkan prototipe Smart Parking yang berfungsi sesuai tujuan pengembangan beserta dashboard web lokal pada jaringan Wi-Fi ESP32. Karena dashboard hanya berjalan pada jaringan lokal, tidak tersedia Live Demo publik.',
      },
    ],
    wiringDiagram: {
      id: 'sp-wiring',
      src: '/projects/smart-parking/wiring-diagram.jpeg',
      title: {
        en: 'ESP32-Based Smart Parking Wiring Diagram',
        id: 'Diagram Pengkabelan Smart Parking Berbasis ESP32',
      },
      description: {
        en: 'ESP32-based Smart Parking wiring diagram integrating the RFID RC522 module, infrared sensors, servo motors, power supply module, and I2C 16x2 LCD.',
        id: 'Diagram pengkabelan sistem Smart Parking berbasis ESP32 yang mengintegrasikan modul RFID RC522, sensor inframerah, motor servo, modul catu daya, dan LCD I2C.',
      },
      alt: {
        en: 'ESP32 Smart Parking wiring diagram created in Cirkit Designer showing entry and exit sensors, servos, RFID RC522, and LCD I2C',
        id: 'Diagram pengkabelan Smart Parking berbasis ESP32 dengan RFID RC522, sensor IR masuk/keluar, motor servo, dan LCD I2C',
      },
      caption: {
        en: 'ESP32-Based Smart Parking Wiring Diagram — Click to zoom for pin-level inspection',
        id: 'Diagram Pengkabelan Smart Parking Berbasis ESP32 — Klik untuk memperbesar detail jalur kabel',
      },
      variant: 'diagram',
    },
    gallery: [
      {
        id: 'sp-proto',
        src: '/projects/smart-parking/prototipe-dashboard.jpg',
        alt: {
          en: 'Smart Parking miniature prototype track with toy car and phone displaying the ESP32 web dashboard',
          id: 'Foto prototipe lintasan parkir Smart Parking dengan ponsel yang menampilkan dashboard web lokal',
        },
        caption: {
          en: 'Working Prototype & Local Web Dashboard — Miniature track, gate barrier, and smartphone dashboard view',
          id: 'Prototipe & Dashboard Web Lokal — Lintasan uji prototipe beserta tampilan dashboard pada smartphone',
        },
        variant: 'photo',
      },
      {
        id: 'sp-wiring-gal',
        src: '/projects/smart-parking/wiring-diagram.jpeg',
        alt: {
          en: 'Labeled ESP32 Smart Parking wiring diagram with Masuk and Keluar indicators',
          id: 'Wiring diagram Smart Parking dengan label Masuk dan Keluar',
        },
        caption: {
          en: 'Labeled Wiring Diagram — Entry (Masuk) and Exit (Keluar) circuit connections',
          id: 'Wiring Diagram Berlabel — Rangkaian jalur Masuk dan Keluar sistem parkir',
        },
        variant: 'diagram',
      },
      {
        id: 'sp-flow-dev',
        src: '/projects/smart-parking/flowchart-pengembangan.png',
        alt: {
          en: 'Smart Parking prototype development and testing flowchart',
          id: 'Diagram alir pengembangan dan pengujian prototipe Smart Parking',
        },
        caption: {
          en: 'Development Flowchart — Iterative hardware design, RFID testing, and system verification',
          id: 'Diagram Alir Pengembangan — Tahapan perancangan, konfigurasi RFID, dan pengujian sistem',
        },
        variant: 'diagram',
      },
      {
        id: 'sp-flow-sys',
        src: '/projects/smart-parking/flowchart-sistem.png',
        alt: {
          en: 'Smart Parking runtime logic flowchart from RFID validation to LCD and web display',
          id: 'Diagram alir logika sistem Smart Parking dari pembacaan RFID hingga tampilan LCD dan web',
        },
        caption: {
          en: 'System Logic Flowchart — RFID validation, barrier actuation, slot update, and Wi-Fi telemetry',
          id: 'Alur Logika Sistem — Validasi RFID, kontrol palang, pembaruan slot, dan pengiriman data Wi-Fi',
        },
        variant: 'diagram',
      },
      {
        id: 'sp-test-table',
        src: '/projects/smart-parking/tabel-pengujian.png',
        alt: {
          en: 'Smart Parking 8-scenario functional test results table from the project manuscript',
          id: 'Tabel hasil pengujian 8 skenario sistem Smart Parking',
        },
        caption: {
          en: 'Test Results Table — 8 functional test scenarios documented during prototype evaluation',
          id: 'Tabel Hasil Pengujian — 8 skenario pengujian fungsional prototipe Smart Parking',
        },
        variant: 'desktop',
      },
      {
        id: 'sp-test-chart',
        src: '/projects/smart-parking/grafik-akurasi.png',
        alt: {
          en: 'Component-level prototype test chart across 5 hardware/software modules',
          id: 'Grafik hasil uji komponen Smart Parking pada 5 modul utama',
        },
        caption: {
          en: 'Component Test Summary — Bench test results across RFID, IR sensor, servo, LCD, and web monitoring',
          id: 'Ringkasan Uji Komponen — Hasil uji prototipe pada RFID, sensor IR, servo, LCD, dan dashboard',
        },
        variant: 'desktop',
      },
    ],
    videoDemo: {
      kind: 'local',
      title: {
        en: 'Prototype Demonstration',
        id: 'Video Demonstrasi Prototipe',
      },
      description: {
        en: 'Video demonstration of the Internet of Things (IoT)-based automated parking system prototype.',
        id: 'Dokumentasi demonstrasi prototipe sistem parkir otomatis berbasis Internet of Things (IoT).',
      },
      src: siteConfig.smartParkingVideoUrl,
    },
    document: {
      title:
        'Perancangan Sistem Smart Parking dengan Teknologi RFID Berbasis Internet of Things Menggunakan ESP32',
      authors:
        'Muhammad Fikry, Dedi Miftah N.F, Reynaldi Brawijaya, Muhammad Ridwan, Aditya Farhan Fadlurrohman, Saemah',
      docType: {
        en: 'Project Paper – Unpublished Manuscript',
        id: 'Naskah Ilmiah Proyek – Belum Dipublikasikan',
      },
      statusLabel: {
        en: 'Project Paper – Unpublished Manuscript',
        id: 'Naskah Ilmiah Proyek – Belum Dipublikasikan',
      },
      description: {
        en: 'Unpublished team manuscript documenting system design, hardware integration, workflow diagrams, and prototype functional testing of the ESP32 Smart Parking system.',
        id: 'Naskah proyek kelompok yang mendokumentasikan perancangan sistem, integrasi perangkat keras, alur kerja, dan hasil pengujian prototipe Smart Parking berbasis ESP32.',
      },
      pdfPath: siteConfig.smartParkingPaperPdfPath,
      note: {
        en: 'Unpublished team project manuscript (original source is a .docx draft; PDF preview/download activates once exported PDF is placed in public/documents/projects/).',
        id: 'Naskah proyek kelompok yang belum dipublikasikan secara resmi (sumber asli berupa draf .docx; preview/unduh PDF aktif setelah berkas PDF hasil ekspor tersedia).',
      },
    },
    sourceCodeUrl: siteConfig.smartParkingRepoUrl || undefined,
    nextProjectSlug: 'siakad',
  },
  {
    slug: 'siakad',
    route: '/projects/siakad',
    categories: ['web'],
    name: {
      en: 'Academic Information System (SIAKAD)',
      id: 'Sistem Informasi Akademik (SIAKAD)',
    },
    shortDescription: {
      en: 'A web application for managing academic information with role-based features tailored for administrators, lecturers, and students.',
      id: 'Aplikasi web untuk pengelolaan informasi akademik yang menyediakan fitur sesuai hak akses administrator, dosen, dan mahasiswa.',
    },
    period: {
      en: 'May 2025',
      id: 'Mei 2025',
    },
    role: {
      en: 'Development Team Member',
      id: 'Anggota Tim Pengembang',
    },
    projectType: {
      en: 'Academic Group Project',
      id: 'Proyek Akademik Kelompok',
    },
    status: {
      en: 'Completed',
      id: 'Selesai',
    },
    course: {
      en: 'Advanced Web Programming',
      id: 'Pemrograman Web Lanjutan',
    },
    institution: 'Universitas Islam Negeri Sultan Maulana Hasanuddin Banten',
    deploymentInfo: {
      en: 'Local Development — Not Publicly Deployed',
      id: 'Pengembangan Lokal — Tidak Dipublikasikan Secara Publik',
    },
    thumbnail: '/projects/siakad/admin-dashboard.jpg',
    thumbnailAlt: {
      en: 'SIAKAD administrator dashboard built with Laravel and MySQL using seeded academic data',
      id: 'Tampilan dashboard administrator SIAKAD berbasis Laravel dan MySQL dengan data akademik simulasi',
    },
    featured: false,
    techBadges: ['PHP', 'Laravel', 'MySQL', 'Blade', 'MVC Architecture'],
    overview: [
      {
        en: 'SIAKAD is a web application built to simplify academic information management within a single platform. It supports managing student, lecturer, and course records, Course Plan Card (KRS) registration, grade entry, and access to Study Result Cards (KHS), with tailored access permissions for administrators, lecturers, and students.',
        id: 'SIAKAD merupakan aplikasi web yang dikembangkan untuk mempermudah pengelolaan informasi akademik dalam satu platform. Aplikasi ini menyediakan fitur pengelolaan data mahasiswa, dosen, dan mata kuliah, pengisian Kartu Rencana Studi (KRS), penginputan nilai, serta akses Kartu Hasil Studi (KHS). Setiap pengguna memiliki hak akses sesuai perannya sebagai administrator, dosen, atau mahasiswa.',
      },
    ],
    problemStatement: [
      {
        en: 'Manual management of academic records can lead to slow record lookups, recording errors, and low efficiency when handling student, course, and grade workflows.',
        id: 'Pengelolaan data akademik secara manual dapat menimbulkan permasalahan seperti kesulitan pencarian data, kesalahan pencatatan, dan kurangnya efisiensi dalam pengelolaan informasi akademik.',
      },
      {
        en: 'Course enrollment (KRS), grading, and role boundaries require structured relational storage and authenticated role-based access.',
        id: 'Proses pengisian KRS, penginputan nilai, dan pembatasan hak akses antarperan memerlukan struktur basis data relasional serta autentikasi pengguna yang terkelola.',
      },
    ],
    objectives: [
      {
        en: 'Apply Laravel MVC (Model-View-Controller) architecture and Object-Oriented Programming (OOP) principles in a multi-role web application.',
        id: 'Menerapkan arsitektur MVC (Model-View-Controller) Laravel serta konsep Object-Oriented Programming (OOP) pada aplikasi web multi-peran.',
      },
      {
        en: 'Implement relational MySQL tables, migrations, seeders, middleware-protected authentication, and complete CRUD operations for academic entities.',
        id: 'Mengimplementasikan tabel relasional MySQL, database migration, seeder, autentikasi berbasis middleware, serta operasi CRUD untuk entitas akademik.',
      },
    ],
    solution: [
      {
        en: 'Developed a Laravel MVC web application backed by a relational MySQL database with role-based middleware separating Administrator, Lecturer, and Student dashboards and workflows.',
        id: 'Mengembangkan sistem informasi akademik berbasis web dengan arsitektur MVC, OOP, basis data relasional MySQL, autentikasi pengguna, serta operasi CRUD terstruktur sesuai peran pengguna.',
      },
    ],
    personalContribution: [
      {
        en: 'Participated in the collaborative team development of the SIAKAD web application as part of the Advanced Web Programming coursework.',
        id: 'Berpartisipasi dalam kolaborasi tim pengembangan aplikasi web SIAKAD untuk memenuhi proyek akhir mata kuliah Pemrograman Web Lanjutan.',
      },
    ],
    teamContributionNote: {
      en: 'This system was built collaboratively as a group academic project. Features, architecture, and source code reflect joint team work rather than individual authorship of the entire codebase.',
      id: 'Proyek ini merupakan hasil kolaborasi kelompok dalam kegiatan akademik; seluruh fitur, arsitektur, dan kode program dikembangkan secara tim.',
    },
    userFeaturesTitle: {
      en: 'Lecturer & Student Features',
      id: 'Fitur Dosen & Mahasiswa',
    },
    userFeatures: [
      {
        en: 'Lecturer: dedicated dashboard, assigned class management overview, student roster inspection, and student grade entry.',
        id: 'Dosen: dashboard dosen, pengelolaan informasi kelas, informasi daftar mahasiswa, dan penginputan nilai mahasiswa.',
      },
      {
        en: 'Student: student dashboard, Study Plan Card (KRS), course enrollment selection, Study Result Card (KHS), and profile view.',
        id: 'Mahasiswa: dashboard mahasiswa, Kartu Rencana Studi (KRS), pengambilan mata kuliah, Kartu Hasil Studi (KHS), dan informasi profil.',
      },
      {
        en: 'System: authenticated login, Role-Based Access Control (RBAC), server-side input validation, and Laravel session management.',
        id: 'Sistem: autentikasi pengguna, Role-Based Access Control (RBAC), validasi input, serta pengelolaan session Laravel.',
      },
    ],
    adminFeaturesTitle: {
      en: 'Administrator & Backend Architecture',
      id: 'Fitur Administrator & Sistem',
    },
    adminFeatures: [
      {
        en: 'Administrator dashboard summarizing seeded academic counts and role activity logs.',
        id: 'Dashboard administrator beserta ringkasan data akademik dan log aktivitas sistem (activity log).',
      },
      {
        en: 'Full CRUD management for student records, lecturer records, courses, classes, and study programs.',
        id: 'Operasi CRUD pengelolaan data mahasiswa, dosen, mata kuliah, kelas, dan program studi.',
      },
      {
        en: 'Schema versioned with Laravel Database Migrations and populated with Database Seeders plus route middleware guards.',
        id: 'Pengelolaan skema menggunakan Database Migration, Database Seeder, dan proteksi rute menggunakan Middleware.',
      },
    ],
    techStackGroups: [
      {
        label: { en: 'Backend & Architecture', id: 'Backend & Arsitektur' },
        items: [
          'PHP',
          'Laravel',
          'MVC Architecture',
          'Object-Oriented Programming',
          'CRUD Operations',
          'Composer',
        ],
      },
      {
        label: { en: 'Frontend & Database Tools', id: 'Frontend & Perangkat Database' },
        items: ['Blade Template', 'HTML', 'CSS', 'MySQL', 'phpMyAdmin', 'XAMPP', 'Visual Studio Code'],
      },
    ],
    testingSummary: [
      {
        en: 'Based on the coursework practical report, testing verified user authentication flows, CRUD operations across academic records, form validation, and system configuration.',
        id: 'Berdasarkan laporan praktikum, pengujian mencakup verifikasi fungsi login, pengelolaan data akademik, validasi input, serta konfigurasi sistem.',
      },
      {
        en: 'Implementation troubleshooting focused on database setup, Laravel migrations, route definitions, and controller wiring within the local XAMPP development stack.',
        id: 'Kendala teknis yang dibahas meliputi konfigurasi basis data, migration, routing, dan integrasi controller pada lingkungan pengembangan lokal.',
      },
    ],
    resultsStatus: [
      {
        en: 'The application ran cleanly on the local development environment and satisfied all academic coursework objectives. It was built solely for coursework demonstration and has not been deployed or adopted by the official university system.',
        id: 'Aplikasi berhasil dijalankan pada lingkungan pengembangan lokal sesuai tujuan mata kuliah. Aplikasi ini merupakan proyek praktikum dan belum dipublikasikan ataupun digunakan oleh sistem akademik resmi universitas.',
      },
    ],
    gallery: [
      {
        id: 'siakad-login',
        src: '/projects/siakad/login.jpg',
        alt: {
          en: 'SIAKAD web login page with email and password form',
          id: 'Halaman login website SIAKAD',
        },
        caption: {
          en: 'Login Page',
          id: 'Halaman Login',
        },
        variant: 'desktop',
      },
      {
        id: 'siakad-admin-dash',
        src: '/projects/siakad/admin-dashboard.jpg',
        alt: {
          en: 'SIAKAD administrator dashboard displaying academic counts and recent activity log',
          id: 'Dashboard administrator SIAKAD menampilkan ringkasan data dan log aktivitas',
        },
        caption: {
          en: 'Administrator Dashboard',
          id: 'Dashboard Administrator',
        },
        variant: 'desktop',
      },
      {
        id: 'siakad-students',
        src: '/projects/siakad/student-management.jpg',
        alt: {
          en: 'SIAKAD student data management table with seeded dummy records',
          id: 'Halaman pengelolaan data mahasiswa pada SIAKAD',
        },
        caption: {
          en: 'Student Management',
          id: 'Pengelolaan Mahasiswa',
        },
        variant: 'desktop',
      },
      {
        id: 'siakad-lecturers',
        src: '/projects/siakad/lecturer-management.jpg',
        alt: {
          en: 'SIAKAD lecturer data management view',
          id: 'Halaman pengelolaan data dosen pada SIAKAD',
        },
        caption: {
          en: 'Lecturer Management',
          id: 'Pengelolaan Dosen',
        },
        variant: 'desktop',
      },
      {
        id: 'siakad-courses',
        src: '/projects/siakad/course-management.jpg',
        alt: {
          en: 'SIAKAD course catalog management screen',
          id: 'Halaman pengelolaan mata kuliah pada SIAKAD',
        },
        caption: {
          en: 'Course Management',
          id: 'Pengelolaan Mata Kuliah',
        },
        variant: 'desktop',
      },
      {
        id: 'siakad-lecturer-dash',
        src: '/projects/siakad/lecturer-dashboard.jpg',
        alt: {
          en: 'SIAKAD lecturer dashboard view showing assigned courses and classes',
          id: 'Tampilan dashboard dosen pada SIAKAD',
        },
        caption: {
          en: 'Lecturer Dashboard',
          id: 'Dashboard Dosen',
        },
        variant: 'desktop',
      },
      {
        id: 'siakad-grades',
        src: '/projects/siakad/grade-management.jpg',
        alt: {
          en: 'SIAKAD student grade input table for lecturers',
          id: 'Halaman penginputan nilai mahasiswa oleh dosen pada SIAKAD',
        },
        caption: {
          en: 'Grade Entry',
          id: 'Penginputan Nilai',
        },
        variant: 'desktop',
      },
      {
        id: 'siakad-student-dash',
        src: '/projects/siakad/student-dashboard.jpg',
        alt: {
          en: 'SIAKAD student dashboard showing academic status summary',
          id: 'Tampilan dashboard mahasiswa pada SIAKAD',
        },
        caption: {
          en: 'Student Dashboard',
          id: 'Dashboard Mahasiswa',
        },
        variant: 'desktop',
      },
      {
        id: 'siakad-krs',
        src: '/projects/siakad/study-plan.jpg',
        alt: {
          en: 'SIAKAD Kartu Rencana Studi (KRS) course enrollment interface',
          id: 'Halaman Kartu Rencana Studi (KRS) mahasiswa pada SIAKAD',
        },
        caption: {
          en: 'Course Plan Card (KRS)',
          id: 'Kartu Rencana Studi (KRS)',
        },
        variant: 'desktop',
      },
      {
        id: 'siakad-khs',
        src: '/projects/siakad/study-results.jpg',
        alt: {
          en: 'SIAKAD Kartu Hasil Studi (KHS) grade report view',
          id: 'Halaman Kartu Hasil Studi (KHS) mahasiswa pada SIAKAD',
        },
        caption: {
          en: 'Study Result Card (KHS)',
          id: 'Kartu Hasil Studi (KHS)',
        },
        variant: 'desktop',
      },
      {
        id: 'siakad-profile',
        src: '/projects/siakad/profile.jpg',
        alt: {
          en: 'SIAKAD user profile details page with seeded example student data',
          id: 'Halaman informasi profil pengguna pada SIAKAD dengan data simulasi',
        },
        caption: {
          en: 'Profile Page',
          id: 'Halaman Profil',
        },
        variant: 'desktop',
      },
    ],
    nextProjectSlug: 'labbook-fsains',
  },
  {
    slug: 'labbook-fsains',
    route: '/projects/labbook-fsains',
    categories: ['uiux', 'mobile'],
    name: {
      en: 'LabBook FSains',
      id: 'LabBook FSains',
    },
    subtitle: {
      en: 'Laboratory Booking Fakultas Sains',
      id: 'Laboratory Booking Fakultas Sains',
    },
    shortDescription: {
      en: 'An Android application for simplifying laboratory reservations and schedule availability checks at the Faculty of Science, UIN SMH Banten.',
      id: 'Aplikasi Android untuk mempermudah pemesanan laboratorium dan pengecekan ketersediaan jadwal di Fakultas Sains UIN SMH Banten.',
    },
    period: {
      en: 'March – May 2026',
      id: 'Maret – Mei 2026',
    },
    role: {
      en: 'UI/UX Designer',
      id: 'UI/UX Designer',
    },
    projectType: {
      en: 'Team Project',
      id: 'Proyek Kelompok',
    },
    platform: 'Android',
    institution: 'Universitas Islam Negeri Sultan Maulana Hasanuddin Banten',
    developmentMethodology: 'Agile Development',
    status: {
      en: 'Completed',
      id: 'Selesai',
    },
    thumbnail: '/projects/labbook-fsains/welcome-screen.png',
    thumbnailAlt: {
      en: 'LabBook FSains welcome screen displaying the custom app logo and Faculty of Science identity',
      id: 'Tampilan layar pembuka LabBook FSains dengan logo aplikasi dan identitas Laboratorium Fakultas Sains',
    },
    featured: false,
    techBadges: ['UI/UX Design', 'Figma', 'Flutter', 'Supabase', 'Android'],
    overview: [
      {
        en: 'LabBook FSains (Laboratory Booking Fakultas Sains) is an Android-based mobile application designed to digitalize the laboratory schedule booking process at the Faculty of Science, Universitas Islam Negeri Sultan Maulana Hasanuddin Banten.',
        id: 'LabBook FSains merupakan aplikasi mobile berbasis Android yang dirancang untuk mendigitalisasi proses pemesanan jadwal laboratorium Fakultas Sains Universitas Islam Negeri Sultan Maulana Hasanuddin Banten.',
      },
      {
        en: 'Developed by a 6-member team with clearly divided role responsibilities, the application aims to simplify checking laboratory availability, support digital schedule reservations, reduce overlapping practicum bookings, and improve academic facility management efficiency.',
        id: 'Proyek ini dikembangkan secara berkelompok oleh 6 anggota dengan pembagian tanggung jawab sesuai peran masing-masing untuk mempermudah akses informasi ketersediaan jadwal laboratorium, mendukung pemesanan digital, mengurangi potensi bentrokan jadwal, serta meningkatkan efisiensi pengelolaan fasilitas akademik.',
      },
    ],
    problemStatement: [
      {
        en: 'Manual booking records make it difficult to track laboratory schedule availability accurately and increase the risk of conflicting practicum schedules.',
        id: 'Pencatatan pemesanan laboratorium secara manual menyulitkan pengecekan ketersediaan jadwal serta meningkatkan potensi bentrokan jadwal praktikum.',
      },
      {
        en: 'Lack of centralized laboratory information slows down coordination across academic users.',
        id: 'Kurangnya akses informasi yang terpusat menyebabkan proses koordinasi pengelolaan fasilitas akademik kurang efisien.',
      },
    ],
    objectives: [
      {
        en: 'Support easier access to laboratory schedule availability information across science study programs.',
        id: 'Mempermudah akses informasi ketersediaan jadwal laboratorium Fakultas Sains secara terstruktur.',
      },
      {
        en: 'Provide a digital booking workflow that helps reduce scheduling conflicts and supports efficient academic facility administration.',
        id: 'Mendukung proses pemesanan laboratorium secara digital guna mengurangi potensi bentrokan jadwal serta meningkatkan efisiensi pengelolaan fasilitas akademik.',
      },
    ],
    solution: [
      {
        en: 'Built an Android application using Flutter and Supabase following an Agile Development workflow, structured around clean visual screens for onboarding, authentication, laboratory category discovery, and booking submission.',
        id: 'Mengembangkan aplikasi Android menggunakan Flutter dan Supabase melalui pendekatan Agile Development dengan alur layar pembuka, autentikasi pengguna, katalog kategori laboratorium, dan formulir pemesanan jadwal.',
      },
    ],
    personalContribution: [
      {
        en: 'Designed the application user interface using Figma with focus on ease of use and clarity.',
        id: 'Merancang antarmuka aplikasi menggunakan Figma dengan memperhatikan kemudahan penggunaan.',
      },
      {
        en: 'Developed the LabBook FSains logo and visual identity system.',
        id: 'Mengembangkan logo dan identitas visual aplikasi LabBook FSains.',
      },
      {
        en: 'Defined the color palette, application screen backgrounds, and interface layout structure.',
        id: 'Menentukan palet warna, latar belakang, dan tata letak antarmuka aplikasi.',
      },
      {
        en: 'Collaborated closely with the development team to ensure consistent UI implementation across the app.',
        id: 'Berkolaborasi dengan tim pengembang untuk menghasilkan tampilan aplikasi yang konsisten.',
      },
    ],
    personalContributionNote: {
      en: 'Role separation note: Muhammad Fikry contributed primarily as UI/UX Designer and was not responsible for the full frontend code implementation, Supabase backend, or database engineering.',
      id: 'Catatan kontribusi: Kontribusi utama Muhammad Fikry berfokus pada UI/UX Design, dan tidak bertanggung jawab atas keseluruhan implementasi kode frontend, backend, maupun basis data aplikasi.',
    },
    userFeatures: [
      {
        en: 'Welcome screen presenting the LabBook FSains emblem and Faculty of Science identity.',
        id: 'Welcome screen yang menampilkan logo LabBook FSains dan identitas Laboratorium Fakultas Sains.',
      },
      {
        en: 'Login screen for user authentication with email and password inputs.',
        id: 'Halaman login autentikasi pengguna dengan input email dan kata sandi.',
      },
      {
        en: 'Laboratory catalog organized into Informatics/Computer, Physics, Chemistry, Biology, and Mathematics categories.',
        id: 'Katalog laboratorium mencakup bidang Informatika/Komputer, Fisika, Kimia, Biologi, dan Matematika.',
      },
      {
        en: 'Laboratory booking form allowing selection of laboratory type, reservation date, and time slot.',
        id: 'Formulir pemesanan laboratorium berdasarkan pilihan jenis laboratorium, tanggal pemakaian, dan slot waktu.',
      },
    ],
    techStackGroups: [
      {
        label: { en: 'Mobile Development', id: 'Pengembangan Mobile' },
        items: ['Dart', 'Flutter', 'Android'],
      },
      {
        label: { en: 'Backend & Database', id: 'Backend & Basis Data' },
        items: ['Supabase'],
      },
      {
        label: { en: 'Personal Design Tools & Contributions', id: 'Desain & Kontribusi Pribadi' },
        items: ['Figma', 'UI/UX Design', 'Logo Design', 'Visual Identity', 'Color System', 'Interface Layout'],
      },
      {
        label: { en: 'Development Methodology', id: 'Metodologi Pengembangan' },
        items: ['Agile Development'],
      },
    ],
    testingSummary: [
      {
        en: 'The application has been built and verified functionally within the development team across the implemented workflows.',
        id: 'Aplikasi telah selesai dikembangkan dan dijalankan sesuai alur kerja utama oleh tim pengembang.',
      },
    ],
    resultsStatus: [
      {
        en: 'Status: Completed – Unpublished. The Android application has been completed and operates functionally in development, though it has not yet been publicly released or officially adopted for production faculty operations.',
        id: 'Status: Completed – Unpublished. Aplikasi Android telah berhasil dikembangkan dan berfungsi, namun belum dipublikasikan secara umum maupun digunakan secara resmi oleh pihak fakultas.',
      },
    ],
    gallery: [
      {
        id: 'lb-welcome',
        src: '/projects/labbook-fsains/welcome-screen.png',
        alt: {
          en: 'LabBook FSains welcome screen displaying the app logo and Faculty of Science identity',
          id: 'Halaman pembuka LabBook FSains dengan logo dan identitas visual aplikasi',
        },
        caption: {
          en: 'Welcome Screen — Opening screen featuring the app logo and visual identity.',
          id: 'Welcome Screen — Halaman pembuka dengan logo dan identitas visual aplikasi.',
        },
        variant: 'portrait',
      },
      {
        id: 'lb-login',
        src: '/projects/labbook-fsains/login-screen.jpg',
        alt: {
          en: 'LabBook FSains login screen with email and password fields',
          id: 'Tampilan halaman login LabBook FSains menggunakan email dan kata sandi',
        },
        caption: {
          en: 'Login Screen — Authentication view with email and password inputs.',
          id: 'Halaman Login — Tampilan login menggunakan email dan kata sandi.',
        },
        variant: 'portrait',
      },
      {
        id: 'lb-catalog',
        src: '/projects/labbook-fsains/laboratory-catalog.png',
        alt: {
          en: 'LabBook FSains laboratory catalog displaying five available science lab categories',
          id: 'Daftar kategori laboratorium pada katalog LabBook FSains',
        },
        caption: {
          en: 'Laboratory Catalog — List of available laboratory categories.',
          id: 'Katalog Laboratorium — Daftar kategori laboratorium yang tersedia.',
        },
        variant: 'portrait',
      },
      {
        id: 'lb-booking',
        src: '/projects/labbook-fsains/booking-screen.png',
        alt: {
          en: 'LabBook FSains booking form with laboratory, date, and time selectors',
          id: 'Tampilan formulir pemilihan laboratorium, tanggal, dan waktu penggunaan',
        },
        caption: {
          en: 'Booking Form — Screen for selecting laboratory, date, and usage time.',
          id: 'Formulir Pemesanan — Tampilan pemilihan laboratorium, tanggal, dan waktu penggunaan.',
        },
        variant: 'portrait',
      },
    ],
    nextProjectSlug: 'scholar-indo',
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectData | undefined {
  return projectsData.find((p) => p.slug === slug);
}
