export type Lang = 'en' | 'es'

export interface NavContent {
  approach: string
  evidence: string
  projects: string
  education: string
  contact: string
  cta: string
}

export interface HeroContent {
  eyebrow: string
  headline: string
  subhead: string
  cta: string
  secondaryCta: string
}

export interface ValueItem {
  title: string
  body: string
}

export interface ValuePropContent {
  eyebrow: string
  title: string
  lead: string
  items: ValueItem[]
}

/** A case framed as: result first → context → analysis → decisions → execution. */
export interface CaseStudy {
  id: string
  result: string
  context: string
  analysis: string
  decisions: string
  execution: string
  domains: string[]
}

export interface EvidenceContent {
  eyebrow: string
  title: string
  lead: string
  cases: CaseStudy[]
}

export interface Project {
  id: string
  outcome: string
  title: string
  description: string
  domains: string[]
}

export interface ProjectsContent {
  eyebrow: string
  title: string
  lead: string
  items: Project[]
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  period: string
  detail?: string
}

export interface EducationContent {
  eyebrow: string
  title: string
  lead: string
  items: EducationItem[]
  languagesLabel: string
  languages: string[]
  certificationsLabel: string
  certifications: string[]
}

export interface ContactContent {
  eyebrow: string
  title: string
  lead: string
  nameLabel: string
  namePlaceholder: string
  emailLabel: string
  emailPlaceholder: string
  messageLabel: string
  messagePlaceholder: string
  submit: string
  directLine: string
}

export interface FooterContent {
  tagline: string
  rights: string
}

export interface SiteContent {
  nav: NavContent
  hero: HeroContent
  valueProp: ValuePropContent
  evidence: EvidenceContent
  projects: ProjectsContent
  education: EducationContent
  contact: ContactContent
  footer: FooterContent
  /** Labels around the discipline network visual. */
  disciplines: string[]
}

export interface ProfileInfo {
  name: string
  shortName: string
  email: string
  linkedin: string
  linkedinUrl: string
  location: string
}
