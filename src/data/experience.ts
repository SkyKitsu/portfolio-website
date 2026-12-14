import type { ExperienceItem } from '@/types/portfolio';

export const experienceData: ExperienceItem[] = [
  // 1. Akademik
  {
    id: 'asprak-fisdas',
    group: 'academic',
    title: {
      en: 'Basic Physics Lab Assistant',
      id: 'Asisten Praktikum Fisika Dasar',
    },
    organization: 'Universitas Islam Negeri Sultan Maulana Hasanuddin Banten',
    location: 'Serang, Banten',
    period: {
      en: 'September – December 2025',
      id: 'September – Desember 2025',
    },
    featuredOnHome: true,
    responsibilities: [
      {
        en: 'Explained concepts and experimental procedures to students before lab sessions.',
        id: 'Menjelaskan materi dan prosedur praktikum kepada mahasiswa.',
      },
      {
        en: 'Prepared laboratory equipment and materials prior to each session.',
        id: 'Menyiapkan alat dan bahan praktikum.',
      },
      {
        en: 'Guided students during hands-on experiments and data collection.',
        id: 'Mendampingi mahasiswa selama percobaan dan pengambilan data.',
      },
      {
        en: 'Reviewed practicum reports and assisted in proctoring lab exams.',
        id: 'Memeriksa laporan praktikum serta membantu pelaksanaan dan pengawasan ujian.',
      },
      {
        en: 'Arranged lab schedules and coordinated directly with the supervising lecturer.',
        id: 'Mengatur jadwal praktikum dan berkoordinasi dengan dosen pengampu.',
      },
    ],
    media: [
      {
        id: 'exp-asprak-2',
        type: 'image',
        src: '/experience/asprak-2.jpeg',
        focalClassName: 'object-center',
        alt: {
          en: 'Lab assistant guiding students inside the Basic Physics classroom',
          id: 'Pendampingan mahasiswa pada sesi Praktikum Fisika Dasar',
        },
        caption: {
          en: 'Practicum session mentoring.',
          id: 'Pendampingan praktikum.',
        },
      },
      {
        id: 'exp-asprak-4',
        type: 'image',
        src: '/experience/asprak-4.jpeg',
        focalClassName: 'object-center',
        alt: {
          en: 'Students collecting physics experiment data in the laboratory',
          id: 'Mahasiswa mencatat dan mengambil data percobaan di laboratorium',
        },
        caption: {
          en: 'Experiment data collection.',
          id: 'Pengambilan data percobaan.',
        },
      },
      {
        id: 'exp-asprak-1',
        type: 'image',
        src: '/experience/asprak-1.jpeg',
        focalClassName: 'object-top',
        alt: {
          en: 'Lab assistants explaining practicum concepts on the whiteboard',
          id: 'Asisten praktikum menjelaskan materi di papan tulis',
        },
        caption: {
          en: 'Explaining practicum concepts.',
          id: 'Penjelasan materi praktikum.',
        },
      },
      {
        id: 'exp-asprak-5',
        type: 'image',
        src: '/experience/asprak-5.jpeg',
        focalClassName: 'object-center',
        alt: {
          en: 'Supervising student groups taking measurements at lab benches',
          id: 'Pendampingan mahasiswa saat melakukan pengukuran praktikum',
        },
        caption: {
          en: 'Supervising lab measurements.',
          id: 'Pendampingan pengukuran.',
        },
      },
    ],
  },

  // 2. Relawan (diurutkan terbaru ke terlama)
  {
    id: 'mentor-japanese-online',
    group: 'volunteer',
    title: {
      en: 'Japanese Language Mentor – Online Class',
      id: 'Mentor Bahasa Jepang – Kelas Daring',
    },
    organization: 'Scholar Indo',
    period: {
      en: 'January – May 2026',
      id: 'Januari – Mei 2026',
    },
    featuredOnHome: true,
    responsibilities: [
      {
        en: 'Taught beginner Japanese weekly to 34 participants via online sessions.',
        id: 'Mengajar bahasa Jepang tingkat dasar kepada 34 peserta melalui kelas daring setiap minggu.',
      },
      {
        en: 'Prepared presentation slides and structured learning materials.',
        id: 'Menyiapkan materi presentasi dan bahan pembelajaran.',
      },
      {
        en: 'Reviewed assignments and monitored student participation and progress.',
        id: 'Memeriksa tugas serta memantau keaktifan dan perkembangan belajar peserta.',
      },
      {
        en: 'Joined monthly evaluations with co-mentors and bi-monthly team coordination meetings.',
        id: 'Mengikuti rapat evaluasi bulanan bersama co-mentor dan rapat koordinasi setiap dua bulan.',
      },
      {
        en: 'Helped plan and evaluate ongoing learning activities.',
        id: 'Membantu perencanaan dan evaluasi kegiatan pembelajaran.',
      },
    ],
    media: [
      {
        id: 'exp-scholar-online-img',
        type: 'image',
        src: '/experience/scholar-indo-online.webp',
        focalClassName: 'object-center',
        alt: {
          en: 'Online basic Japanese class mentoring session via Google Meet',
          id: 'Sesi kelas daring bahasa Jepang melalui Google Meet',
        },
        caption: {
          en: 'Online Japanese class session.',
          id: 'Kelas bahasa Jepang daring.',
        },
      },
    ],
  },
  {
    id: 'volunteer-japanese-offline',
    group: 'volunteer',
    title: {
      en: 'Japanese Language Instructor – In-Person Class',
      id: 'Pengajar Bahasa Jepang – Kelas Tatap Muka',
    },
    organization: 'Scholar Indo',
    location: 'Serang, Banten',
    period: {
      en: 'September – December 2025',
      id: 'September – Desember 2025',
    },
    featuredOnHome: true,
    responsibilities: [
      {
        en: 'Taught beginner Japanese in person to around 7 participants.',
        id: 'Mengajar bahasa Jepang tingkat dasar kepada sekitar 7 peserta secara tatap muka.',
      },
      {
        en: 'Prepared teaching materials aligned with the course module.',
        id: 'Menyiapkan materi pembelajaran sesuai modul.',
      },
      {
        en: 'Tracked attendance, evaluated learning progress, and maintained an engaging classroom.',
        id: 'Mengelola kehadiran, melakukan penilaian, dan menjaga suasana kelas tetap kondusif.',
      },
      {
        en: 'Participated in community events, including the Kantin 2K social program.',
        id: 'Berpartisipasi dalam kegiatan komunitas, termasuk program sosial Kantin 2K.',
      },
    ],
    media: [
      {
        id: 'exp-scholar-offline-video',
        type: 'video',
        src: '/experience/scholar-indo-offline.mp4',
        poster: '/experience/posters/scholar-indo-offline-poster.jpg',
        focalClassName: 'object-[50%_60%]',
        alt: {
          en: 'In-person Japanese class documentation with Scholar Indo learners',
          id: 'Video dokumentasi kelas bahasa Jepang tatap muka',
        },
        caption: {
          en: 'In-person Japanese class.',
          id: 'Kelas bahasa Jepang tatap muka.',
        },
      },
      {
        id: 'exp-kantin-2k-video',
        type: 'video',
        src: '/experience/kantin-2k.mp4',
        poster: '/experience/posters/kantin-2k-poster.jpg',
        focalClassName: 'object-[50%_45%]',
        alt: {
          en: 'Kantin 2K community social activity booth documentation',
          id: 'Video dokumentasi kegiatan sosial Kantin 2K Scholar Indo',
        },
        caption: {
          en: 'Kantin 2K social program.',
          id: 'Kegiatan sosial Kantin 2K.',
        },
      },
    ],
  },

  // 3. Organisasi & Kepanitiaan (diurutkan terbaru ke terlama)
  {
    id: 'pj-catur-festology',
    group: 'organization',
    title: {
      en: 'Chess Competition Person-in-Charge – Festology',
      id: 'Penanggung Jawab Lomba Catur – Festology',
    },
    organization: 'DEMA Fakultas Sains UIN SMH Banten',
    period: {
      en: 'November 2025',
      id: 'November 2025',
    },
    responsibilities: [
      {
        en: 'Organized a faculty-level chess competition with 6 participants.',
        id: 'Menyelenggarakan lomba catur tingkat fakultas yang diikuti oleh 6 peserta.',
      },
      {
        en: 'Drafted technical guidelines, operational procedures, and tournament rules.',
        id: 'Menyusun petunjuk teknis, petunjuk pelaksanaan, dan tata tertib perlombaan.',
      },
      {
        en: 'Coordinated with the event chairperson from preparation through execution.',
        id: 'Berkoordinasi dengan ketua pelaksana selama persiapan hingga pelaksanaan lomba.',
      },
    ],
    media: [
      {
        id: 'exp-festology-chess-video',
        type: 'video',
        src: '/experience/panitia-catur-festology.mp4',
        poster: '/experience/posters/panitia-catur-festology-poster.jpg',
        focalClassName: 'object-[50%_48%]',
        alt: {
          en: 'Festology faculty chess competition documentation video',
          id: 'Video pelaksanaan lomba catur Festology Fakultas Sains',
        },
        caption: {
          en: 'Festology chess competition.',
          id: 'Pelaksanaan lomba catur Festology.',
        },
      },
      {
        id: 'exp-dema-fsains-1',
        type: 'image',
        src: '/experience/dema-fsains-1.webp',
        focalClassName: 'object-[50%_62%]',
        alt: {
          en: 'DEMA Faculty of Science student committee group photo',
          id: 'Foto kebersamaan tim panitia DEMA Fakultas Sains',
        },
        caption: {
          en: 'DEMA Faculty of Science team.',
          id: 'Kebersamaan tim DEMA Fakultas Sains.',
        },
      },
    ],
  },
  {
    id: 'moderator-graduation',
    group: 'organization',
    title: {
      en: 'Moderator – Japanese Class Graduation Event',
      id: 'Moderator Acara Kelulusan Kelas Bahasa Jepang',
    },
    organization: 'Scholar Indo',
    period: {
      en: 'July 2025',
      id: 'Juli 2025',
    },
    responsibilities: [
      {
        en: 'Moderated the Japanese class graduation ceremony attended by around 12 participants.',
        id: 'Memandu acara kelulusan kelas bahasa Jepang yang dihadiri sekitar 12 peserta.',
      },
      {
        en: 'Coordinated with guest speakers and prepared and handed out graduation certificates.',
        id: 'Berkoordinasi dengan narasumber serta menyiapkan dan membagikan sertifikat kelulusan.',
      },
    ],
  },
  {
    id: 'koor-komunikasi-fski',
    group: 'organization',
    title: {
      en: 'Communications Coordinator – Scientific Writing Seminar',
      id: 'Koordinator Komunikasi Seminar Kepenulisan Ilmiah',
    },
    organization: 'DEMA Fakultas Sains UIN SMH Banten',
    activity: 'Forum Studi Kasus Ilmiah',
    period: {
      en: 'April 2025',
      id: 'April 2025',
    },
    responsibilities: [
      {
        en: 'Served as the main contact between the committee and seminar speakers.',
        id: 'Menjadi penghubung antara panitia dan narasumber seminar.',
      },
      {
        en: 'Promoted the event by sharing informational posters.',
        id: 'Membantu publikasi kegiatan melalui penyebaran poster.',
      },
      {
        en: 'Assisted the moderator during the audience Q&A session.',
        id: 'Mendampingi moderator selama sesi tanya jawab.',
      },
    ],
    media: [
      {
        id: 'exp-fosi-img',
        type: 'image',
        src: '/experience/fosi.webp',
        focalClassName: 'object-center',
        alt: {
          en: 'Online Scientific Writing Seminar session via Google Meet',
          id: 'Dokumentasi Seminar Kepenulisan Ilmiah melalui Google Meet',
        },
        caption: {
          en: 'Scientific Writing Seminar.',
          id: 'Seminar Kepenulisan Ilmiah.',
        },
      },
    ],
  },
  {
    id: 'moderator-ngabuburit',
    group: 'organization',
    title: {
      en: 'Moderator – Ngabuburit Bareng Scholar Indo',
      id: 'Moderator Ngabuburit Bareng Scholar Indo',
    },
    organization: 'Scholar Indo',
    period: {
      en: 'March 2024',
      id: 'Maret 2024',
    },
    responsibilities: [
      {
        en: 'Hosted a Ramadan session featuring a guest speaker from Japan.',
        id: 'Memandu acara Ramadan bersama narasumber asal Jepang.',
      },
      {
        en: 'Led the discussion and audience Q&A session.',
        id: 'Memandu diskusi dan sesi tanya jawab bersama peserta.',
      },
    ],
  },
];
