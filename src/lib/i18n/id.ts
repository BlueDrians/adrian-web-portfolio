import type { Text } from "./en"

/** Casual Indonesian, the way Adrian talks: gue and lo, tech words stay English. */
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
    bio: "Awalnya gue ngurusin perencanaan perawatan pesawat di GMF AeroAsia. Terus nyemplung ke data pipeline dan Google Cloud di Smartnet Magna Global, dari anak magang data engineer jadi cloud architect, nggak sampai setahun. Sekarang gue konsultan IT di Yatama Group, pegang layanan drone, pemetaan spasial, sama transformasi digital.",
    location: "Tangerang, Indonesia",
    availability: "Lagi terbuka buat peluang baru",
  },
  skillGroups: {
    "cloud-tools": "Cloud dan tools developer",
    databases: "Database dan penyimpanan cloud",
    languages: "Bahasa pemrograman",
    frameworks: "Framework dan library",
    other: "Bidang kerja",
    "soft-skills": "Soft skill",
  },
  skillNames: {
    "Cloud Architecture": "Arsitektur Cloud",
    "Digital Transformation": "Transformasi Digital",
    "AI Solutions": "Solusi AI",
    Negotiation: "Negosiasi",
    "Time Management": "Manajemen Waktu",
    "Analytical & Critical Thinking": "Berpikir Analitis & Kritis",
    Leadership: "Kepemimpinan",
    Discipline: "Disiplin",
    "Drone Services": "Layanan Drone",
    "Spatial Mapping": "Pemetaan Spasial",
    "Cloud Infrastructure": "Infrastruktur Cloud",
    "Relational Databases": "Database Relasional",
    "Inventory Database": "Database Inventaris",
    "Asset Tracking": "Pelacakan Aset",
  },
  jobs: {
    "exp-5": {
      type: "Full-time, usaha sendiri",
      location: "Tangerang, Indonesia",
      description:
        "Nyusun dan ngejalanin strategi teknologi buat beberapa unit bisnis, fokusnya di layanan drone, pemetaan spasial, dan transformasi digital.",
      achievements: [
        "Nyambungin teknologi ke operasional bisnis supaya kerja antartim lebih cepat dan nggak ribet.",
        "Mimpin urusan teknis drone, mulai dari operasional, perawatan, servis, sampai ngelatih penggunanya.",
        "Nyari teknologi baru dan peluang digital yang bisa bantu bisnisnya terus tumbuh.",
      ],
    },
    "exp-4": {
      type: "Full-time",
      location: "Jakarta Selatan, Indonesia",
      description:
        "Ngerancang dan masang solusi Google Cloud buat pelanggan enterprise, termasuk konsultasi, arsitektur solusi, workshop teknis, dan Proof of Concept.",
      achievements: [
        "Ngerancang dan masang solusi Google Cloud sesuai kebutuhan tiap pelanggan enterprise.",
        "Ngasih konsultasi cloud dan arsitektur solusi buat Google Cloud, Google Workspace, dan solusi berbasis AI.",
        "Bareng tim lain ngerjain migrasi cloud, modernisasi infrastruktur, dan transformasi digital.",
        "Ngisi workshop teknis, demo solusi, dan Proof of Concept (PoC) buat pelanggan enterprise.",
        "Bantu pelanggan ngerapiin arsitektur cloud mereka biar lebih aman, kenceng, gampang digedein, dan hemat biaya.",
      ],
    },
    "exp-3": {
      type: "Full-time",
      location: "Jakarta Selatan, Indonesia",
      description:
        "Jagain layanan cloud dan data: nelusurin masalah di pipeline ETL, beresin gangguan infrastruktur, plus ngurus monitoring dan laporan operasional.",
      achievements: [
        "Nelusurin dan beresin masalah di pipeline ETL dan infrastruktur cloud supaya layanannya tetap stabil.",
        "Kerja bareng tim engineering lain buat nyelesain masalah di production dan nekan downtime.",
        "Bikin laporan operasional dan mantau sistem pakai tools monitoring enterprise, jadi masalah ketahuan lebih awal.",
      ],
    },
    "exp-2": {
      type: "Magang",
      location: "Jakarta Selatan, Indonesia",
      description:
        "Bikin dan ngoptimalin pipeline ETL buat ngolah dan nyatuin data enterprise, pakai SQL, Talend, dan database relasional.",
      achievements: [
        "Bikin dan ngoptimalin pipeline ETL buat ngolah dan nyatuin data enterprise.",
        "Pakai SQL, Talend, dan database relasional buat integrasi dan migrasi data.",
        "Bantu validasi data, nyari sumber masalah, dan ngebut-in prosesnya.",
        "Bareng tim data engineering naikin kualitas data dan bikin kerjaan lebih efisien.",
      ],
    },
    "exp-1": {
      type: "Magang",
      location: "Tangerang, Indonesia",
      description:
        "Bantu perencanaan perawatan dan inventaris lewat pengelolaan database, dokumen, dan pelacakan aset yang rapi.",
      achievements: [
        "Ngelola dan update database inventaris perawatan, dengan akurasi catatan operasional 100%.",
        "Bantu koordinasi antardepartemen lewat pengelolaan dokumen, termasuk MD Sheet dan Equipment Tag.",
        "Bikin data pelacakan aset lebih akurat buat jadwal perawatan dan perencanaan inventaris.",
      ],
    },
  },
  work: {
    "proj-1": {
      title: "Chatbot RAG Serverless",
      description:
        "Chatbot serverless berbasis Retrieval-Augmented Generation (RAG). Dokumennya diambil dari Amazon S3, diolah dan dijadiin embedding di AWS Lambda, terus vektornya disimpan di Qdrant.",
      longDescription:
        "Chatbot RAG serverless yang lagi gue bangun. Dokumen masuk lewat Amazon S3 dan AWS Lambda, vektornya disimpan di Qdrant. Pas ada pertanyaan, sistem nyari konteks yang nyambung, masukin ke prompt LLM, terus balikin jawaban yang ada dasarnya lewat API Gateway. Infrastruktur dan deployment-nya otomatis pakai Terraform dan GitHub Actions. Buat keamanan dan pemantauan, ada log CloudWatch dan IAM dengan akses seperlunya aja.",
      highlights: [
        "Pipeline serverless buat masukin dokumen ke RAG",
        "Pencarian vektor pakai Qdrant supaya jawabannya ada dasarnya",
        "Infrastruktur dan deployment otomatis pakai Terraform dan GitHub Actions",
        "IAM dengan akses seperlunya dan pemantauan lewat CloudWatch",
      ],
    },
    "proj-2": {
      title: "Integrasi Google Maps buat Logistik & Rute",
      description:
        "Perencanaan dan integrasi Google Maps API buat ngelacak logistik dan ngitung rute di internal perusahaan.",
      longDescription:
        "Gue nyiapin ruang lingkup dan perkiraan pemakaian Google Maps API buat pelacakan logistik dan perhitungan rute internal sebuah operator. Gue juga bantu perencanaan teknis dan bisnisnya, dari kapasitas sampai biaya API, sekalian bikin perencanaan rute lebih akurat lewat data lokasi.",
      highlights: [
        "Nganalisis ruang lingkup Google Maps API dan perkiraan pemakaiannya",
        "Ngoptimalin arsitektur API supaya biayanya nggak jebol",
        "Bikin perencanaan rute lebih efisien dan jadwal kirim lebih akurat",
      ],
    },
    "proj-3": {
      title: "PoC Keamanan & Kepatuhan Google Workspace",
      description:
        "Proof of Concept aturan berbagi dokumen yang lebih ketat, supaya akses dokumen antardepartemen lebih kekontrol.",
      longDescription:
        "Gue ngejalanin Proof of Concept Google Workspace buat salah satu perusahaan FMCG besar, fokusnya di aturan berbagi yang dibatasi. Gue nyiapin dokumentasi teknis dan saran penerapannya, sambil mastiin pengaturan keamanannya nyambung sama aturan kepatuhan internal mereka.",
      highlights: [
        "Nguji alur berbagi yang dibatasi supaya akses dokumen lebih kekontrol",
        "Nyusun roadmap teknis penerapan dan praktik keamanan terbaik",
        "Mastiin pengaturan Workspace sesuai standar kepatuhan perusahaan",
      ],
    },
    "proj-4": {
      title: "Arsitektur SSL Termination & Load Balancing di GCP",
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
      title: "Aplikasi Chatbot AI di HP",
      description:
        "Aplikasi chatbot AI buat Android, dibikin pakai Flutter dan disambungin ke Firebase dan Gemini API.",
      longDescription:
        "Gue bikin aplikasi chatbot Android pakai Flutter dan Dart. Firebase ngurus login dan penyimpanan data, sedangkan jawabannya dari Gemini API. Di dalamnya ada tampilan chat yang dinamis, pengelolaan pesan, status loading, format waktu, dan animasi pas pesan muncul. Lingkungan kerjanya gue siapin pakai Flutter, Dart, Android Studio, dan dependensi pendukungnya.",
      highlights: [
        "Bikin aplikasi chatbot AI buat Android pakai Flutter",
        "Nyambungin Firebase buat login dan penyimpanan data",
        "Nyambungin Gemini API buat jawaban chatbot",
        "Bikin tampilan chat yang dinamis, lengkap sama riwayat pesan dan status loading",
        "Nambahin animasi pergantian pesan pakai AnimatedSwitcher",
      ],
    },
  },
  repos: {
    "gcp-secure-landing-zone-terraform":
      "Landing zone Google Cloud pakai Terraform, udah termasuk VPC, IAM, logging, monitoring, dan pengaman budget.",
    "event-driven-logistics":
      "Contoh arsitektur platform logistik berbasis event di Cloud Run, Pub/Sub, Cloud Functions, dan BigQuery.",
    "cloud-run-app-prod":
      "Backend FastAPI di Cloud Run, pakai Cloud SQL, Secret Manager, Cloud Build, dan Terraform.",
    "gcp-cost-optimization":
      "Dashboard biaya dari data billing simulasi, isinya SQL BigQuery, saran rightsizing, dan peringatan budget.",
    "well-architected-review":
      "Perlengkapan buat nge-review arsitektur cloud: daftar pertanyaan, model penilaian, dan template laporan.",
    "naikkuy-android-project": "Aplikasi Android buat layanan transportasi.",
  },
}
