import type { ProfileData } from '@/types/portfolio';

export const profileData: ProfileData = {
  name: 'Muhammad Fikry',
  title: {
    en: 'Informatics Student | Aspiring Software Engineer',
    id: 'Mahasiswa Informatika | Aspiring Software Engineer',
  },
  location: {
    en: 'Bogor, West Java, Indonesia',
    id: 'Bogor, Jawa Barat, Indonesia',
  },
  university: 'Universitas Islam Negeri Sultan Maulana Hasanuddin Banten',
  program: {
    en: 'Undergraduate Informatics Student',
    id: 'Mahasiswa S1 Informatika',
  },
  educationPeriod: {
    en: 'September 2024 – Present',
    id: 'September 2024 – Sekarang',
  },
  gpa: '3.82/4.00',
  photoPath: '/images/profile/muhammad-fikry.jpeg',
  interests: [
    { en: 'Software Engineering', id: 'Software Engineering' },
    { en: 'Web Development', id: 'Web Development' },
    { en: 'Mobile Application Development', id: 'Pengembangan Aplikasi Mobile' },
    { en: 'Internet of Things (IoT)', id: 'Internet of Things (IoT)' },
  ],
  heroBio: {
    en: "I'm interested in web development, mobile application development, and the Internet of Things. I enjoy learning new technologies and applying them through various projects.",
    id: 'Saya memiliki minat dalam pengembangan web, aplikasi mobile, dan Internet of Things. Saya senang mempelajari teknologi baru serta menerapkannya melalui berbagai proyek.',
  },
  aboutBio: [
    {
      en: "I'm an Informatics student at Sultan Maulana Hasanuddin State Islamic University Banten, with a focus on web development and an interest in software engineering, mobile application development, and the Internet of Things.",
      id: 'Saya adalah mahasiswa Informatika di Universitas Islam Negeri Sultan Maulana Hasanuddin Banten dengan fokus pada pengembangan web dan minat dalam Software Engineering, pengembangan aplikasi mobile, serta Internet of Things.',
    },
    {
      en: "Beyond developing my technical skills through academic and independent projects, I also strengthen my communication, teamwork, and leadership skills through academic activities, volunteering, and event committees. I'm committed to continuous learning as I work toward a career in software engineering.",
      id: 'Selain mengembangkan kemampuan teknis melalui proyek akademik dan independen, saya juga mengasah kemampuan komunikasi, kerja sama tim, dan kepemimpinan melalui kegiatan akademik, kerelawanan, dan kepanitiaan. Saya ingin terus belajar dan berkembang untuk membangun karier sebagai Software Engineer.',
    },
  ],
  careerGoal: {
    en: "I'm interested in pursuing a career as a Software Engineer and continuously improving my software development skills. I'm open to internship opportunities and collaboration on technology projects.",
    id: 'Saya tertarik untuk berkarier sebagai Software Engineer dan terus memperdalam kemampuan dalam pengembangan perangkat lunak. Saya terbuka untuk kesempatan magang dan kolaborasi dalam berbagai proyek teknologi.',
  },
  languages: [
    {
      name: { en: 'Indonesian', id: 'Bahasa Indonesia' },
      level: { en: 'Native', id: 'Penutur Asli' },
    },
    {
      name: { en: 'English', id: 'Bahasa Inggris' },
      level: { en: 'Passive', id: 'Pasif' },
    },
    {
      name: { en: 'Japanese', id: 'Bahasa Jepang' },
      level: { en: 'Basic', id: 'Dasar' },
    },
  ],
  softSkills: [
    { en: 'Communication', id: 'Komunikasi' },
    { en: 'Teamwork', id: 'Kerja Sama Tim' },
    { en: 'Leadership', id: 'Kepemimpinan' },
    { en: 'Problem Solving', id: 'Pemecahan Masalah' },
    { en: 'Critical Thinking', id: 'Berpikir Kritis' },
    { en: 'Time Management', id: 'Manajemen Waktu' },
    { en: 'Adaptability', id: 'Kemampuan Beradaptasi' },
    { en: 'Presentation', id: 'Presentasi' },
    { en: 'Project Coordination', id: 'Koordinasi Proyek' },
  ],
};
