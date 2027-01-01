import { PERSONAL_INFO } from "@/lib/data"

/** Every text the site itself adds. The work content is in data.ts, and the
    other languages replace it with the maps at the end of this object.
    {words} in braces are filled in by fill(). */
export const en = {
  meta: {
    title: "D's Web Portfolio",
    socialTitle: "Adrian Maulana Yusup | Cloud Engineer | Cloud Architect",
    description:
      "Cloud Engineer / Architect passionate about secure, scalable cloud solutions. 9x Google Cloud certified. Try to be an adaptable person",
  },
  nav: {
    projects: "Projects",
    experience: "Experience",
    certifications: "Certifications",
    about: "About",
    skills: "Skills",
    github: "GitHub",
    contact: "Contact",
  },
  languages: "Language",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  toggleTheme: "Toggle theme",
  close: "Close",
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  since: "Since {start}",
  period: "{start} to {end}",
  comma: ", ",

  hero: {
    intro:
      "I design secure, scalable systems on Google Cloud, backed by nine Google Cloud certifications.",
    projects: "View projects",
    resume: "Download resume",
    route: "Career so far, oldest first",
  },
  loading: { label: "System initializing...", wait: "Please wait", skip: "Skip" },
  duel: { watch: "Watch the fight", back: "Show the page" },
  projects: {
    details: "View details",
    detailsOf: "View details of {title}",
    region: "Project details",
    architecture: "Architecture",
    steps: "Architecture, in order",
    done: "What was done",
    builtWith: "Built with",
  },
  githubProfile: "See my GitHub profile",
  experience: { list: "Jobs, newest first" },
  certifications: {
    intro: "All issued by Google Cloud. Each one links to its public record on Credly.",
    valid: "Valid to {month}",
    expired: "Expired {month}",
  },
  about: {
    photo: "Adrian seen from behind, looking across a lake towards apartment towers",
  },
  github: {
    yearOne: "{count} contribution in the last year",
    yearOther: "{count} contributions in the last year",
    dayOne: "{count} contribution on {date}",
    dayOther: "{count} contributions on {date}",
    perMonth: "Contributions per month. {summary}.",
    fewer: "Fewer",
    more: "More",
  },
  contact: {
    intro: "Tell me about the project or role you have in mind.",
    name: "Name",
    email: "Email",
    message: "Message",
    trap: "Leave this empty",
    send: "Send message",
    sending: "Sending…",
    sent: "Message sent. I'll reply to the email address you gave.",
    invalid:
      "Not sent. Check that your name and message are filled in and that your email address is complete.",
    failed: "Not sent. Your message is still in the form. Try again, or write to {email}.",
  },
  footer: { built: "Built with Next.js.", top: "Back to top" },

  ask: {
    title: "Ask about my work",
    note: "Answers are looked up on this site, not written by AI.",
    log: "Questions and answers",
    label: "Your question",
    submit: "Ask",
    suggestions: [
      "What do you do now?",
      "Which projects have you built?",
      "Which certifications are valid?",
      "Where have you used Terraform?",
    ],
    seeProjects: "See projects",
    seeExperience: "See experience",
    seeCertifications: "See certifications",
    seeSkills: "See skills",
    seeAbout: "See about",
    seeGithub: "See GitHub",
    goToForm: "Go to the contact form",
    builtWith: "Built with {tools}",
    toolOnlyListed:
      "{tool} is in my skills list. No project or job on this site lists it separately.",
    toolUsed: "Where I used {tool}:",
    projectItem: "{title} (project)",
    certsValid: "{valid} certifications are valid today.",
    certsMixed: "{valid} certifications are valid today and {expired} have expired.",
    certValid: "{name}, valid until {month}",
    certExpired: "{name}, expired {month}",
    contact: "{availability}. Write to {email} or use the contact form.",
    now: "My current role is {role} at {company}, since {month}. {description}",
    jobs: "My jobs, newest first:",
    projects: "Projects on this site:",
    skills: "What I work with:",
    location: "I'm based in {location}.",
    github: "My public repositories are listed in the GitHub section.",
    unknown:
      "I don't have an answer for that here. Try a topic such as projects, experience, or a tool like Terraform, or send me the question.",
  },

  person: {
    name: PERSONAL_INFO.name,
    firstName: PERSONAL_INFO.firstName,
    bio: PERSONAL_INFO.bio,
    location: PERSONAL_INFO.location,
    availability: PERSONAL_INFO.availability,
  },
  skillGroups: {} as Record<string, string>,
  skillNames: {} as Record<string, string>,
  jobs: {} as Record<
    string,
    { role?: string; type: string; location: string; description: string; achievements: string[] }
  >,
  work: {} as Record<
    string,
    {
      title: string
      description: string
      longDescription: string
      architecture?: string
      highlights: string[]
    }
  >,
  repos: {} as Record<string, string>,
}

export type Text = typeof en
