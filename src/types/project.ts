export interface ProjectLink {
  label: string
  url: string
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/** "MÉTODO /caminho", como em "GET /anuncios". */
export type ApiRoute = `${HttpMethod} /${string}`

export interface ProjectImage {
  /** Nome do arquivo em src/assets/projects. */
  file: string
  width: number
  height: number
  alt: string
}

interface BaseProject {
  name: string
  year: string
  /** "Em desenvolvimento", "Projeto em equipe, UFBA"… */
  context?: string
  description: string
  technologies: string[]
  links: ProjectLink[]
}

/** Projetos fullstack e backend. */
export interface BackendProject extends BaseProject {
  area: 'backend'
  routes?: ApiRoute[]
}

export interface FrontendProject extends BaseProject {
  area: 'frontend'
  image?: ProjectImage
}

export type Project = BackendProject | FrontendProject
