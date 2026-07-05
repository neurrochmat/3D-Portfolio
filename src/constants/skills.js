// Skill names enum
export const SkillNames = {
  JS: "js",
  TS: "ts",
  HTML: "html",
  CSS: "css",
  REACT: "react",
  VUE: "vue",
  NEXTJS: "nextjs",
  TAILWIND: "tailwind",
  NODEJS: "nodejs",
  EXPRESS: "express",
  POSTGRES: "postgres",
  MONGODB: "mongodb",
  GIT: "git",
  GITHUB: "github",
  PRETTIER: "prettier",
  NPM: "npm",
  FIREBASE: "firebase",
  WORDPRESS: "wordpress",
  LINUX: "linux",
  DOCKER: "docker",
  NGINX: "nginx",
  AWS: "aws",
  VIM: "vim",
  VERCEL: "vercel",
};

// Skill type (for reference)
// id: number, name: string, label: string, shortDescription: string, color: string, icon: string

export const SKILLS = {
  js: {
    id: 1,
    name: "js",
    label: "JavaScript",
    shortDescription:
      "Bahasa scripting utama untuk membuat halaman web yang interaktif dan dinamis.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  ts: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription:
      "Superset JavaScript yang menambahkan tipe statis untuk pengembangan aplikasi yang lebih aman dan terstruktur.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  html: {
    id: 3,
    name: "html",
    label: "HTML",
    shortDescription:
      "Bahasa markup standar untuk menyusun struktur konten halaman web.",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  css: {
    id: 4,
    name: "css",
    label: "CSS & Bootstrap",
    shortDescription:
      "Menggunakan CSS vanilla dan Bootstrap untuk styling tampilan web yang modern dan responsif.",
    color: "#563d7c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  react: {
    id: 5,
    name: "react",
    label: "React & Flutter",
    shortDescription:
      "Membangun antarmuka pengguna interaktif menggunakan React serta aplikasi mobile lintas platform dengan Flutter & Dart.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  vue: {
    id: 6,
    name: "vue",
    label: "Vue & Bootstrap",
    shortDescription:
      "Memiliki dasar pemahaman dalam membangun komponen UI dengan Vue.js serta Bootstrap.",
    color: "#41b883",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
  },
  nextjs: {
    id: 7,
    name: "nextjs",
    label: "Next.js",
    shortDescription:
      "Framework React untuk membangun aplikasi web full-stack dengan server-side rendering (SSR) dan optimasi SEO.",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  tailwind: {
    id: 8,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription:
      "Utility-first CSS framework untuk membangun desain antarmuka kustom yang cepat dan responsif.",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg",
  },
  nodejs: {
    id: 9,
    name: "nodejs",
    label: "Node.js & Laravel",
    shortDescription:
      "Menggunakan runtime Node.js serta framework Laravel (PHP) untuk pengembangan backend server dan REST API.",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  express: {
    id: 10,
    name: "express",
    label: "Express & PHP",
    shortDescription:
      "Membangun API server minimalis menggunakan Express.js serta logika bisnis web dengan PHP.",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  postgres: {
    id: 11,
    name: "postgres",
    label: "PostgreSQL & MySQL",
    shortDescription:
      "Sistem basis data relasional utama yang saya gunakan untuk manajemen data terstruktur pada aplikasi.",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  mongodb: {
    id: 12,
    name: "mongodb",
    label: "MongoDB & Redis",
    shortDescription:
      "Menggunakan NoSQL MongoDB serta Redis caching untuk efisiensi performa dan penyimpanan data dinamis.",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  git: {
    id: 13,
    name: "git",
    label: "Git",
    shortDescription:
      "Sistem version control terdistribusi untuk melacak perubahan kode sumber selama pengembangan.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  github: {
    id: 14,
    name: "github",
    label: "GitHub & GitLab",
    shortDescription:
      "Platform untuk kolaborasi kode, manajemen repositori Git, dan pipeline CI/CD dasar.",
    color: "#000000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  prettier: {
    id: 15,
    name: "prettier",
    label: "Prettier & VS Code",
    shortDescription:
      "Menggunakan Prettier untuk pemformatan kode otomatis agar konsisten dan bersih di editor VS Code.",
    color: "#f7b93a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prettier/prettier-original.svg",
  },
  npm: {
    id: 16,
    name: "npm",
    label: "NPM & Composer",
    shortDescription:
      "Package manager untuk Javascript (NPM) dan PHP (Composer) dalam mengelola dependensi proyek.",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg",
  },
  firebase: {
    id: 17,
    name: "firebase",
    label: "Firebase & Supabase",
    shortDescription:
      "Backend-as-a-Service (BaaS) untuk autentikasi, real-time database, cloud messaging, dan storage.",
    color: "#ffca28",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  },
  wordpress: {
    id: 18,
    name: "wordpress",
    label: "WordPress",
    shortDescription:
      "Platform CMS (Content Management System) untuk membuat dan mengelola website secara instan.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
  },
  linux: {
    id: 19,
    name: "linux",
    label: "Linux OS",
    shortDescription:
      "Sistem operasi open-source untuk konfigurasi server, deployment, dan lingkungan pengembangan.",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
  },
  docker: {
    id: 20,
    name: "docker",
    label: "Docker",
    shortDescription:
      "Mengemas aplikasi ke dalam kontainer yang terisolasi agar berjalan konsisten di semua environment.",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  nginx: {
    id: 21,
    name: "nginx",
    label: "Nginx & Reverb",
    shortDescription:
      "Web server/reverse proxy Nginx serta WebSocket server Laravel Reverb untuk komunikasi real-time.",
    color: "#008000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
  },
  aws: {
    id: 22,
    name: "aws",
    label: "Azure & Cloud Run",
    shortDescription:
      "Deployment aplikasi web dan server pada Microsoft Azure VM serta Google Cloud Run.",
    color: "#ff9900",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aws/aws-original.svg",
  },
  vim: {
    id: 23,
    name: "vim",
    label: "Vim & Figma",
    shortDescription:
      "Penggunaan editor teks Vim untuk coding cepat di terminal, serta Figma untuk UI/UX prototyping.",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vim/vim-original.svg",
  },
  vercel: {
    id: 24,
    name: "vercel",
    label: "Vercel",
    shortDescription:
      "Cloud platform untuk mendeploy aplikasi frontend dengan mudah dan integrasi CI/CD otomatis.",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
  },
};
