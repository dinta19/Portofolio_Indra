// Portfolio facts are adapted from the supplied CV. Project demonstrations,
// external project links, and unreported performance metrics are not asserted.
const text = (id, en) => ({ id, en })

export const profile = {
  name: 'Muhammad Indra Fata',
  role: 'Quality Assurance Engineer',
  email: 'indrafataa19@gmail.com',
  phone: '+62 812-2874-7771',
  phoneHref: 'tel:+6281228747771',
  linkedin: 'https://www.linkedin.com/in/indra-fata-109920285/',
  location: 'Bekasi, Jawa Barat',
  summary: text(
    'Saya mendalami Quality Assurance di PERURI melalui pengujian otomatis, pengujian manual, pengujian regresi, dan dokumentasi defect pada aplikasi web. Sebagai mahasiswa Sistem Informasi di Telkom University, saya menghubungkan pemahaman alur bisnis dengan perhatian terhadap detail. Bagi saya, kualitas dibangun melalui pengujian yang terstruktur, komunikasi yang jelas, dan kolaborasi yang baik bersama tim.',
    'I work in Quality Assurance at PERURI, focusing on automation testing, manual testing, regression testing, and defect documentation for web applications. As an Information Systems student at Telkom University, I connect business processes with a careful eye for detail. I approach product quality through structured testing, clear communication, and close collaboration with the team.',
  ),
}

export const experience = [
  {
    id: 'peruri',
    company: 'PERURI',
    role: text('Quality Assurance Intern', 'Quality Assurance Intern'),
    period: text('Mar 2026 - Jun 2026', 'Mar 2026 - Jun 2026'),
    current: false,
    tags: ['Manual Testing', 'Regression Testing', 'Agile / Scrum', 'Automation Testing'],
    details: [
      text('Menguji aplikasi web secara manual atau otomatis dan melalui regression testing untuk memeriksa stabilitas serta kesesuaian fungsi dengan spesifikasi.', 'Perform manual and regression or automation testing on web applications to check stability and functionality against specifications.'),
      text('Menyusun test scenario, test case, dan dokumentasi defect agar temuan dapat ditelusuri dan ditindaklanjuti.', 'Create test scenarios, test cases, and defect documentation to make findings traceable and actionable.'),
      text('Memvalidasi fitur berdasarkan kebutuhan sistem, alur bisnis, dan acceptance criteria.', 'Validate features against system requirements, business processes, and acceptance criteria.'),
      text('Berkolaborasi dengan developer dan tim proyek dalam siklus Agile/Scrum serta mendukung evaluasi sistem sebelum deployment.', 'Collaborate with developers and project teams within Agile/Scrum cycles and support system evaluation before deployment.'),
    ],
  },
  {
    id: 'deary-castle',
    company: 'Deary Castle',
    role: text('Social Media Admin Intern', 'Social Media Admin Intern'),
    period: text('Mar 2025 - Jul 2025', 'Mar 2025 - Jul 2025'),
    current: false,
    tags: ['Content Verification', 'Analytics', 'Documentation'],
    details: [
      text('Menjalankan verifikasi konten sebelum publikasi untuk memastikan kesesuaian terhadap brief.', 'Verify content before publication to ensure it follows the brief.'),
      text('Mendokumentasikan metrik mingguan, mengamati pola dan anomali, serta merapikan perencanaan konten untuk konsistensi tim.', 'Document weekly metrics, identify patterns and anomalies, and maintain content plans for consistent team execution.'),
    ],
  },
  {
    id: 'mervederma',
    company: 'Mervederma',
    role: text('KOL Specialist Intern', 'KOL Specialist Intern'),
    period: text('Okt 2024 - Nov 2024', 'Oct 2024 - Nov 2024'),
    current: false,
    tags: ['Content Audit', 'Evaluation', 'Documentation'],
    details: [
      text('Menyusun kriteria evaluasi KOL berdasarkan engagement rate, kualitas audiens, dan keselarasan merek.', 'Develop KOL evaluation criteria based on engagement rate, audience quality, and brand alignment.'),
      text('Mengaudit konten kampanye, mendokumentasikan umpan balik revisi, serta menjaga laporan evaluasi yang terstruktur.', 'Audit campaign content, document revision feedback, and maintain structured evaluation reports.'),
    ],
  },
  {
    id: 'pagaraya',
    company: 'Komunitas Pagaraya',
    role: text('Social Media Admin Intern', 'Social Media Admin Intern'),
    period: text('Feb 2024 - Mei 2024', 'Feb 2024 - May 2024'),
    current: false,
    tags: ['Content Checklist', 'Analytics'],
    details: [
      text('Menerapkan checklist konten untuk memeriksa brief, target audiens, dan standar visual sebelum publikasi.', 'Apply content checklists to review the brief, target audience, and visual standards before publication.'),
      text('Meninjau analitik akun secara berkala untuk menemukan peluang optimasi konten.', 'Review account analytics regularly to identify content optimization opportunities.'),
    ],
  },
]

export const projects = [
  {
    slug: 'mr-laundry',
    name: text('Website Mr.Laundry', 'Mr.Laundry Website'),
    period: text('Okt - Nov 2025', 'Oct - Nov 2025'),
    type: text('Pengembangan Web', 'Web Development'),
    tags: ['HTML', 'CSS', 'Cross-browser Testing'],
    description: text('Dari kebutuhan klien menjadi website fungsional, dengan perhatian pada konsistensi tampilan dan perilaku antarmuka.', 'Turning client requirements into a functional website, with attention to consistent presentation and interface behavior.'),
    details: [
      text('Mengumpulkan kebutuhan klien dan mendokumentasikan spesifikasi fungsional sebelum pengembangan.', 'Gather client requirements and document functional specifications before development.'),
      text('Mengembangkan antarmuka dengan HTML dan CSS serta menguji fungsinya di berbagai browser.', 'Develop the interface with HTML and CSS and test functionality across browsers.'),
      text('Menyelesaikan website sesuai spesifikasi yang terdokumentasi dan batas waktu yang ditetapkan.', 'Deliver the website within the agreed timeline and documented specifications.'),
    ],
  },
  {
    slug: 'financial-research',
    name: text('Penelitian Data Keuangan', 'Financial Data Research'),
    period: text('Jul 2025', 'Jul 2025'),
    type: text('Proyek Akademik', 'Academic Project'),
    tags: ['Data Validation', 'Spreadsheet', 'Research'],
    description: text('Kolaborasi penelitian bersama dosen untuk mengumpulkan, memvalidasi, dan menganalisis data keuangan Bank Syariah Malaysia.', 'A research collaboration with a lecturer to collect, validate, and analyze financial data from Malaysian Islamic banks.'),
    details: [
      text('Mengumpulkan dataset keuangan dan memeriksa integritas serta akurasi data sebelum analisis.', 'Collect financial datasets and check data integrity and accuracy before analysis.'),
      text('Menganalisis data menggunakan spreadsheet serta mendokumentasikan metodologi dan temuan untuk ditinjau dosen pembimbing.', 'Analyze data using spreadsheets and document the methodology and findings for the supervising lecturer to review.'),
    ],
  },
]

export const skillGroups = [
  {
    title: text('Pengujian & QA', 'Testing & QA'),
    icon: 'testing',
    items: [
      text('Manual Testing', 'Manual Testing'),
      text('Regression Testing', 'Regression Testing'),
      text('Automation Testing', 'Automation Testing'),
      text('Functional Testing', 'Functional Testing'),
      text('Smoke Testing', 'Smoke Testing'),
      text('Test Case & Scenario', 'Test Cases & Scenarios'),
      text('Dokumentasi Defect', 'Defect Documentation'),
      text('User Acceptance Testing', 'User Acceptance Testing'),
      text('Validasi Fitur', 'Feature Validation'),
    ],
  },
  {
    title: text('Metode & Proses', 'Methods & Processes'),
    icon: 'method',
    items: [
      text('SDLC', 'SDLC'),
      text('Agile / Scrum', 'Agile / Scrum'),
      text('Black-Box Testing', 'Black-Box Testing'),
      text('Analisis Kebutuhan', 'Requirements Analysis'),
      text('Dokumentasi Terstruktur', 'Structured Documentation'),
    ],
  },
  {
    title: text('Tools & Teknologi', 'Tools & Technology'),
    icon: 'tools',
    items: [
      text('MySQL', 'MySQL'),
      text('HTML & CSS', 'HTML & CSS'),
      text('Python', 'Python'),
      text('Java', 'Java'),
      text('Microsoft Office', 'Microsoft Office'),
      text('Looker Studio', 'Looker Studio'),
      text('Google Workspace', 'Google Workspace'),
    ],
  },
  {
    title: text('Cara Saya Bekerja', 'How I Work'),
    icon: 'people',
    items: [
      text('Perhatian terhadap Detail', 'Attention to Detail'),
      text('Berpikir Analitis', 'Analytical Thinking'),
      text('Pemecahan Masalah', 'Problem Solving'),
      text('Kolaborasi Tim', 'Team Collaboration'),
      text('Komunikasi Terstruktur', 'Structured Communication'),
      text('Riset & Analisis', 'Research & Analysis'),
    ],
  },
]

export const education = {
  institution: 'Telkom University',
  degree: text('S1 Sistem Informasi', "Bachelor's Degree in Information Systems"),
  period: text('2023 - Sekarang', '2023 - Present'),
  gpa: '3.70',
  coursework: [
    text('Sistem Basis Data (MySQL)', 'Database Systems (MySQL)'),
    text('Pengembangan Web', 'Web Development'),
    text('Analisis Proses Bisnis', 'Business Process Analysis'),
    text('Manajemen Sistem Informasi', 'Information Systems Management'),
  ],
}

export const leadership = [
  {
    id: 'himsi',
    company: 'HIMSI Telkom University',
    role: text('Wakil Ketua Departemen Hubungan Masyarakat', 'Deputy Head of Public Relations'),
    period: text('Nov 2024 - Jan 2026', 'Nov 2024 - Jan 2026'),
    details: [
      text('Meninjau kualitas dan akurasi komunikasi eksternal sebelum distribusi ke lebih dari 200 mahasiswa.', 'Review the quality and accuracy of external communications before distribution to more than 200 students.'),
      text('Mendokumentasikan rapat serta prosedur departemen, dan mengelola komunikasi dengan organisasi mitra.', 'Document meetings and departmental procedures, and manage communication with partner organizations.'),
    ],
  },
  {
    id: 'pkkmb',
    company: 'PKKMB Prodi 2025',
    role: text('Ketua Divisi Hubungan Masyarakat', 'Head of Public Relations'),
    period: text('Agt 2025 - Sep 2025', 'Aug 2025 - Sep 2025'),
    details: [
      text('Memimpin pembuatan konten orientasi dan menjadi narahubung utama antara panitia dengan mahasiswa baru.', 'Lead orientation content creation and serve as the main contact between the committee and new students.'),
    ],
  },
]

export const training = [
  {
    id: 'data-analyst',
    name: text('Pelatihan Soft Skill Data Analyst', 'Data Analyst Soft Skills Training'),
    provider: 'MySkill x Deloitte',
    year: '2023',
    status: text('Selesai', 'Completed'),
  },
  {
    id: 'finance-accounting',
    name: text('Pelatihan Soft Skill Finance & Accounting', 'Finance & Accounting Soft Skills Training'),
    provider: 'MySkill x Deloitte',
    year: '2024',
    status: text('Selesai', 'Completed'),
  },
]
