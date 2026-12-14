import type { SiteConfig } from '@/types/portfolio';

/**
 * Centralized configuration for contact details, external links, and downloadable assets.
 * Leave optional external URLs as empty strings ("") until verified and ready for public release;
 * the UI automatically hides buttons/links whose URLs are empty.
 */
export const siteConfig: SiteConfig = {
  siteName: 'Muhammad Fikry',
  domain: 'muhammadfikry.my.id',
  canonicalOrigin: 'https://muhammadfikry.my.id',
  email: 'muhammadfikry687@gmail.com',
  whatsappUrl:
    'https://wa.me/6285740152304?text=Halo%20Fikry%2C%20saya%20menghubungi%20Anda%20melalui%20website%20portofolio',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-fikry-undefined-0a3a09451',
  githubUrl: 'https://github.com/SkyKitsu',
  instagramUrl: 'https://www.instagram.com/zenfikk/',
  cvPdfPath: '', // Fill with public redacted CV PDF path when ready (e.g., /documents/cv/CV-Muhammad-Fikry.pdf)
  scholarIndoDemoUrl: 'https://scholar-indo-demo.icy-firefly-9325.workers.dev/',
  scholarIndoRepoUrl: '', // Fill when public repository URL is available
  falakQiblaApkUrl:
    'https://drive.google.com/file/d/1rndAr0ITfKqtE2RZe-8XeXka-XnbIRQb/view?usp=sharing',
  falakQiblaRepoUrl: '', // Fill when public repository URL is available
  falakQiblaVideoUrl: 'https://youtu.be/Uag6d-IInlM',
  falakQiblaYoutubeEmbedUrl: 'https://www.youtube-nocookie.com/embed/Uag6d-IInlM',
  smartParkingRepoUrl: '', // Fill when public repository URL is available
  smartParkingVideoUrl: '/projects/smart-parking/video-demonstrasi.mp4',
  jatiPublicationUrl: '', // Fill with official JATI article URL when available
  falakQiblaPaperPdfPath: '/documents/projects/falak-qibla-manuscript.pdf',
  smartParkingPaperPdfPath: '/documents/projects/smart-parking-manuscript.pdf',
};
