/** Junta as classes que valem e ignora as condicionais que não valem. */
export function classNames(...names: (string | false | undefined)[]) {
  return names.filter(Boolean).join(' ')
}
