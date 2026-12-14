import {
  Boxes,
  Compass,
  Cpu,
  Database,
  FileCode2,
  FileSpreadsheet,
  FlaskConical,
  Gauge,
  HardDrive,
  Layers,
  Layout,
  Lightbulb,
  Map,
  MapPin,
  Monitor,
  Navigation,
  Palette,
  PenTool,
  Radar,
  Radio,
  RefreshCw,
  Server,
  Shapes,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wifi,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export type VisualBrand =
  | {
      kind: 'svg';
      src: string;
      darkSrc?: string;
    }
  | {
      kind: 'lucide';
      icon: LucideIcon;
    };

/**
 * Visual mapping for Technical Skills (`skillsData.id`).
 */
export const SKILL_VISUALS: Record<string, VisualBrand> = {
  html: { kind: 'svg', src: '/logos/tech/html5.svg' },
  css: { kind: 'svg', src: '/logos/tech/css3.svg' },
  'sql-db': { kind: 'lucide', icon: Database },
  testing: { kind: 'lucide', icon: FlaskConical },
  js: { kind: 'svg', src: '/logos/tech/javascript.svg' },
  ts: { kind: 'svg', src: '/logos/tech/typescript.svg' },
  python: { kind: 'svg', src: '/logos/tech/python.svg' },
  dart: { kind: 'svg', src: '/logos/tech/dart.svg' },
  frontend: { kind: 'lucide', icon: Layout },
  backend: { kind: 'lucide', icon: Server },
  mobile: { kind: 'lucide', icon: Smartphone },
  iot: { kind: 'lucide', icon: Cpu },
  cybersec: { kind: 'lucide', icon: ShieldCheck },
  pentest: { kind: 'lucide', icon: ShieldAlert },
  uiux: { kind: 'lucide', icon: PenTool },
};

/**
 * Unified visual mapping for Technologies, Tools, Frameworks, Concepts, and Packages
 * used across About -> Technologies & Tools Used, Project Cards, and Project Detail Technology Stack.
 */
export const TOOL_VISUALS: Record<string, VisualBrand> = {
  // Productivity & Office
  'Microsoft Word': { kind: 'svg', src: '/logos/tech/microsoft-word.svg' },
  'Microsoft Excel': { kind: 'svg', src: '/logos/tech/microsoft-excel.svg' },
  'Microsoft PowerPoint': { kind: 'svg', src: '/logos/tech/microsoft-powerpoint.svg' },
  'Google Docs': { kind: 'svg', src: '/logos/tech/google-docs.svg' },
  'Google Sheets': { kind: 'svg', src: '/logos/tech/google-sheets.svg' },
  'Google Slides': { kind: 'svg', src: '/logos/tech/google-slides.svg' },

  // Editors & IDEs
  'Visual Studio Code': { kind: 'svg', src: '/logos/tech/vscode.svg' },
  'Android Studio': { kind: 'svg', src: '/logos/tech/android-studio.svg' },
  'Arduino IDE': { kind: 'svg', src: '/logos/tech/arduino.svg' },
  'Arduino Framework': { kind: 'svg', src: '/logos/tech/arduino.svg' },
  'Google Colab': { kind: 'svg', src: '/logos/tech/google-colab.svg' },

  // Web & Mobile Stack
  HTML: { kind: 'svg', src: '/logos/tech/html5.svg' },
  HTML5: { kind: 'svg', src: '/logos/tech/html5.svg' },
  CSS: { kind: 'svg', src: '/logos/tech/css3.svg' },
  CSS3: { kind: 'svg', src: '/logos/tech/css3.svg' },
  JavaScript: { kind: 'svg', src: '/logos/tech/javascript.svg' },
  TypeScript: { kind: 'svg', src: '/logos/tech/typescript.svg' },
  Python: { kind: 'svg', src: '/logos/tech/python.svg' },
  React: { kind: 'svg', src: '/logos/tech/react.svg' },
  'React 18': { kind: 'svg', src: '/logos/tech/react.svg' },
  'React Router DOM': {
    kind: 'svg',
    src: '/logos/tech/react-router-light.svg',
    darkSrc: '/logos/tech/react-router-dark.svg',
  },
  'Tailwind CSS': { kind: 'svg', src: '/logos/tech/tailwindcss.svg' },
  'Lucide React': { kind: 'svg', src: '/logos/tech/lucide.svg' },
  Vite: { kind: 'svg', src: '/logos/tech/vite.svg' },
  'Node.js': { kind: 'svg', src: '/logos/tech/nodejs.svg' },
  'Express.js': {
    kind: 'svg',
    src: '/logos/tech/express-light.svg',
    darkSrc: '/logos/tech/express-dark.svg',
  },
  Hono: { kind: 'svg', src: '/logos/tech/hono.svg' },

  // Mobile & Astronomy
  Dart: { kind: 'svg', src: '/logos/tech/dart.svg' },
  Flutter: { kind: 'svg', src: '/logos/tech/flutter.svg' },
  Android: { kind: 'svg', src: '/logos/tech/android.svg' },
  BLoC: { kind: 'lucide', icon: Layers },
  Geolocator: { kind: 'lucide', icon: Navigation },
  'Flutter Map': { kind: 'lucide', icon: Map },
  OpenStreetMap: { kind: 'svg', src: '/logos/tech/openstreetmap.svg' },
  Geocoding: { kind: 'lucide', icon: MapPin },
  'Shared Preferences': { kind: 'lucide', icon: HardDrive },
  astronomia: { kind: 'lucide', icon: Sparkles },
  geoengine: { kind: 'lucide', icon: Compass },
  skyplot: { kind: 'lucide', icon: Radar },
  VSOP87: { kind: 'lucide', icon: Compass },
  ELP2000: { kind: 'lucide', icon: Compass },
  Gradle: {
    kind: 'svg',
    src: '/logos/tech/gradle-light.svg',
    darkSrc: '/logos/tech/gradle-dark.svg',
  },

  // PHP / Laravel / SIAKAD Stack
  PHP: { kind: 'svg', src: '/logos/tech/php.svg' },
  Laravel: { kind: 'svg', src: '/logos/tech/laravel.svg' },
  Composer: { kind: 'svg', src: '/logos/tech/composer.svg' },
  Blade: { kind: 'lucide', icon: FileCode2 },
  'Blade Template': { kind: 'lucide', icon: FileCode2 },
  'MVC Architecture': { kind: 'lucide', icon: Layers },
  'Object-Oriented Programming': { kind: 'lucide', icon: Boxes },
  'CRUD Operations': { kind: 'lucide', icon: Database },
  MySQL: {
    kind: 'svg',
    src: '/logos/tech/mysql-light.svg',
    darkSrc: '/logos/tech/mysql-dark.svg',
  },
  phpMyAdmin: { kind: 'svg', src: '/logos/tech/phpmyadmin.svg' },
  XAMPP: { kind: 'svg', src: '/logos/tech/xampp.svg' },

  // Databases & Cloud
  SQLite: { kind: 'svg', src: '/logos/tech/sqlite.svg' },
  Supabase: { kind: 'svg', src: '/logos/tech/supabase.svg' },
  'Cloudflare D1': { kind: 'svg', src: '/logos/tech/cloudflare.svg' },
  'Cloudflare Workers': { kind: 'svg', src: '/logos/tech/cloudflare-workers.svg' },
  'Wrangler CLI': { kind: 'svg', src: '/logos/tech/wrangler.svg' },
  npm: { kind: 'svg', src: '/logos/tech/npm.svg' },
  ExcelJS: { kind: 'lucide', icon: FileSpreadsheet },

  // Testing & VCS
  Postman: { kind: 'svg', src: '/logos/tech/postman.svg' },
  'Serial Monitor': { kind: 'lucide', icon: Terminal },
  Git: { kind: 'svg', src: '/logos/tech/git.svg' },
  GitHub: {
    kind: 'svg',
    src: '/logos/tech/github-light.svg',
    darkSrc: '/logos/tech/github-dark.svg',
  },
  'GitHub Actions': { kind: 'svg', src: '/logos/tech/github-actions.svg' },

  // Modeling, PM & UI/UX
  Astah: {
    kind: 'svg',
    src: '/logos/tech/astah-light.svg',
    darkSrc: '/logos/tech/astah-dark.svg',
  },
  'Enterprise Architect': {
    kind: 'svg',
    src: '/logos/tech/enterprise-architect-light.png',
    darkSrc: '/logos/tech/enterprise-architect-dark.png',
  },
  'Enterprise Architect (EA)': {
    kind: 'svg',
    src: '/logos/tech/enterprise-architect-light.png',
    darkSrc: '/logos/tech/enterprise-architect-dark.png',
  },
  Jira: { kind: 'svg', src: '/logos/tech/jira.svg' },
  'Microsoft To Do': { kind: 'svg', src: '/logos/tech/microsoft-todo.svg' },
  Figma: { kind: 'svg', src: '/logos/tech/figma.svg' },
  Canva: { kind: 'svg', src: '/logos/tech/canva.svg' },
  CapCut: {
    kind: 'svg',
    src: '/logos/tech/capcut-light.svg',
    darkSrc: '/logos/tech/capcut-dark.svg',
  },
  Shotcut: { kind: 'svg', src: '/logos/tech/shotcut.svg' },
  'UI/UX Design': { kind: 'lucide', icon: PenTool },
  'Logo Design': { kind: 'lucide', icon: Sparkles },
  'Visual Identity': { kind: 'lucide', icon: Shapes },
  'Color System': { kind: 'lucide', icon: Palette },
  'Interface Layout': { kind: 'lucide', icon: Layout },
  'Agile Development': { kind: 'lucide', icon: RefreshCw },

  // IoT & Smart Parking Firmware
  'C++': { kind: 'svg', src: '/logos/tech/cplusplus.svg' },
  ESP32: { kind: 'lucide', icon: Cpu },
  'IoT Hardware': { kind: 'lucide', icon: Cpu },
  'RFID RC522': { kind: 'lucide', icon: Radio },
  'IR Sensor': { kind: 'lucide', icon: Radio },
  'Servo Motor': { kind: 'lucide', icon: Gauge },
  'LCD I2C': { kind: 'lucide', icon: Monitor },
  ESP32Servo: { kind: 'lucide', icon: Gauge },
  MFRC522: { kind: 'lucide', icon: Radio },
  LiquidCrystal_I2C: { kind: 'lucide', icon: Monitor },
  'WiFi.h': { kind: 'lucide', icon: Wifi },
  'WebServer.h': { kind: 'lucide', icon: Server },
  Tinkercad: { kind: 'svg', src: '/logos/tech/tinkercad.svg' },

  // Cybersecurity
  'Pentest-Tools.com': {
    kind: 'svg',
    src: '/logos/tech/pentest-tools-light.svg',
    darkSrc: '/logos/tech/pentest-tools-dark.svg',
  },
};

export type HardwareVisual =
  | {
      kind: 'image';
      src: string;
    }
  | {
      kind: 'lucide';
      icon: LucideIcon;
    };

export const HARDWARE_COMPONENT_VISUALS: Record<string, HardwareVisual> = {
  ESP32: { kind: 'image', src: '/projects/smart-parking/components/esp32.jpg' },
  'RFID RC522': { kind: 'image', src: '/projects/smart-parking/components/rfid-rc522.jpg' },
  'Kartu RFID': { kind: 'image', src: '/projects/smart-parking/components/rfid-card.jpg' },
  'Gelang RFID': { kind: 'image', src: '/projects/smart-parking/components/rfid-wristband.jpg' },
  'Infrared Sensor (IR)': { kind: 'image', src: '/projects/smart-parking/components/ir-sensor.jpg' },
  'Servo Motor SG90': { kind: 'image', src: '/projects/smart-parking/components/servo-sg90.jpg' },
  'LCD I2C 16×2': { kind: 'image', src: '/projects/smart-parking/components/lcd-i2c.jpg' },
  Breadboard: { kind: 'image', src: '/projects/smart-parking/components/breadboard.jpg' },
  'Jumper Wires': { kind: 'image', src: '/projects/smart-parking/components/jumper-wire.webp' },
  'LED Indicators': { kind: 'lucide', icon: Lightbulb },
  'Breadboard Power Supply Module': { kind: 'lucide', icon: Zap },
};

export const FALLBACK_VISUAL: VisualBrand = { kind: 'lucide', icon: Wrench };
export const FALLBACK_HARDWARE_ICON: LucideIcon = Cpu;
