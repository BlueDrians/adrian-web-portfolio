import type { Text } from "./en"

/** Casual Indonesian, the way Adrian talks: gue and lo. Only the sentences are
    translated. Roles, brands, project titles, skills and technical terms stay
    in English, also inside a sentence. */
export const id: Text = {
  meta: {
    title: "Portfolio Adrian",
    socialTitle: "Adrian Maulana Yusup | Cloud Engineer | Cloud Architect",
    description:
      "Cloud engineer dan cloud architect yang doyan bikin sistem cloud yang aman dan gampang digedein. Punya 9 sertifikasi Google Cloud.",
  },
  nav: {
    projects: "Proyek",
    experience: "Pengalaman",
    certifications: "Sertifikasi",
    about: "Tentang gue",
    skills: "Skill",
    github: "GitHub",
    contact: "Kontak",
  },
  languages: "Bahasa",
  openMenu: "Buka menu",
  closeMenu: "Tutup menu",
  toggleTheme: "Ganti tema",
  close: "Tutup",
  months: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  since: "Sejak {start}",
  period: "{start} sampai {end}",
  comma: ", ",

  hero: {
    intro:
      "Gue ngerancang sistem di Google Cloud yang aman dan gampang digedein. Udah kantongin sembilan sertifikasi Google Cloud juga.",
    projects: "Lihat proyek",
    resume: "Download CV",
    route: "Perjalanan karier, dari yang paling lama",
  },
  loading: { label: "System initializing...", wait: "Please wait", skip: "Langsung masuk aja" },
  duel: { watch: "Tonton duelnya", back: "Balik ke halaman" },
  projects: {
    details: "Lihat detailnya",
    detailsOf: "Lihat detail {title}",
    region: "Detail proyek",
    architecture: "Arsitektur",
    steps: "Urutan arsitektur",
    done: "Yang gue kerjain",
    builtWith: "Dibikin pakai",
  },
  githubProfile: "Mampir ke GitHub gue",
  experience: { list: "Riwayat kerja, dari yang terbaru" },
  certifications: {
    intro: "Semuanya dari Google Cloud. Klik aja kalau mau ngecek, langsung ke data resminya di Credly.",
    valid: "Berlaku sampai {month}",
    expired: "Habis {month}",
  },
  about: {
    photo: "Adrian dari belakang, lagi ngelihat ke seberang danau ke arah gedung apartemen",
  },
  github: {
    yearOne: "{count} kontribusi setahun terakhir",
    yearOther: "{count} kontribusi setahun terakhir",
    dayOne: "{count} kontribusi, {date}",
    dayOther: "{count} kontribusi, {date}",
    perMonth: "Kontribusi per bulan. {summary}.",
    fewer: "Dikit",
    more: "Banyak",
  },
  contact: {
    intro: "Ada proyek atau lowongan yang cocok? Cerita aja ke gue.",
    name: "Nama",
    email: "Email",
    message: "Pesan",
    trap: "Kosongin aja",
    send: "Kirim pesan",
    sending: "Lagi dikirim…",
    sent: "Pesannya udah masuk. Nanti gue bales ke email lo.",
    invalid: "Belum kekirim. Cek lagi, nama sama pesannya harus diisi dan alamat emailnya harus lengkap.",
    failed: "Gagal kekirim, tapi pesan lo masih ada di form. Coba lagi, atau langsung email ke {email}.",
  },
  footer: { built: "Dibikin pakai Next.js.", top: "Balik ke atas" },

  ask: {
    title: "Tanya soal kerjaan gue",
    note: "Jawabannya diambil dari isi situs ini, bukan karangan AI.",
    log: "Pertanyaan dan jawaban",
    label: "Mau nanya apa?",
    submit: "Tanya",
    suggestions: [
      "Sekarang lagi kerja apa?",
      "Pernah bikin proyek apa aja?",
      "Sertifikasi mana yang masih berlaku?",
      "Terraform dipakai di mana?",
    ],
    seeProjects: "Lihat proyek",
    seeExperience: "Lihat pengalaman",
    seeCertifications: "Lihat sertifikasi",
    seeSkills: "Lihat skill",
    seeAbout: "Lihat tentang gue",
    seeGithub: "Lihat GitHub",
    goToForm: "Ke form kontak",
    builtWith: "Dibikin pakai {tools}",
    toolOnlyListed:
      "{tool} ada di daftar skill gue, tapi belum ada proyek atau kerjaan di situs ini yang nyebut khusus.",
    toolUsed: "Gue pakai {tool} di sini:",
    projectItem: "{title} (proyek)",
    certsValid: "Ada {valid} sertifikasi yang masih berlaku.",
    certsMixed: "Yang masih berlaku ada {valid}, yang udah habis {expired}.",
    certValid: "{name}, berlaku sampai {month}",
    certExpired: "{name}, habis {month}",
    contact: "{availability}. Email aja ke {email}, atau isi form kontak.",
    now: "Sekarang gue {role} di {company}, sejak {month}. {description}",
    jobs: "Riwayat kerja gue, dari yang terbaru:",
    projects: "Proyek yang ada di sini:",
    skills: "Yang biasa gue pakai:",
    location: "Gue tinggal di {location}.",
    github: "Repo publik gue ada di bagian GitHub.",
    unknown:
      "Wah, yang itu belum ada jawabannya di sini. Coba tanya soal proyek, pengalaman, atau tools kayak Terraform. Bisa juga langsung kirim pertanyaannya ke gue.",
  },

  person: {
    name: "Adrian Maulana Yusup",
    firstName: "Adrian",
    bio: "Awalnya gue ngurusin maintenance planning pesawat di GMF AeroAsia. Terus nyemplung ke data pipeline dan Google Cloud di Smartnet Magna Global, dari Data Engineer Intern jadi Cloud Architect, nggak sampai setahun. Sekarang gue Information Technology Consultant di Yatama Group, pegang drone services, spatial mapping, sama digital transformation.",
    location: "Tangerang, Indonesia",
    availability: "Lagi terbuka buat peluang baru",
  },
  // Skills keep their English names
  skillGroups: {},
  skillNames: {},
  jobs: {
    "exp-5": {
      type: "Full-time, self-employed",
      location: "Tangerang, Indonesia",
      description:
        "Nyusun dan ngejalanin strategi teknologi buat beberapa unit bisnis, fokusnya di drone services, spatial mapping, dan digital transformation.",
      achievements: [
        "Nyambungin teknologi ke operasional bisnis supaya kerja antartim lebih cepat dan nggak ribet.",
        "Mimpin urusan teknis drone, mulai dari operasional, maintenance, servis, sampai ngelatih penggunanya.",
        "Nyari teknologi baru dan peluang digital yang bisa bantu bisnisnya terus tumbuh.",
      ],
    },
    "exp-4": {
      type: "Full-time",
      location: "Jakarta Selatan, Indonesia",
      description:
        "Ngerancang dan masang solusi Google Cloud buat pelanggan enterprise, termasuk cloud consulting, solution architecture, technical workshop, dan Proof of Concept.",
      achievements: [
        "Ngerancang dan masang solusi Google Cloud sesuai kebutuhan tiap pelanggan enterprise.",
        "Ngasih cloud consulting dan solution architecture buat Google Cloud, Google Workspace, dan AI solutions.",
        "Bareng tim lain ngerjain cloud migration, infrastructure modernization, dan digital transformation.",
        "Ngisi technical workshop, demo solusi, dan Proof of Concept (PoC) buat pelanggan enterprise.",
        "Bantu pelanggan ngerapiin cloud architecture mereka biar lebih aman, kenceng, gampang digedein, dan hemat biaya.",
      ],
    },
    "exp-3": {
      type: "Full-time",
      location: "Jakarta Selatan, Indonesia",
      description:
        "Jagain managed services buat cloud dan data: nelusurin masalah di ETL pipeline, beresin incident di infrastruktur, plus ngurus monitoring dan laporan operasional.",
      achievements: [
        "Nelusurin dan beresin masalah di ETL pipeline dan cloud infrastructure supaya layanannya tetap stabil.",
        "Kerja bareng tim engineering lain buat nyelesain masalah di production dan nekan downtime.",
        "Bikin laporan operasional dan mantau sistem pakai tools monitoring enterprise, jadi masalah ketahuan lebih awal.",
      ],
    },
    "exp-2": {
      type: "Internship",
      location: "Jakarta Selatan, Indonesia",
      description:
        "Bikin dan ngoptimalin ETL pipeline buat ngolah dan nyatuin data enterprise, pakai SQL, Talend, dan relational database.",
      achievements: [
        "Bikin dan ngoptimalin ETL pipeline buat ngolah dan nyatuin data enterprise.",
        "Pakai SQL, Talend, dan relational database buat data integration dan data migration.",
        "Bantu data validation, troubleshooting, dan performance optimization.",
        "Bareng tim data engineering naikin kualitas data dan bikin kerjaan lebih efisien.",
      ],
    },
    "exp-1": {
      type: "Internship",
      location: "Tangerang, Indonesia",
      description:
        "Bantu maintenance planning dan urusan inventory lewat database, document management, dan asset tracking yang rapi.",
      achievements: [
        "Ngelola dan update database maintenance inventory, dengan akurasi catatan operasional 100%.",
        "Bantu koordinasi antardepartemen lewat document management, termasuk MD Sheet dan Equipment Tag.",
        "Bikin data asset tracking lebih akurat buat maintenance scheduling dan inventory planning.",
      ],
    },
  },
  work: {
    "proj-1": {
      title: "Serverless RAG Chatbot",
      description:
        "Chatbot serverless berbasis Retrieval-Augmented Generation (RAG). Dokumennya diambil dari Amazon S3, diolah dan dijadiin embedding di AWS Lambda, terus vector-nya disimpan di Qdrant.",
      longDescription:
        "Serverless RAG chatbot yang lagi gue bangun. Dokumen masuk lewat Amazon S3 dan AWS Lambda, vector-nya disimpan di Qdrant. Pas ada pertanyaan, sistem nyari konteks yang nyambung, masukin ke prompt LLM, terus balikin jawaban yang ada dasarnya lewat API Gateway. Infrastruktur dan deployment-nya otomatis pakai Terraform dan GitHub Actions. Buat security dan observability, ada CloudWatch logging dan least-privilege IAM.",
      highlights: [
        "Serverless pipeline buat document ingestion ke RAG",
        "Vector retrieval pakai Qdrant supaya jawabannya ada dasarnya",
        "Infrastruktur dan deployment otomatis pakai Terraform dan GitHub Actions",
        "Least-privilege IAM dan observability lewat CloudWatch",
      ],
    },
    "proj-2": {
      title: "Google Maps Integration for Logistics & Routing",
      description:
        "Planning dan integrasi Google Maps API buat logistics tracking dan route calculation di internal perusahaan.",
      longDescription:
        "Gue nyiapin ruang lingkup dan perkiraan pemakaian Google Maps API buat logistics tracking dan route calculation internal sebuah operator. Gue juga bantu perencanaan teknis dan bisnisnya, dari kapasitas sampai biaya API, sekalian bikin perencanaan rute lebih akurat lewat fitur location-based.",
      highlights: [
        "Nganalisis ruang lingkup Google Maps API dan perkiraan pemakaiannya",
        "Ngoptimalin arsitektur API supaya biayanya nggak jebol",
        "Bikin perencanaan rute lebih efisien dan jadwal kirim lebih akurat",
      ],
    },
    "proj-3": {
      title: "Google Workspace Security & Compliance PoC",
      description:
        "Proof of Concept restricted sharing policy, supaya akses dokumen antardepartemen lebih kekontrol.",
      longDescription:
        "Gue ngejalanin Proof of Concept Google Workspace buat salah satu perusahaan FMCG besar, fokusnya di restricted sharing policy. Gue nyiapin dokumentasi teknis dan saran penerapannya, sambil mastiin security configuration-nya nyambung sama aturan compliance internal mereka.",
      highlights: [
        "Nguji alur restricted sharing supaya akses dokumen lebih kekontrol",
        "Nyusun roadmap teknis penerapan dan security best practices",
        "Mastiin pengaturan Workspace sesuai standar compliance perusahaan",
      ],
    },
    "proj-4": {
      title: "GCP SSL Termination & Load Balancing Architecture",
      description:
        "Rancangan arsitektur GCP buat SSL termination dan load balancing yang aman, dengan biaya dan performa yang tetap dijaga.",
      longDescription:
        "Gue ngerancang arsitektur Google Cloud buat SSL termination dan load balancing supaya trafiknya kebagi dengan aman dan stabil. Rekomendasinya pakai Google Cloud Load Balancing dan Certificate Manager, dengan pertimbangan biaya dan performa.",
      highlights: [
        "Ngerancang SSL termination yang aman pakai GCP Certificate Manager",
        "Ngerancang pembagian trafik web yang gampang digedein pakai Cloud Load Balancing",
        "Nyeimbangin keamanan, performa, dan biaya operasional bulanan",
      ],
    },
    "proj-5": {
      title: "AI Chatbot Mobile App",
      description:
        "Aplikasi chatbot AI buat Android, dibikin pakai Flutter dan disambungin ke Firebase dan Gemini API.",
      longDescription:
        "Gue bikin aplikasi chatbot Android pakai Flutter dan Dart. Firebase ngurus authentication dan data storage, sedangkan jawabannya dari Gemini API. Di dalamnya ada chat UI yang dinamis, message handling, loading state, format timestamp, dan animasi pas pesan muncul. Development environment-nya gue siapin pakai Flutter, Dart, Android Studio, dan dependency pendukungnya.",
      highlights: [
        "Bikin aplikasi chatbot AI buat Android pakai Flutter",
        "Nyambungin Firebase buat authentication dan data storage",
        "Nyambungin Gemini API buat jawaban chatbot",
        "Bikin chat UI yang dinamis, lengkap sama message history dan loading state",
        "Nambahin transisi pesan pakai AnimatedSwitcher",
      ],
    },
  },
  repos: {
    "gcp-secure-landing-zone-terraform":
      "Landing zone Google Cloud pakai Terraform, udah termasuk VPC, IAM, logging, monitoring, dan budget guardrails.",
    "event-driven-logistics":
      "Reference architecture event-driven buat platform logistik di Cloud Run, Pub/Sub, Cloud Functions, dan BigQuery.",
    "cloud-run-app-prod":
      "Backend FastAPI di Cloud Run, pakai Cloud SQL, Secret Manager, Cloud Build, dan Terraform.",
    "gcp-cost-optimization":
      "Dashboard biaya dari data billing simulasi, isinya SQL BigQuery, saran rightsizing, dan budget alert.",
    "well-architected-review":
      "Perlengkapan buat nge-review cloud architecture: daftar pertanyaan, scoring model, dan template laporan.",
    "naikkuy-android-project": "Aplikasi Android buat layanan transportasi.",
  },
}
