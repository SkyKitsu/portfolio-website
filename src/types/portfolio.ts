export type Language = 'en' | 'id';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface SiteConfig {
  siteName: string;
  domain: string;
  canonicalOrigin: string;
  email: string;
  whatsappUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  instagramUrl: string;
  cvPdfPath: string;
  scholarIndoDemoUrl: string;
  scholarIndoRepoUrl: string;
  falakQiblaApkUrl: string;
  falakQiblaRepoUrl: string;
  falakQiblaVideoUrl: string;
  falakQiblaYoutubeEmbedUrl: string;
  smartParkingRepoUrl: string;
  smartParkingVideoUrl: string;
  jatiPublicationUrl: string;
  falakQiblaPaperPdfPath: string;
  smartParkingPaperPdfPath: string;
}

export interface ProfileData {
  name: string;
  title: LocalizedText;
  location: LocalizedText;
  university: string;
  program: LocalizedText;
  educationPeriod: LocalizedText;
  gpa: string;
  photoPath: string;
  interests: LocalizedText[];
  heroBio: LocalizedText;
  aboutBio: LocalizedText[];
  careerGoal: LocalizedText;
  languages: {
    name: LocalizedText;
    level: LocalizedText;
  }[];
  softSkills: LocalizedText[];
}

export type SkillLevel = 'intermediate' | 'basic';

export interface TechnicalSkill {
  id: string;
  name: LocalizedText;
  level: SkillLevel;
}

export interface ToolGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

export type ProjectCategory = 'web' | 'mobile' | 'iot' | 'uiux';

export type ProjectSlug =
  | 'scholar-indo'
  | 'falak-qibla'
  | 'smart-parking'
  | 'siakad'
  | 'labbook-fsains';

export interface ProjectAsset {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  variant?: 'desktop' | 'mobile' | 'diagram' | 'photo' | 'portrait';
}

export interface ProjectDocument {
  title: string;
  authors: string;
  docType: LocalizedText;
  statusLabel: LocalizedText;
  description: LocalizedText;
  pdfPath: string;
  note: LocalizedText;
}

export interface ProjectVideoDemo {
  kind: 'youtube' | 'local';
  title: LocalizedText;
  description: LocalizedText;
  embedUrl?: string;
  externalUrl?: string;
  externalLabel?: LocalizedText;
  src?: string;
}

export interface ProjectData {
  slug: ProjectSlug;
  route: string;
  categories: ProjectCategory[];
  name: LocalizedText;
  subtitle?: LocalizedText;
  shortDescription: LocalizedText;
  period: LocalizedText;
  role: LocalizedText;
  projectType: LocalizedText;
  status: LocalizedText;
  platform?: string;
  course?: LocalizedText;
  institution?: string;
  deploymentInfo?: LocalizedText;
  teamSize?: LocalizedText;
  developmentMethodology?: string;
  thumbnail: string;
  thumbnailAlt: LocalizedText;
  featured: boolean;
  techBadges: string[];
  overview: LocalizedText[];
  problemStatement: LocalizedText[];
  objectives: LocalizedText[];
  solution: LocalizedText[];
  personalContribution: LocalizedText[];
  personalContributionNote?: LocalizedText;
  teamContributionNote?: LocalizedText;
  userFeaturesTitle?: LocalizedText;
  userFeatures: LocalizedText[];
  adminFeaturesTitle?: LocalizedText;
  adminFeatures?: LocalizedText[];
  scientificMethods?: {
    name: string;
    description: LocalizedText;
  }[];
  scientificDisclaimer?: LocalizedText;
  hardwareComponents?: string[];
  techStackGroups: {
    label: LocalizedText;
    items: string[];
  }[];
  workflowSteps?: {
    title: LocalizedText;
    steps: LocalizedText[];
  }[];
  testingSummary: LocalizedText[];
  testingMetrics?: {
    label: LocalizedText;
    value: string;
    note?: LocalizedText;
  }[];
  resultsStatus: LocalizedText[];
  lessonsLearned?: LocalizedText[];
  gallery: ProjectAsset[];
  wiringDiagram?: ProjectAsset & {
    title: LocalizedText;
    description: LocalizedText;
  };
  document?: ProjectDocument;
  liveDemoUrl?: string;
  apkInfo?: {
    platform: string;
    format: string;
    status: LocalizedText;
    distribution: LocalizedText;
    fileSize: string;
    disclaimer: LocalizedText;
    downloadUrl: string;
  };
  videoDemo?: ProjectVideoDemo;
  sourceCodeUrl?: string;
  nextProjectSlug: ProjectSlug;
}

export type ExperienceGroup = 'academic' | 'volunteer' | 'organization';

export interface ExperienceMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  focalClassName?: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  group: ExperienceGroup;
  title: LocalizedText;
  organization: string;
  activity?: string;
  location?: string;
  period: LocalizedText;
  featuredOnHome?: boolean;
  responsibilities: LocalizedText[];
  media?: ExperienceMediaItem[];
}

export interface TrainingItem {
  id: string;
  title: string;
  provider: string;
  period: LocalizedText;
  type: LocalizedText;
  bullets: LocalizedText[];
  highlightNote?: LocalizedText;
}

export interface CertificateItem {
  id: string;
  title: string;
  subtitle?: LocalizedText;
  issuer: string;
  issuedDate: LocalizedText;
  activityPeriod?: LocalizedText;
  validUntil?: LocalizedText;
  score?: string;
  credentialId?: string;
  verifyUrl?: string;
  filePath?: string;
  thumbnailPath?: string;
  fileType?: 'pdf' | 'image';
  category: 'technical' | 'academic' | 'volunteer';
  dateNote?: LocalizedText;
}

export interface PublicationItem {
  id: string;
  title: string;
  journal: string;
  volume: string;
  number: string;
  pages: string;
  publishedDate: LocalizedText;
  accreditation: LocalizedText;
  authorPosition: LocalizedText;
  authors: string[];
  abstract: LocalizedText;
  contribution: LocalizedText[];
  articlePdfPath: string;
  loaPdfPath: string;
  officialUrl?: string;
  citationBibtex: string;
  citationApa: string;
}
