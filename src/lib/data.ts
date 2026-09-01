import type {
  NavItem,
  Stat,
  TimelineItem,
  SkillCategory,
  Experience,
  Project,
  Certification,
  BlogPost,
  SocialLink,
} from "@/types";

// ─── Navigation ──────────────────────────────────────────────────────────────

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Blog", href: "#blog" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

// ─── Personal Info ───────────────────────────────────────────────────────────

export const PERSONAL_INFO = {
  name: "Adrian Maulana Yusup",
  firstName: "Adrian",
  title: "An Ordinary Person",
  subtitle: "Google Cloud Certified | Big Data & AI Enthusiast",
  bio: "I'm a person who is passionate about building secure and scalable cloud solutions. I enjoy solving complex problems, embracing new technologies, and continuously expanding my skills through lifelong learning. I believe that staying curious, adapting to change, and maintaining a growth mindset are essential to delivering meaningful technology solutions and creating lasting business value.",
  location: "Tangerang, Indonesia",
  availability: "Open to opportunities",
  github: "BlueDrians",
  email: "yadrianmaulana@gmail.com",
  linkedin: "Adrian Maulana Yusup",
};

// ─── Hero Stats ──────────────────────────────────────────────────────────────

export const HERO_STATS: Stat[] = [
  { label: "Years Experience", value: "2,5+" },
  { label: "GCP Certifications", value: "9" },
  { label: "Projects", value: "++" },
  { label: "Enterprise Clients", value: "++" },
];

// ─── Career Timeline ─────────────────────────────────────────────────────────

export const CAREER_TIMELINE: TimelineItem[] = [
  {
    year: "2025",
    role: "Information Technology Consultant",
    description:
      "Develop and implement technology strategies focused on drone services, spatial mapping, digital transformation, and operational productivity across business units",
  },
  {
    year: "2024-2025",
    role: "Cloud Architect",
    description:
      "Designed Google Cloud solutions, delivered consulting and Proofs of Concept, and supported cloud migration, infrastructure modernization, and digital transformation initiatives",
  },
  {
    year: "2024",
    role: "Cloud Engineer | Managed Services",
    description:
      "Investigated ETL and cloud infrastructure incidents, collaborated on production troubleshooting, and supported proactive service monitoring.",
  },
  {
    year: "2024",
    role: "Data Engineer Intern",
    description:
      "Developed and optimized ETL pipelines for enterprise data processing and integration workflows using SQL, Talend, and relational databases",
  },
  {
    year: "2023",
    role: "Planner Assistant Intern",
    description:
      "Supported maintenance operations through inventory database administration, document management, and asset-tracking activities at PT GMF AeroAsia Tbk",
    current: true,
  },
];

// ─── Skills ───────────────────────────────────────────────────
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    icon: "Code2",
    skills: [
      { name: "Python", level: "expert" },
      { name: "SQL", level: "expert" },
      { name: "Java", level: "advanced" },
      { name: "JavaScript", level: "advanced" },
      { name: "PHP", level: "intermediate" },
      { name: "R", level: "intermediate" },
      { name: "Dart", level: "intermediate" },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    icon: "Layers3",
    skills: [
      { name: "Pandas", level: "advanced" },
      { name: "NumPy", level: "advanced" },
      { name: "Node.js", level: "advanced" },
      { name: "React.js", level: "advanced" },
      { name: "jQuery", level: "intermediate" },
      { name: "Laravel", level: "intermediate" },
      { name: "CSS", level: "advanced" },
      { name: "Flutter", level: "intermediate" },
    ],
  },
  {
    id: "databases",
    label: "Databases & Cloud Storage",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", level: "advanced" },
      { name: "MySQL", level: "advanced" },
      { name: "BigQuery", level: "advanced" },
      { name: "Google Cloud Storage", level: "advanced" },
    ],
  },
  {
    id: "cloud-tools",
    label: "Cloud & Developer Tools",
    icon: "Cloud",
    skills: [
      { name: "Google Cloud Platform (GCP)", level: "expert" },
      { name: "Google Cloud CLI", level: "advanced" },
      { name: "Git", level: "advanced" },
      { name: "Docker", level: "advanced" },
      { name: "Grafana", level: "advanced" },
      { name: "VS Code", level: "advanced" },
    ],
  },
  {
    id: "other",
    label: "Other",
    icon: "BriefcaseBusiness",
    skills: [
      { name: "Google Workspace", level: "advanced" },
      { name: "Data Engineering", level: "advanced" },
      { name: "ETL", level: "advanced" },
      { name: "Cloud Architecture", level: "expert" },
      { name: "Digital Transformation", level: "advanced" },
      { name: "AI Solutions", level: "advanced" },
    ],
  },
  {
    id: "soft-skills",
    label: "Soft Skills",
    icon: "Users",
    skills: [
      { name: "Public Speaking", level: "advanced" },
      { name: "Negotiation", level: "advanced" },
      { name: "Time Management", level: "advanced" },
      { name: "Analytical & Critical Thinking", level: "advanced" },
      { name: "Leadership", level: "advanced" },
      { name: "Discipline", level: "advanced" },
    ],
  },
];

// ─── Experience ───────────────────────────────────────────────
export const EXPERIENCES: Experience[] = [
  {
    id: "exp-5",
    company: "Yatama Group",
    companyLogo: "/images/companies/yatama.png",
    role: "Information Technology Consultant",
    type: "Full-time Self Employed",
    location: "Tangerang, Indonesia",
    startDate: "2025-10",
    endDate: "Present",
    duration: "Present",
    description:
      "Develop and implement technology strategies across business units, with a focus on drone services, spatial mapping, and digital transformation.",
    achievements: [
      "Develop and implement technology strategies across business units, with a focus on drone services, spatial mapping, and digital transformation.",
      "Integrate technology solutions across business operations to improve cross-functional productivity and workflow efficiency.",
      "Lead technical activities covering drone operations, maintenance, servicing, and end-user training.",
      "Identify technology innovations and digital opportunities that support sustainable business growth.",
    ],
    technologies: [
      "Drone Services", "Spatial Mapping", "Digital Transformation",
    ],
  },
  {
    id: "exp-4",
    company: "Smartnet Magna Global",
    companyLogo: "/images/companies/smg.png",
    role: "Cloud Architect",
    type: "Full-time",
    location: "South Jakarta, Indonesia",
    startDate: "2024-11",
    endDate: "2025-09",
    duration: "11 mos",
    description:
      "Designed and implemented Google Cloud solutions for enterprise customers, delivering cloud consulting, solution architecture, technical workshops, and Proofs of Concept.",
    achievements: [
      "Designed and implemented Google Cloud solutions tailored to enterprise customer requirements.",
      "Delivered cloud consulting and solution architecture for Google Cloud, Google Workspace, and AI-driven solutions.",
      "Collaborated with cross-functional teams on cloud migration, infrastructure modernization, and digital transformation initiatives.",
      "Conducted technical workshops, solution demonstrations, and Proofs of Concept (PoCs) for enterprise customers.",
      "Assisted customers in optimizing cloud architectures for security, scalability, performance, and cost efficiency.",
    ],
    technologies: [
      "Google Cloud", "Google Workspace", "AI Solutions", "Cloud Architecture",
    ],
  },
  {
    id: "exp-3",
    company: "Smartnet Magna Global",
    companyLogo: "/images/companies/smg.png",
    role: "Cloud Engineer | Managed Services",
    type: "Full-time",
    location: "South Jakarta, Indonesia",
    startDate: "2024-09",
    endDate: "2024-10",
    duration: "2 mos",
    description:
      "Supported managed cloud and data services by investigating ETL pipelines, troubleshooting infrastructure incidents, and maintaining proactive monitoring and operational reporting.",
    achievements: [
      "Investigated and troubleshoot ETL pipelines and cloud infrastructure incidents to support service reliability.",
      "Collaborated with another engineering teams to resolve production issues and minimize service downtime.",
      "Created operational reports and supported proactive monitoring using enterprise monitoring tools.",
    ],
    technologies: [
      "Talend", "Grafana", "ETL", "Cloud Infrastructure", "Monitoring",
    ],
  },
  {
    id: "exp-2",
    company: "Smartnet Magna Global",
    companyLogo: "/images/companies/smg.png",
    role: "Data Engineer Intern",
    type: "Internship",
    location: "South Jakarta, Indonesia",
    startDate: "2024-03",
    endDate: "2024-08",
    duration: "6 mos",
    description:
      "Developed and optimized ETL pipelines for enterprise data processing and integration workflows using SQL, Talend, and relational databases.",
    achievements: [
      "Developed and optimized ETL pipelines for enterprise data processing and integration workflows.",
      "Worked with SQL, Talend, and relational databases to support data integration and migration activities.",
      "Assisted with data validation, troubleshooting, and performance optimization.",
      "Collaborated with the data engineering team to improve data quality and operational efficiency.",
    ],
    technologies: [
      "SQL", "Talend", "PostgreSQL", "Relational Databases", "ETL",
    ],
  },
  {
    id: "exp-1",
    company: "PT GMF AeroAsia Tbk",
    companyLogo: "/images/companies/gmf.png",
    role: "Planner Assistant Intern",
    type: "Internship",
    location: "Tangerang, Indonesia",
    startDate: "2023-02",
    endDate: "2023-06",
    duration: "5 mos",
    description:
      "Supported maintenance planning and inventory activities through accurate database administration, document management, and asset tracking.",
    achievements: [
      "Administered and updated maintenance inventory databases, maintaining 100% accuracy in operational records.",
      "Supported cross-department coordination through document management, including MD Sheets and Equipment Tags.",
      "Improved asset-tracking data accuracy to support maintenance scheduling and inventory planning.",
    ],
    technologies: [
      "MD Sheets", "Equipment Tags", "Inventory Database", "Asset Tracking",
    ],
  },
];

// ─── Projects ─────────────────────────────────────────────────
export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Serverless RAG Chatbot",
    slug: "serverless-rag-chatbot",
    description:
      "Serverless Retrieval-Augmented Generation (RAG) chatbot that ingests documents from Amazon S3, processes and embeds content through AWS Lambda, and stores vectors in Qdrant.",
    longDescription:
      "Building a serverless RAG chatbot with a document ingestion pipeline on Amazon S3 and AWS Lambda, vector storage in Qdrant, and a query workflow that retrieves relevant context, injects it into an LLM prompt, and returns grounded responses through API Gateway. Infrastructure and deployment are automated with Terraform and GitHub Actions, with CloudWatch logging and least-privilege IAM for security and observability. ",
    image: "/images/projects/serverless-rag-chatbot.jpg",
    architecture: "Amazon S3 → AWS Lambda → Qdrant → API Gateway → LLM",
    techStack: [
      "Python", "AWS Lambda", "Amazon S3", "API Gateway", "Qdrant",
      "Terraform", "GitHub Actions", "CloudWatch", "IAM",
    ],
    category: "AI & Serverless",
    githubUrl: "https://github.com/BlueDrians",
    featured: true,
    highlights: [
      "Serverless RAG document ingestion pipeline",
      "Vector retrieval with Qdrant for grounded responses",
      "Infrastructure and deployment automated with Terraform and GitHub Actions",
      "Least-privilege IAM and CloudWatch observability",
    ],
  },
  {
    id: "proj-2",
    title: "Google Maps Integration for Logistics & Routing",
    slug: "google-maps-logistics-tracking",
    description:
      "Google Maps API planning and integration initiative for internal enterprise logistics tracking and route-calculation needs.",
    longDescription:
      "Prepared the scope and estimated Google Maps API usage for an operator's internal logistics tracking and route-calculation needs. Supported technical and business planning for capacity and API cost optimization while improving route-planning accuracy through location-based capabilities.",
    image: "/images/projects/google-maps-kai.jpg",
    architecture: "Google Maps Platform APIs → Enterprise Logistics Tracking",
    techStack: [
      "Google Maps API", "Google Cloud",
    ],
    category: "Location & Maps",
    githubUrl: "https://github.com/BlueDrians",
    featured: true,
    highlights: [
      "Analyzed Google Maps API scope and projected usage metrics",
      "Optimized API architecture to prevent potential cost overruns",
      "Enhanced route-planning efficiency and delivery-schedule accuracy",
    ],
  },
  {
    id: "proj-3",
    title: "Google Workspace Security & Compliance PoC",
    slug: "google-workspace-security-poc",
    description:
      "Proof of Concept for restricted sharing policies to strengthen document access control across enterprise departments.",
    longDescription:
      "Conducted a Google Workspace Proof of Concept focused on restricted sharing policies for a leading FMCG enterprise. Prepared technical documentation and implementation recommendations, aligning proposed security configurations with internal compliance requirements.",
    image: "/images/projects/google-workspace-security.jpg",
    architecture: "Google Workspace Admin Console → Security Rules → DLP & Access Policies",
    techStack: [
      "Google Workspace", "Admin Console", "Data Loss Prevention", "Security Rules",
    ],
    category: "Google Workspace",
    githubUrl: "https://github.com/BlueDrians",
    featured: true,
    highlights: [
      "Validated restricted sharing workflows to improve document access control",
      "Delivered technical implementation roadmap and security best practices",
      "Ensured Workspace configuration aligned with corporate compliance standards",
    ],
  },
  {
    id: "proj-4",
    title: "GCP SSL Termination & Load Balancing Architecture",
    slug: "google-cloud-architecture-ssl-load-balancing",
    description:
      "GCP architecture design for secure SSL termination and load balancing with attention to cost and performance.",
    longDescription:
      "Designed a Google Cloud architecture for SSL termination and load balancing to support secure and stable traffic distribution, recommending Google Cloud Load Balancing and Certificate Manager with attention to cost and performance.",
    image: "/images/projects/google-cloud-ssl-load-balancing.jpg",
    architecture: "Client → HTTPS Load Balancer → SSL Certificate Management → Backend",
    techStack: [
      "Google Cloud", "VPC Networking", "Google Cloud CLI", "Cloud Load Balancing", "Certificate Manager",
    ],
    category: "Cloud Architecture",
    githubUrl: "https://github.com/BlueDrians",
    featured: true,
    highlights: [
      "Architected secure SSL termination using GCP Certificate Manager",
      "Designed scalable web traffic distribution using Cloud Load Balancing",
      "Balanced infrastructure security, performance, and monthly operational costs",
    ],
  },
  {
  id: "proj-5",
  title: "AI Chatbot Mobile App",
  slug: "ai-chatbot-mobile",
  description:
    "AI-powered Android chatbot application built with Flutter and integrated with Firebase and the Gemini API.",
  longDescription:
    "Developed a mobile Android chatbot application using Flutter and Dart, with Firebase integration for authentication and data storage and the Gemini API for AI-generated responses. The application includes a dynamic chat interface, message handling, loading states, timestamp formatting, and animated message transitions. The development environment was prepared with Flutter, Dart, Android Studio, and the required supporting dependencies.",
  image: "/images/projects/ai-chatbot-mobile.jpg",
  architecture:
    "Flutter Android App → Firebase Authentication & Data Storage → Gemini API",
  techStack: [
    "Flutter",
    "Dart",
    "Firebase",
    "Gemini API",
    "Android Studio",
    "Google Generative AI",
  ],
  category: "AI & Mobile",
  githubUrl: "https://github.com/BlueDrians",
  featured: true,
  highlights: [
    "Built an AI-powered chatbot application for Android using Flutter",
    "Integrated Firebase for authentication and data storage",
    "Integrated Gemini API for AI-generated chatbot responses",
    "Implemented dynamic chat UI with message history and loading states",
    "Added animated message transitions using AnimatedSwitcher",
  ],
  },
];

// ─── Certifications ───────────────────────────────────────────
export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-cdl",
    name: "Cloud Digital Leader",
    shortName: "Cloud Digital Leader",
    issuer: "Google Cloud",
    credentialId: "eb7828d9-a276-4311-9386-159110d28234",
    credentialUrl: "https://www.credly.com/badges/eb7828d9-a276-4311-9386-159110d28234/linked_in_profile",
    issueDate: "",
    badgeColor: "#4285F4",
    level: "leader",
    description: "Google Cloud certification.",
  },
  {
    id: "cert-ace",
    name: "Associate Cloud Engineer",
    shortName: "Associate Cloud Engineer",
    issuer: "Google Cloud",
    credentialId: "e89faca0-0fb3-45e7-9eef-1fee73f055bb",
    credentialUrl: "https://www.credly.com/badges/e89faca0-0fb3-45e7-9eef-1fee73f055bb/public_url",
    issueDate: "",
    badgeColor: "#0F9D58",
    level: "associate",
    description: "Google Cloud certification.",
  },
  {
    id: "cert-pcne",
    name: "Professional Cloud Network Engineer",
    shortName: "Cloud Network Engineer",
    issuer: "Google Cloud",
    credentialId: "3fa2b1c2-51f7-487b-8c69-33733c3e6159",
    credentialUrl: "https://www.credly.com/badges/3fa2b1c2-51f7-487b-8c69-33733c3e6159/public_url",
    issueDate: "",
    badgeColor: "#4285F4",
    level: "professional",
    description: "Google Cloud certification.",
  },
  {
    id: "cert-pcde",
    name: "Professional Cloud DevOps Engineer",
    shortName: "Cloud DevOps Engineer",
    issuer: "Google Cloud",
    credentialId: "a69675d5-b79a-461f-b79c-064ca0254ec3",
    credentialUrl: "https://www.credly.com/badges/a69675d5-b79a-461f-b79c-064ca0254ec3/public_url",
    issueDate: "",
    badgeColor: "#DB4437",
    level: "professional",
    description: "Google Cloud certification.",
  },
  {
    id: "cert-pde",
    name: "Professional Data Engineer",
    shortName: "Data Engineer",
    issuer: "Google Cloud",
    credentialId: "b302795c-d98d-4f49-9335-0e8c21e27172",
    credentialUrl: "https://www.credly.com/badges/b302795c-d98d-4f49-9335-0e8c21e27172/public_url",
    issueDate: "",
    badgeColor: "#F4B400",
    level: "professional",
    description: "Google Cloud certification.",
  },
  {
    id: "cert-pca",
    name: "Professional Cloud Architect",
    shortName: "Cloud Architect",
    issuer: "Google Cloud",
    credentialId: "ab140a45-a7ff-4142-8307-c1fe81bf2d7d",
    credentialUrl: "https://www.credly.com/badges/ab140a45-a7ff-4142-8307-c1fe81bf2d7d/public_url",
    issueDate: "",
    badgeColor: "#4285F4",
    level: "professional",
    description: "Google Cloud certification.",
  },
  {
    id: "cert-pgwa",
    name: "Professional Google Workspace Administrator",
    shortName: "Workspace Administrator",
    issuer: "Google Cloud",
    credentialId: "f6880f05-3a09-4a13-a5df-29589c924b6b",
    credentialUrl: "https://www.credly.com/badges/f6880f05-3a09-4a13-a5df-29589c924b6b/public_url",
    issueDate: "",
    badgeColor: "#4285F4",
    level: "professional",
    description: "Google Cloud certification.",
  },
  {
    id: "cert-pcdb",
    name: "Professional Cloud Database Engineer",
    shortName: "Cloud Database Engineer",
    issuer: "Google Cloud",
    credentialId: "5d360303-29c4-426c-835e-4a2ae14b8fcf",
    credentialUrl: "https://www.credly.com/badges/5d360303-29c4-426c-835e-4a2ae14b8fcf/public_url",
    issueDate: "",
    badgeColor: "#0F9D58",
    level: "professional",
    description: "Google Cloud certification.",
  },
  {
    id: "cert-pcse",
    name: "Professional Cloud Security Engineer",
    shortName: "Cloud Security Engineer",
    issuer: "Google Cloud",
    credentialId: "3e44518a-de79-4713-ae6b-bd76f48f1094",
    credentialUrl: "https://www.credly.com/badges/3e44518a-de79-4713-ae6b-bd76f48f1094/public_url",
    issueDate: "",
    badgeColor: "#DB4437",
    level: "professional",
    description: "Google Cloud certification.",
  },
];

// ─── Blog Posts ───────────────────────────────────────────────────────────────

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "gke-best-practices",
    title: "GKE Production Best Practices: Security, Reliability and Cost",
    excerpt: "A comprehensive guide to running production workloads on Google Kubernetes Engine covering node auto-provisioning, Workload Identity, network policies, and cost optimization strategies.",
    category: "Kubernetes",
    tags: ["GKE", "Kubernetes", "Security", "Cost Optimization"],
    readTime: 12,
    publishedAt: "n/a",
    slug: "gke-production-best-practices",
    author: "Adrian Maulana Yusup",
  },
  {
    id: "terraform-gcp-modules",
    title: "Building Reusable Terraform Modules for GCP",
    excerpt: "How I built a library of opinionated Terraform modules for GCP that is now used across 15+ enterprise projects with architecture decisions, testing, and CI/CD.",
    category: "Infrastructure as Code",
    tags: ["Terraform", "GCP", "IaC", "DevOps"],
    readTime: 9,
    publishedAt: "n/a",
    slug: "terraform-gcp-modules",
    author: "Adrian Maulana Yusup",
  },
  {
    id: "rag-vertex-ai",
    title: "Building a RAG System with Vertex AI and Gemini",
    excerpt: "Step-by-step guide to building a production-ready Retrieval-Augmented Generation system using Vertex AI Vector Search, Gemini 1.5 Pro, and Cloud Run.",
    category: "AI & ML",
    tags: ["Vertex AI", "Gemini", "RAG", "LangChain"],
    readTime: 15,
    publishedAt: "n/a",
    slug: "rag-vertex-ai-gemini",
    author: "Adrian Maulana Yusup",
  },
  {
    id: "cloud-cost-optimization",
    title: "Cutting GCP Costs by 40%: A Practical Guide",
    excerpt: "Real-world strategies that helped reduce Google Cloud spending by 40% without sacrificing performance through committed use discounts, rightsizing, and architectural changes.",
    category: "Cloud Architecture",
    tags: ["GCP", "Cost Optimization", "FinOps"],
    readTime: 8,
    publishedAt: "n/a",
    slug: "gcp-cost-optimization",
    author: "Adrian Maulana Yusup",
  },
  {
    id: "workspace-migration-blog",
    title: "Google Workspace Enterprise Migration: Lessons Learned",
    excerpt: "Key lessons from migrating a 500-seat oil and gas company to Google Workspace covering change management, data migration pitfalls, and SSO integration.",
    category: "Cloud Migration",
    tags: ["Google Workspace", "Migration", "Enterprise"],
    readTime: 10,
    publishedAt: "n/a",
    slug: "google-workspace-enterprise-migration",
    author: "Adrian Maulana Yusup",
  },
  {
    id: "cloud-security",
    title: "Zero Trust Architecture on GCP with BeyondCorp",
    excerpt: "How to implement Zero Trust network access on Google Cloud using BeyondCorp Enterprise, Identity-Aware Proxy, and VPC Service Controls.",
    category: "Security",
    tags: ["Security", "Zero Trust", "BeyondCorp", "GCP"],
    readTime: 11,
    publishedAt: "n/a",
    slug: "zero-trust-gcp-beyondcorp",
    author: "Adrian Maulana Yusup",
  },
];

// ─── Social Links ─────────────────────────────────────────────────────────────

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/BlueDrians",
    icon: "Github",
    username: "BlueDrians",
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/adrian-maulana-yusup-27aa58234/",
    icon: "Linkedin",
    username: "adrianmaulanayusup",
  },
  {
    platform: "Email",
    url: "mailto:yadrianmaulana@gmail.com",
    icon: "Mail",
    username: "yadrianmaulana@gmail.com",
  },
];

// ─── GitHub Repos (Static Placeholders) ──────────────────────────────────────

export const GITHUB_REPOS = [
  {
    name: "gcp-terraform-modules",
    description: "Production-ready Terraform modules for Google Cloud Platform including VPC, GKE, Cloud Run, and Cloud SQL.",
    language: "HCL",
    languageColor: "#844FBA",
    stars: 48,
    forks: 12,
    url: "https://github.com/BlueDrians/gcp-secure-landing-zone-terraform",
  },
  {
    name: "naikkuy-android-project",
    description: "An innovative Android mobile application providing efficient, secure, and user-friendly transportation solutions.",
    language: "Javascript",
    languageColor: "#cb171e",
    stars: 31,
    forks: 8,
    url: "https://github.com/BlueDrians/naikkuy-android-project",
  },
  {
    name: "cloud-run-blue-green",
    description: "Automated blue/green deployments for Google Cloud Run using Cloud Build.",
    language: "HCL",
    languageColor: "#3572A5",
    stars: 24,
    forks: 5,
    url: "https://github.com/BlueDrians/cloud-run-blue-green",
  },
  {
    name: "gcp-cost-optimizer",
    description: "CLI tool to analyze GCP billing data and suggest cost optimization opportunities using BigQuery.",
    language: "Python",
    languageColor: "#00ADD8",
    stars: 19,
    forks: 4,
    url: "https://github.com/BlueDrians/gcp-cost-optimizer",
  },
];
