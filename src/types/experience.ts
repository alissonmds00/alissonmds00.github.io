/** Um número em destaque, o que vem antes dele e a frase que o explica. */
export interface Highlight {
  prefix: string
  value: string
  description: string
}

export interface Experience {
  company: string
  role: string
  period: string
  note?: string
  highlight?: Highlight
  achievements: string[]
}
