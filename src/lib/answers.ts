import {
  CERTIFICATIONS,
  EXPERIENCES,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/lib/data"
import { formatMonth, formatPeriod } from "@/lib/utils"

export interface Answer {
  text: string
  items?: string[]
  link?: { label: string; href: string }
}

/** Padded with spaces so that whole words can be found with includes(). */
function normalize(text: string) {
  const words = text.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim()
  return ` ${words} `
    .replace(" google cloud platform gcp ", " google cloud ")
    .replace(" google cloud platform ", " google cloud ")
    .replace(" gcp ", " google cloud ")
    .replace(/ (react|node) js /g, " $1 ")
}

const hasAny = (query: string, phrases: string[]) =>
  phrases.some((phrase) => query.includes(` ${phrase} `))

const SKILLS = SKILL_CATEGORIES.flatMap((category) => category.skills.map((skill) => skill.name))

const TOOLS = [
  ...new Set([
    ...SKILLS,
    ...PROJECTS.flatMap((project) => project.techStack),
    ...EXPERIENCES.flatMap((job) => job.technologies),
  ]),
]
  .map((name) => ({ name, key: normalize(name) }))
  // "R" alone would match too many questions. Longer names win over shorter ones.
  .filter((tool) => tool.key.length > 4)
  .sort((a, b) => b.key.length - a.key.length)

const COMMON_WORDS = new Set([
  "and", "the", "you", "your", "for", "with", "what", "how", "can", "are", "do", "did", "have",
  "in", "is", "of", "on", "to", "or", "us", "we", "my", "me", "it", "at", "time", "management",
  "services", "digital", "code", "thinking",
])

function aboutTool({ name, key }: { name: string; key: string }): Answer {
  const uses = (names: string[]) => names.some((other) => normalize(other).includes(key))
  const projects = PROJECTS.filter((project) => uses([...project.techStack, project.category]))
  const jobs = EXPERIENCES.filter((job) => uses(job.technologies))

  if (projects.length + jobs.length === 0) {
    return {
      text: `${name} is in my skills list. No project or job on this site lists it separately.`,
      link: { label: "See skills", href: "#skills" },
    }
  }
  return {
    text: `Where I used ${name}:`,
    items: [
      ...projects.map((project) => `${project.title} (project)`),
      ...jobs.map((job) => `${job.role}, ${job.company}`),
    ],
    link: projects.length
      ? { label: "See projects", href: "#projects" }
      : { label: "See experience", href: "#experience" },
  }
}

export function answerQuestion(question: string): Answer {
  const query = normalize(question)

  const project = PROJECTS.find((item) => query.includes(normalize(item.title)))
  if (project) {
    return {
      text: project.description.trim(),
      items: [`Built with ${project.techStack.join(", ")}`],
      link: { label: "See projects", href: "#projects" },
    }
  }

  if (hasAny(query, ["certification", "certifications", "certificate", "certificates", "certified", "cert", "certs", "sertifikasi", "sertifikat"])) {
    const today = new Date().toISOString().slice(0, 10)
    const isValid = (date?: string) => !date || date >= today
    const valid = CERTIFICATIONS.filter((item) => isValid(item.expiryDate))
    const expired = CERTIFICATIONS.filter((item) => !isValid(item.expiryDate))
    return {
      text: `${valid.length} certifications are valid today${expired.length ? ` and ${expired.length} have expired` : ""}.`,
      items: [
        ...valid.map((item) =>
          item.expiryDate ? `${item.name}, valid until ${formatMonth(item.expiryDate)}` : item.name,
        ),
        ...expired.map((item) => `${item.name}, expired ${formatMonth(item.expiryDate!)}`),
      ],
      link: { label: "See certifications", href: "#certifications" },
    }
  }

  if (hasAny(query, ["contact", "email", "reach", "hire", "hiring", "available", "availability", "whatsapp", "linkedin", "kontak", "hubungi", "rekrut"])) {
    return {
      text: `${PERSONAL_INFO.availability}. Write to ${PERSONAL_INFO.email} or use the contact form.`,
      link: { label: "Go to the contact form", href: "#contact" },
    }
  }

  const tool = TOOLS.find((item) => query.includes(item.key))
  if (tool) return aboutTool(tool)
  // Only part of longer names such as "AWS Lambda" and "AI Solutions"
  for (const name of ["AWS", "AI"]) {
    if (hasAny(query, [name.toLowerCase()])) return aboutTool({ name, key: normalize(name) })
  }

  if (hasAny(query, ["current", "currently", "now", "today", "present", "sekarang", "saat ini"])) {
    const job = EXPERIENCES[0]
    return {
      text: `My current role is ${job.role} at ${job.company}, since ${formatMonth(job.startDate)}. ${job.description}`,
      link: { label: "See experience", href: "#experience" },
    }
  }

  if (hasAny(query, ["experience", "career", "work", "worked", "working", "job", "jobs", "history", "background", "timeline", "company", "companies", "pengalaman", "karier", "karir", "kerja", "pekerjaan"])) {
    return {
      text: "My jobs, newest first:",
      items: EXPERIENCES.map(
        (job) => `${job.role}, ${job.company}. ${formatPeriod(job.startDate, job.endDate)}`,
      ),
      link: { label: "See experience", href: "#experience" },
    }
  }

  if (hasAny(query, ["project", "projects", "portfolio", "built", "build", "proyek"])) {
    return {
      text: "Projects on this site:",
      items: PROJECTS.map((item) => item.title),
      link: { label: "See projects", href: "#projects" },
    }
  }

  if (hasAny(query, ["skill", "skills", "technology", "technologies", "tech", "stack", "tools", "keahlian", "kemampuan", "teknologi"])) {
    return {
      text: "What I work with:",
      items: SKILL_CATEGORIES.map(
        (category) => `${category.label}: ${category.skills.map((skill) => skill.name).join(", ")}`,
      ),
      link: { label: "See skills", href: "#skills" },
    }
  }

  if (hasAny(query, ["where", "location", "located", "based", "live", "lokasi", "tinggal", "mana"])) {
    return { text: `I'm based in ${PERSONAL_INFO.location}.` }
  }

  if (hasAny(query, ["who", "about", "yourself", "adrian", "siapa", "tentang"])) {
    return { text: PERSONAL_INFO.bio, link: { label: "See about", href: "#about" } }
  }

  if (hasAny(query, ["github", "code", "repo", "repos", "repository", "repositories"])) {
    return {
      text: "My public repositories are listed in the GitHub section.",
      link: { label: "See GitHub", href: "#github" },
    }
  }

  const words = query.trim().split(" ").filter((word) => word.length > 1 && !COMMON_WORDS.has(word))
  const word = words.find((item) => TOOLS.some((candidate) => candidate.key.includes(` ${item} `)))
  if (word) {
    const name = word.length <= 3 ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)
    return aboutTool({ name, key: ` ${word} ` })
  }

  return {
    text: "I don't have an answer for that here. Try a topic such as projects, experience, or a tool like Terraform, or send me the question.",
    link: { label: "Go to the contact form", href: "#contact" },
  }
}
