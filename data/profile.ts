// Sumber: Profile.pdf (export LinkedIn). Teks disalin apa adanya, hanya spasi/pemenggalan yang dirapikan.
type Project = {
  name: string;
  context: string;
  description?: string;
  stack?: string[];
  url?: string;
};

const company = "PT Teknologi Kartu Indonesia";
const teamProject = (name: string): Project => ({
  name,
  context: `Senior Frontend Developer → Team Lead, ${company}`,
});

export const profile = {
  name: "Warto Nur Prasetyo",
  role: "Information Technology Development Team Lead",
  company,
  location: "Salatiga, Jawa Tengah, Indonesia",
  email: "wartonurprasetyo@gmail.com",
  linkedin: "https://www.linkedin.com/in/warto-nur-prasetyo-89a70617a/",
  summary: [
    "Hello! I'm Nur, an experienced Frontend Developer specializing in React.js and Vue.js. With several years of hands-on experience, I focus on building modern, visually engaging, and high-performance web applications.",
    "I'm passionate about creating intuitive user interfaces and seamless digital experiences. Beyond traditional frontend development, I'm also exploring vibe coding as a new approach to building applications, experimenting with AI-powered tools to improve creativity, productivity, and development workflows.",
    "Always eager to learn, adapt, and explore new technologies, I'm driven to continuously grow and contribute to the ever-evolving world of frontend development.",
  ],
  skills: {
    stack: ["React.js", "Vue.js"],
    exploring: ["vibe coding", "AI-powered tools"],
    general: ["Pengembangan Web", "Pemrograman", "Front-end Coding"],
  },
  experience: [
    {
      role: "Information Technology Development Team Lead",
      period: "Nov 2025 – Present",
      notes: [
        "Berangkat Frontend Developer Beralih menjadi Team lead untuk proyek POS, PPDB, Setoran Hafalan, PSP Mobile, Jemputan Siswa, Rekam Medis, Poin Pelanggaran, LMS",
        "Dan sebagian proyek mencoba menggunakan metode vibe coding",
      ],
    },
    {
      role: "Senior Frontend Developer",
      period: "Agu 2022 – Nov 2025",
      notes: [
        "ada beberapa proyek yang tim saya handle pengembangannya: web aplikasi POS, PPDB, Setoran Hafalan, PSP Mobile, Jemputan Siswa, Rekam Medis, Poin Pelanggaran, LMS",
        "Beberapa aplikasi tersebut adalah masukan, gagasan, ide dari berbagai pengguna aplikasi yang telah menggunakan",
      ],
    },
    {
      role: "Frontend Developer",
      period: "Mar 2019 – Jul 2022",
      notes: [
        "Pembuatan aplikasi PSP admin, awal mula berkenalan dengan salah satu framework javascript yaitu ReactJS",
        "pertama memasuki dunia Pemrograman profesional, dan pertama kalinya berkutat dengan javascript dalam dunia kerja",
      ],
    },
  ],
  education: [
    {
      school: "Sebelas Maret University",
      degree: "Associate's degree, Informatika",
      period: "2013 – 2016",
    },
  ],
  projects: [
    {
      name: "@wnp_code/design-system",
      context: "Paket npm",
      description: "Komponen React 19 untuk aplikasi admin, tema terang/gelap.",
      stack: ["React 19", "Tailwind CSS v4", "Radix UI"],
      url: "https://www.npmjs.com/package/@wnp_code/design-system",
    },
    ...[
      "POS",
      "PPDB",
      "Setoran Hafalan",
      "PSP Mobile",
      "Jemputan Siswa",
      "Rekam Medis",
      "Poin Pelanggaran",
      "LMS",
    ].map(teamProject),
    { name: "PSP Admin", context: `Frontend Developer, ${company}` },
  ] as Project[],
};
