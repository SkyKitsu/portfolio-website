import type { TechnicalSkill, ToolGroup } from '@/types/portfolio';

export const technicalSkills: TechnicalSkill[] = [
  // Intermediate
  { id: 'html', name: { en: 'HTML', id: 'HTML' }, level: 'intermediate' },
  { id: 'css', name: { en: 'CSS', id: 'CSS' }, level: 'intermediate' },
  { id: 'sql-db', name: { en: 'SQL & Database', id: 'SQL & Basis Data' }, level: 'intermediate' },
  { id: 'testing', name: { en: 'Software Testing', id: 'Pengujian Perangkat Lunak' }, level: 'intermediate' },

  // Basic
  { id: 'js', name: { en: 'JavaScript', id: 'JavaScript' }, level: 'basic' },
  { id: 'ts', name: { en: 'TypeScript', id: 'TypeScript' }, level: 'basic' },
  { id: 'python', name: { en: 'Python', id: 'Python' }, level: 'basic' },
  { id: 'dart', name: { en: 'Dart', id: 'Dart' }, level: 'basic' },
  { id: 'frontend', name: { en: 'Front-End Development', id: 'Front-End Development' }, level: 'basic' },
  { id: 'backend', name: { en: 'Back-End Development', id: 'Back-End Development' }, level: 'basic' },
  { id: 'mobile', name: { en: 'Mobile Application Development', id: 'Pengembangan Aplikasi Mobile' }, level: 'basic' },
  { id: 'iot', name: { en: 'Internet of Things', id: 'Internet of Things' }, level: 'basic' },
  { id: 'cybersec', name: { en: 'Cybersecurity', id: 'Keamanan Siber' }, level: 'basic' },
  { id: 'pentest', name: { en: 'Penetration Testing', id: 'Penetration Testing' }, level: 'basic' },
  { id: 'uiux', name: { en: 'UI/UX Design', id: 'Desain UI/UX' }, level: 'basic' },
];

export const toolGroups: ToolGroup[] = [
  {
    id: 'frameworks-libraries',
    title: { en: 'Frameworks, Libraries & Runtime', id: 'Framework, Library & Runtime' },
    items: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'Flutter', 'Laravel'],
  },
  {
    id: 'development-tools',
    title: { en: 'Development Tools', id: 'Alat Pengembangan' },
    items: ['Visual Studio Code', 'Android Studio', 'Arduino IDE', 'Google Colab', 'XAMPP'],
  },
  {
    id: 'databases',
    title: { en: 'Databases', id: 'Basis Data' },
    items: ['MySQL', 'SQLite', 'Cloudflare D1'],
  },
  {
    id: 'vcs-deploy',
    title: { en: 'Version Control & Deployment', id: 'Kontrol Versi & Deployment' },
    items: ['Git', 'GitHub', 'GitHub Actions', 'Cloudflare Workers'],
  },
  {
    id: 'testing-debugging',
    title: { en: 'Testing & Debugging', id: 'Pengujian & Debugging' },
    items: ['Postman', 'Serial Monitor'],
  },
  {
    id: 'design',
    title: { en: 'Design', id: 'Desain' },
    items: ['Figma', 'Canva'],
  },
  {
    id: 'video-editing',
    title: { en: 'Video Editing', id: 'Penyuntingan Video' },
    items: ['CapCut', 'Shotcut'],
  },
  {
    id: 'system-modeling',
    title: { en: 'System Modeling', id: 'Pemodelan Sistem' },
    items: ['Astah', 'Enterprise Architect (EA)'],
  },
  {
    id: 'project-management',
    title: { en: 'Project & Task Management', id: 'Manajemen Proyek & Tugas' },
    items: ['Jira', 'Microsoft To Do'],
  },
  {
    id: 'iot-simulation',
    title: { en: 'IoT Simulation', id: 'Simulasi IoT' },
    items: ['Tinkercad'],
  },
  {
    id: 'cybersecurity-testing',
    title: { en: 'Cybersecurity Testing', id: 'Pengujian Keamanan Siber' },
    items: ['Pentest-Tools.com'],
  },
  {
    id: 'productivity',
    title: { en: 'Productivity & Office', id: 'Produktivitas & Perkantoran' },
    items: [
      'Microsoft Word',
      'Microsoft Excel',
      'Microsoft PowerPoint',
      'Google Docs',
      'Google Sheets',
      'Google Slides',
    ],
  },
];
