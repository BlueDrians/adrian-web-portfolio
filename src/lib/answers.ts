import { PERSONAL_INFO } from "@/lib/data"
import type { Site } from "@/lib/i18n"
import { fill, formatMonth, formatPeriod } from "@/lib/i18n/format"

export interface Answer {
  text: string
  items?: string[]
  link?: { label: string; href: string }
}

/** Padded with spaces so that whole words can be found with includes(). */
function normalize(text: string) {
  const words = text
    .toLowerCase()
    // Arabic is often typed without vowel marks and hamza
    .replace(/[\u064b-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}+#]+/gu, " ")
    .trim()
  return ` ${words} `
    .replace(" google cloud platform gcp ", " google cloud ")
    .replace(" google cloud platform ", " google cloud ")
    .replace(" gcp ", " google cloud ")
    .replace(/ (react|node) js /g, " $1 ")
}

/** Finds whole words. A star stands for any ending, as in "proyek*" for
    "proyeknya". Arabic words also match with letters in front. */
const hasAny = (query: string, phrases: string) =>
  phrases.split(", ").some((phrase) => {
    if (/[\u0600-\u06ff]/.test(phrase)) return query.includes(normalize(phrase).trim())
    return query.includes(phrase.endsWith("*") ? ` ${phrase.slice(0, -1)}` : ` ${phrase} `)
  })

const listTools = ({ skills, projects, jobs }: Site) =>
  [
    ...new Set([
      ...skills.flatMap((category) => category.names),
      ...projects.flatMap((project) => project.techStack),
      ...jobs.flatMap((job) => job.technologies),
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

function aboutTool({ name, key }: { name: string; key: string }, site: Site): Answer {
  const t = site.t.ask
  const uses = (names: string[]) => names.some((other) => normalize(other).includes(key))
  const projects = site.projects.filter((project) => uses([...project.techStack, project.category]))
  const jobs = site.jobs.filter((job) => uses(job.technologies))

  if (projects.length + jobs.length === 0) {
    return {
      text: fill(t.toolOnlyListed, { tool: name }),
      link: { label: t.seeSkills, href: "#skills" },
    }
  }
  return {
    text: fill(t.toolUsed, { tool: name }),
    items: [
      ...projects.map((project) => fill(t.projectItem, { title: project.title })),
      ...jobs.map((job) => [job.role.replace(" | ", site.t.comma), job.company].join(site.t.comma)),
    ],
    link: projects.length
      ? { label: t.seeProjects, href: "#projects" }
      : { label: t.seeExperience, href: "#experience" },
  }
}

export function answerQuestion(question: string, site: Site): Answer {
  const t = site.t.ask
  const tools = listTools(site)
  const query = normalize(question)

  const project = site.projects.find((item) => query.includes(normalize(item.title)))
  if (project) {
    return {
      text: project.description.trim(),
      items: [fill(t.builtWith, { tools: project.techStack.join(site.t.comma) })],
      link: { label: t.seeProjects, href: "#projects" },
    }
  }

  if (
    hasAny(
      query,
      "certification, certifications, certificate, certificates, certified, cert, certs, sertif*, شهاد",
    )
  ) {
    const today = new Date().toISOString().slice(0, 10)
    const isValid = (date?: string) => !date || date >= today
    const valid = site.certifications.filter((item) => isValid(item.expiryDate))
    const expired = site.certifications.filter((item) => !isValid(item.expiryDate))
    return {
      text: fill(expired.length ? t.certsMixed : t.certsValid, {
        valid: valid.length,
        expired: expired.length,
      }),
      items: [
        ...valid.map((item) =>
          item.expiryDate
            ? fill(t.certValid, { name: item.name, month: formatMonth(item.expiryDate, site.t) })
            : item.name,
        ),
        ...expired.map((item) =>
          fill(t.certExpired, { name: item.name, month: formatMonth(item.expiryDate!, site.t) }),
        ),
      ],
      link: { label: t.seeCertifications, href: "#certifications" },
    }
  }

  if (
    hasAny(
      query,
      "contact, email, reach, hire, hiring, available, availability, whatsapp, linkedin, kontak*, ngontak*, hubungi*, rekrut*, loker, lowongan, تواصل, اتواصل, توظيف, بريدك, راسل",
    )
  ) {
    return {
      text: fill(t.contact, {
        availability: site.t.person.availability,
        email: PERSONAL_INFO.email,
      }),
      link: { label: t.goToForm, href: "#contact" },
    }
  }

  const tool = tools.find((item) => query.includes(item.key))
  if (tool) return aboutTool(tool, site)
  // Only part of longer names such as "AWS Lambda" and "AI Solutions"
  for (const name of ["AWS", "AI"]) {
    if (hasAny(query, name.toLowerCase())) return aboutTool({ name, key: normalize(name) }, site)
  }

  if (
    hasAny(
      query,
      "current, currently, now, today, present, sekarang, saat ini, skrg, lagi kerja, الان, حاليا, اليوم",
    )
  ) {
    const job = site.jobs[0]
    return {
      text: fill(t.now, {
        role: job.role,
        company: job.company,
        month: formatMonth(job.startDate, site.t),
        description: job.description,
      }),
      link: { label: t.seeExperience, href: "#experience" },
    }
  }

  if (
    hasAny(
      query,
      "experience, career, work, worked, working, job, jobs, history, background, timeline, company, companies, pengalaman*, karier*, karir*, kerja*, pekerjaan*, magang, خبر, وظيف, وظائف, عمل, مسير",
    )
  ) {
    return {
      text: t.jobs,
      items: site.jobs.map(
        (job) =>
          `${[job.role.replace(" | ", site.t.comma), job.company].join(site.t.comma)}. ${formatPeriod(job.startDate, job.endDate, site.t)}`,
      ),
      link: { label: t.seeExperience, href: "#experience" },
    }
  }

  if (
    hasAny(
      query,
      "project, projects, portfolio, built, build, proyek*, projek*, bikin apa*, مشروع, مشاريع, انجز",
    )
  ) {
    return {
      text: t.projects,
      items: site.projects.map((item) => item.title),
      link: { label: t.seeProjects, href: "#projects" },
    }
  }

  if (
    hasAny(
      query,
      "skill, skills, technology, technologies, tech, stack, tools, keahlian*, kemampuan*, teknologi*, bisa apa*, مهار, ادوات, تقني",
    )
  ) {
    return {
      text: t.skills,
      items: site.skills.map((category) => `${category.label}: ${category.names.join(site.t.comma)}`),
      link: { label: t.seeSkills, href: "#skills" },
    }
  }

  if (
    hasAny(
      query,
      "where, location, located, based, live, mana, lokasi*, tinggal*, domisili, dimana, اين, تسكن, تقيم",
    )
  ) {
    return { text: fill(t.location, { location: site.t.person.location }) }
  }

  if (
    hasAny(
      query,
      "who, about, yourself, adrian, siapa*, tentang*, kenalan, من انت, من هو, عنك, ادريان, نبذه",
    )
  ) {
    return { text: site.t.person.bio, link: { label: t.seeAbout, href: "#about" } }
  }

  if (
    hasAny(
      query,
      "github, code, repo, repos, repository, repositories, kode, مستودع, كود",
    )
  ) {
    return {
      text: t.github,
      link: { label: t.seeGithub, href: "#github" },
    }
  }

  const words = query.trim().split(" ").filter((word) => word.length > 1 && !COMMON_WORDS.has(word))
  const word = words.find((item) => tools.some((candidate) => candidate.key.includes(` ${item} `)))
  if (word) {
    const name = word.length <= 3 ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)
    return aboutTool({ name, key: ` ${word} ` }, site)
  }

  return {
    text: t.unknown,
    link: { label: t.goToForm, href: "#contact" },
  }
}
