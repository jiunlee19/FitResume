export interface Education {
  school: string
  major: string
  degree: string
  graduationYear: string
}

export interface Career {
  company: string
  position: string
  period: string
  description: string
}

export interface Project {
  name: string
  role: string
  period: string
  description: string
  techStack: string
}

export interface UserSpec {
  id?: string
  userId: string
  name: string
  email: string
  phone: string
  education: Education[]
  careers: Career[]
  projects: Project[]
  skills: string[]
  certifications: string[]
  updatedAt?: string
}
