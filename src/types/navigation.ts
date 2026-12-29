export interface NavigationItem {
  label: string
  /** Ids das seções que marcam o item no menu. O link leva à primeira. */
  sectionIds: [string, ...string[]]
}
