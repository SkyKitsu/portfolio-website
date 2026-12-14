import type { CertificateItem, TrainingItem } from '@/types/portfolio';

export const trainingsData: TrainingItem[] = [
  {
    id: 'dicoding-backend-js',
    title: 'Belajar Back-End Pemula dengan JavaScript',
    provider: 'Dicoding',
    period: {
      en: 'November 2026',
      id: 'November 2026',
    },
    type: {
      en: 'Self-Paced Online Course',
      id: 'Kursus Daring Mandiri (Self-Paced)',
    },
    bullets: [
      {
        en: 'Studied back-end development fundamentals with JavaScript, Node.js, HTTP, and REST APIs.',
        id: 'Mempelajari dasar pengembangan back-end menggunakan JavaScript, Node.js, HTTP, dan REST API.',
      },
      {
        en: 'Built the Bookshelf API using Express.js with CRUD operations, validation, search, and book filtering.',
        id: 'Mengembangkan Bookshelf API menggunakan Express.js dengan fitur CRUD, validasi, pencarian, dan penyaringan data buku.',
      },
      {
        en: 'Performed API testing using Postman with 104 tests passing.',
        id: 'Melakukan pengujian API menggunakan Postman dengan hasil 104 pengujian berhasil.',
      },
    ],
  },
  {
    id: 'dicoding-frontend-web',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    provider: 'Dicoding',
    period: {
      en: 'September 2026',
      id: 'September 2026',
    },
    type: {
      en: 'Self-Paced Online Course',
      id: 'Kursus Daring Mandiri (Self-Paced)',
    },
    bullets: [
      {
        en: 'Studied front-end development fundamentals, DOM manipulation, BOM, and events.',
        id: 'Mempelajari dasar pengembangan front-end, manipulasi DOM, BOM, dan event.',
      },
      {
        en: 'Built responsive and interactive web interfaces.',
        id: 'Membuat tampilan web yang responsif dan interaktif.',
      },
      {
        en: 'Applied Web Storage for storing data in the browser.',
        id: 'Menerapkan Web Storage untuk penyimpanan data di browser.',
      },
    ],
  },
  {
    id: 'asprak-k3-lab-2025',
    title: 'Pelatihan Asisten Praktikum Laboratorium (K3)',
    provider: 'Fakultas Sains UIN SMH Banten & CV. Pudak Scientific',
    period: {
      en: '29 October 2025',
      id: '29 Oktober 2025',
    },
    type: {
      en: 'Laboratory Training',
      id: 'Pelatihan Laboratorium',
    },
    bullets: [
      {
        en: 'Studied occupational health and safety (OHS/K3) principles in the laboratory.',
        id: 'Mempelajari prinsip keselamatan dan kesehatan kerja (K3) di laboratorium.',
      },
      {
        en: 'Understood the importance of preventing risks and incidents during laboratory sessions.',
        id: 'Memahami pentingnya pencegahan risiko dan insiden selama kegiatan praktikum.',
      },
      {
        en: 'Strengthened workplace safety awareness for laboratory assistants to maintain a safe and healthy lab environment.',
        id: 'Meningkatkan pemahaman tentang keselamatan kerja bagi asisten praktikum untuk menciptakan lingkungan laboratorium yang aman dan sehat.',
      },
    ],
  },
];

export const certificatesData: CertificateItem[] = [
  {
    id: 'cert-dicoding-backend',
    title: 'Belajar Back-End Pemula dengan JavaScript',
    issuer: 'Dicoding Indonesia',
    issuedDate: {
      en: '22 November 2026',
      id: '22 November 2026',
    },
    validUntil: {
      en: '22 November 2029',
      id: '22 November 2029',
    },
    score: '100/100',
    credentialId: 'GRX503RY2Z0M',
    verifyUrl: 'https://www.dicoding.com/certificates/GRX503RY2Z0M',
    filePath: '/documents/certificates/dicoding-backend-pemula.pdf',
    thumbnailPath: '/images/certificates/dicoding-backend-pemula.webp',
    fileType: 'pdf',
    category: 'technical',
  },
  {
    id: 'cert-dicoding-frontend',
    title: 'Belajar Membuat Front-End Web untuk Pemula',
    issuer: 'Dicoding Indonesia',
    issuedDate: {
      en: '15 September 2026',
      id: '15 September 2026',
    },
    validUntil: {
      en: '15 September 2029',
      id: '15 September 2029',
    },
    score: '96/100',
    credentialId: '4EXGJNR01XRL',
    verifyUrl: 'https://www.dicoding.com/certificates/4EXGJNR01XRL',
    filePath: '/documents/certificates/dicoding-frontend-pemula.pdf',
    thumbnailPath: '/images/certificates/dicoding-frontend-pemula.webp',
    fileType: 'pdf',
    category: 'technical',
  },
  {
    id: 'cert-dicoding-js-basic',
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Indonesia',
    issuedDate: {
      en: '12 September 2026',
      id: '12 September 2026',
    },
    validUntil: {
      en: '12 September 2029',
      id: '12 September 2029',
    },
    credentialId: '0LZ0J93G0X65',
    verifyUrl: 'https://www.dicoding.com/certificates/0LZ0J93G0X65',
    filePath: '/documents/certificates/dicoding-dasar-javascript.pdf',
    thumbnailPath: '/images/certificates/dicoding-dasar-javascript.webp',
    fileType: 'pdf',
    category: 'technical',
  },
  {
    id: 'cert-scholar-online',
    title: 'Mentor of Japanese Class Level Basic (Online Class)',
    issuer: 'Scholar.Indo',
    activityPeriod: {
      en: 'January – May 2026',
      id: 'Januari – Mei 2026',
    },
    issuedDate: {
      en: 'January – May 2026 Period',
      id: 'Periode Januari – Mei 2026',
    },
    credentialId: 'SIF/VOL/2026/EDU/JPN/M046',
    filePath: '/documents/certificates/scholar-indo-mentor-online-2026.pdf',
    thumbnailPath: '/images/certificates/scholar-indo-mentor-online-2026.webp',
    fileType: 'pdf',
    category: 'volunteer',
  },
  {
    id: 'cert-idn-dart',
    title: 'Pemrograman Dart Dasar',
    issuer: 'ID-Networkers (IDN.ID)',
    issuedDate: {
      en: 'Issue date not listed (Valid until 19 April 2029)',
      id: 'Tanggal terbit tidak tercantum (Berlaku hingga 19 April 2029)',
    },
    validUntil: {
      en: '19 April 2029',
      id: '19 April 2029',
    },
    credentialId: 'IDN-1776596907-4210-76111',
    verifyUrl: 'https://lms.idn.id/cert-verification',
    filePath: '/documents/certificates/idn-pemrograman-dart-dasar.pdf',
    thumbnailPath: '/images/certificates/idn-pemrograman-dart-dasar.webp',
    fileType: 'pdf',
    category: 'technical',
  },
  {
    id: 'cert-dicoding-solid',
    title: 'Belajar Prinsip Pemrograman SOLID',
    issuer: 'Dicoding Indonesia',
    issuedDate: {
      en: '18 April 2026',
      id: '18 April 2026',
    },
    validUntil: {
      en: '18 April 2029',
      id: '18 April 2029',
    },
    credentialId: 'MEPJO9J5WZ3V',
    verifyUrl: 'https://www.dicoding.com/certificates/MEPJO9J5WZ3V',
    filePath: '/documents/certificates/dicoding-prinsip-solid.pdf',
    thumbnailPath: '/images/certificates/dicoding-prinsip-solid.webp',
    fileType: 'pdf',
    category: 'technical',
  },
  {
    id: 'cert-dicoding-java',
    title: 'Memulai Pemrograman Dengan Java',
    issuer: 'Dicoding Indonesia',
    issuedDate: {
      en: '18 April 2026',
      id: '18 April 2026',
    },
    validUntil: {
      en: '18 April 2029',
      id: '18 April 2029',
    },
    credentialId: 'RVZK0EL9OZD5',
    verifyUrl: 'https://www.dicoding.com/certificates/RVZK0EL9OZD5',
    filePath: '/documents/certificates/dicoding-pemrograman-java.pdf',
    thumbnailPath: '/images/certificates/dicoding-pemrograman-java.webp',
    fileType: 'pdf',
    category: 'technical',
  },
  {
    id: 'cert-asprak-fisdas',
    title: 'Asisten Praktikum Fisika Dasar',
    subtitle: {
      en: 'Basic Physics Laboratory Assistant (Chemistry Study Program)',
      id: 'Asisten Praktikum Fisika Dasar (Prodi Kimia)',
    },
    issuer: 'Fakultas Sains – Universitas Islam Negeri Sultan Maulana Hasanuddin Banten',
    issuedDate: {
      en: '17 December 2025',
      id: '17 Desember 2025',
    },
    credentialId: '618/Un.17/F.VI.L/PP.00.9/12/2025',
    filePath: '/documents/certificates/asprak-fisika-dasar-2025.jpeg',
    thumbnailPath: '/images/certificates/asprak-fisika-dasar-2025.webp',
    fileType: 'image',
    category: 'academic',
  },
  {
    id: 'cert-scholar-offline',
    title: 'Mentor Kelas Basic Bahasa Jepang – Kelas Offline',
    issuer: 'Yayasan Rumah Belajar Gratis Scholar.Indo',
    activityPeriod: {
      en: '4-month teaching period (Completed December 2025)',
      id: 'Periode mengajar 4 bulan (Selesai Desember 2025)',
    },
    issuedDate: {
      en: 'December 2025',
      id: 'Desember 2025',
    },
    credentialId: 'AHU-0013249.AH.01.04. TAHUN 2023',
    filePath: '/documents/certificates/scholar-indo-mentor-offline-2025.png',
    thumbnailPath: '/images/certificates/scholar-indo-mentor-offline-2025.webp',
    fileType: 'image',
    category: 'volunteer',
    dateNote: {
      en: 'Certificate recognizes a 4-month offline teaching contribution; December 2025 completion date per owner record.',
      id: 'Sertifikat mencatat kontribusi mengajar kelas offline selama 4 bulan; bulan Desember 2025 sesuai catatan pemilik.',
    },
  },
  {
    id: 'cert-pelatihan-asprak-pudak',
    title: 'Pelatihan Asisten Praktikum Laboratorium Fakultas Sains (K3 Laboratorium)',
    subtitle: {
      en: 'Faculty of Science Laboratory Assistant Training with CV. Pudak Scientific',
      id: 'Pelatihan Asisten Praktikum Laboratorium Bersama CV. Pudak Scientific',
    },
    issuer: 'Fakultas Sains UIN SMH Banten & CV. Pudak Scientific',
    issuedDate: {
      en: '29 October 2025',
      id: '29 Oktober 2025',
    },
    credentialId: '558/Un.17/F.VI.L/PP.00.9/11/2025',
    filePath: '/documents/certificates/pelatihan-asprak-pudak-2025.jpeg',
    thumbnailPath: '/images/certificates/pelatihan-asprak-pudak-2025.webp',
    fileType: 'image',
    category: 'academic',
  },
];
