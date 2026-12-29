import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { SkipLink } from './components/SkipLink/SkipLink'
import { Hero } from './sections/Hero/Hero'

export function App() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="conteudo">
        {/*
          O grupo solta a abertura quando a seção "sobre" termina de cobri-la. O id fica nele
          porque a abertura é sticky, e um link para ela pararia no meio da página.
        */}
        <div id="inicio">
          <Hero />
        </div>
      </main>
      <Footer />
    </>
  )
}
