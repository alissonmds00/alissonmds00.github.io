const imageUrls = import.meta.glob<string>('../assets/projects/*.{webp,avif,jpg,png}', {
  eager: true,
  query: '?url',
  import: 'default',
})

/** Encontra a captura pelo nome do arquivo. Um nome errado interrompe o build. */
export function getProjectImageUrl(file: string) {
  const url = imageUrls[`../assets/projects/${file}`]
  if (!url) throw new Error(`Imagem não encontrada: src/assets/projects/${file}`)
  return url
}
