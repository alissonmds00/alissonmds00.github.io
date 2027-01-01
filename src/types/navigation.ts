export interface NavigationLink {
  label: string
  /** Id da seção de destino. */
  sectionId: string
}

/** Item que abre uma lista de seções. */
export interface NavigationGroup {
  label: string
  links: NavigationLink[]
}

export type NavigationItem = NavigationLink | NavigationGroup
