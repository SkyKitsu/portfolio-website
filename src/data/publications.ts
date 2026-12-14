import type { PublicationItem } from '@/types/portfolio';
import { siteConfig } from './siteConfig';

export const publicationsData: PublicationItem[] = [
  {
    id: 'jati-febi-pentest-2026',
    title: 'Analisis Keamanan Website FEBI UIN SMH Banten Menggunakan Penetration Testing',
    journal: 'JATI (Jurnal Mahasiswa Teknik Informatika)',
    volume: '10',
    number: '1',
    pages: '1561–1567',
    publishedDate: {
      en: 'February 2026',
      id: 'Februari 2026',
    },
    accreditation: {
      en: 'SINTA 4',
      id: 'SINTA 4',
    },
    authorPosition: {
      en: 'Third Author (Co-Author)',
      id: 'Penulis Ketiga (Co-Author)',
    },
    authors: [
      'Chendri Irawan Satrio Nugroho',
      "Ibnu Mas'ud",
      'Muhammad Fikry',
      'Dedi Miftah Nabhatul F',
      'Nayla Rahmanidzfah',
      'Ratu Salma Erliani',
      'Alief Ibrahimauviq',
      'Eka Agustiyan',
    ],
    abstract: {
      en: 'Website security is an important aspect of maintaining the confidentiality, integrity, and availability of information, particularly in educational institutions that manage public and academic data. The website of the Faculty of Islamic Economics and Business (FEBI) at UIN Sultan Maulana Hasanuddin Banten serves as an information medium and digital service for the academic community and the general public. The problem addressed in this study is that the security level of the FEBI UIN SMH Banten website and the potential vulnerabilities present in the system were not yet known. Therefore, this study aims to analyze the security of the FEBI UIN SMH Banten website through a system security evaluation and testing process. The method used in this study is penetration testing conducted in a testing environment for academic purposes. Testing focused on identifying potential vulnerabilities, system configurations, and security gaps that pose risks to website data and services. The results showed several potential vulnerabilities with varying levels of risk. These findings are expected to serve as evaluation material and improvement recommendations for system administrators in strengthening website security against cybersecurity threats.',
      id: 'Keamanan website merupakan aspek penting dalam menjaga kerahasiaan, integritas, dan ketersediaan informasi, khususnya pada institusi pendidikan yang mengelola data publik dan akademik. Website Fakultas Ekonomi dan Bisnis Islam (FEBI) UIN Sultan Maulana Hasanuddin Banten berperan sebagai media informasi dan layanan digital bagi civitas akademika maupun masyarakat umum. Permasalahan dalam penelitian ini adalah belum diketahuinya tingkat keamanan website FEBI UIN SMH Banten serta potensi kerentanan yang terdapat pada sistem. Oleh karena itu, penelitian ini bertujuan untuk menganalisis keamanan website FEBI UIN SMH Banten melalui proses evaluasi dan pengujian keamanan sistem. Metode yang digunakan dalam penelitian ini adalah penetration testing yang dilakukan pada lingkungan pengujian untuk tujuan akademik. Pengujian difokuskan pada identifikasi potensi kerentanan, konfigurasi sistem, serta celah keamanan yang berisiko terhadap data dan layanan website. Hasil penelitian menunjukkan adanya beberapa potensi kerentanan dengan tingkat risiko yang bervariasi. Temuan tersebut diharapkan dapat menjadi bahan evaluasi dan rekomendasi perbaikan bagi pengelola sistem dalam upaya meningkatkan keamanan website terhadap ancaman keamanan siber.',
    },
    contribution: [
      {
        en: 'Conducted website security testing using passive penetration testing methods.',
        id: 'Melakukan pengujian keamanan website menggunakan metode penetration testing pasif.',
      },
      {
        en: 'Analyzed testing results and categorized findings based on risk severity.',
        id: 'Menganalisis hasil pengujian dan mengelompokkan temuan berdasarkan tingkat risiko.',
      },
      {
        en: 'Assisted in identifying potential system vulnerabilities and formulating remediation recommendations.',
        id: 'Membantu mengidentifikasi potensi kerentanan sistem dan menyusun rekomendasi perbaikan.',
      },
    ],
    articlePdfPath: '/documents/publications/jati-analisis-keamanan-website-febi.pdf',
    loaPdfPath: '/documents/publications/jati-loa-muhammad-fikry.pdf',
    officialUrl: siteConfig.jatiPublicationUrl || undefined,
    citationApa:
      "Nugroho, C. I. S., Mas'ud, I., Fikry, M., Nabhatul F, D. M., Rahmanidzfah, N., Erliani, R. S., Ibrahimauviq, A., & Agustiyan, E. (2026). Analisis Keamanan Website FEBI UIN SMH Banten Menggunakan Penetration Testing. JATI (Jurnal Mahasiswa Teknik Informatika), 10(1), 1561–1567.",
    citationBibtex: `@article{nugroho2026analisis,
  title={Analisis Keamanan Website FEBI UIN SMH Banten Menggunakan Penetration Testing},
  author={Nugroho, Chendri Irawan Satrio and Mas'ud, Ibnu and Fikry, Muhammad and Nabhatul F, Dedi Miftah and Rahmanidzfah, Nayla and Erliani, Ratu Salma and Ibrahimauviq, Alief and Agustiyan, Eka},
  journal={JATI (Jurnal Mahasiswa Teknik Informatika)},
  volume={10},
  number={1},
  pages={1561--1567},
  year={2026},
  month={feb}
}`,
  },
];
