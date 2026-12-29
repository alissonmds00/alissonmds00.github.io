import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { SkipLink } from './components/SkipLink/SkipLink'

export function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="conteudo" />
      <Footer />
    </>
  )
}
