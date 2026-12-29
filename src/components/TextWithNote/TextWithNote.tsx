interface TextWithNoteProps {
  text: string
  note?: string
  className?: string
}

/** Linha como "2026. Em desenvolvimento", em que a segunda parte é opcional. */
export function TextWithNote({ text, note, className }: TextWithNoteProps) {
  return <p className={className}>{note ? `${text}. ${note}` : text}</p>
}
