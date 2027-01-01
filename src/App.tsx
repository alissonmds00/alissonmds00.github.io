import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { SkipLink } from './components/SkipLink/SkipLink'
import { About } from './sections/About/About'
import { AiStudyProjects } from './sections/AiStudyProjects/AiStudyProjects'
import { BackendProjects } from './sections/BackendProjects/BackendProjects'
import { Contact } from './sections/Contact/Contact'
import { Education } from './sections/Education/Education'
import { Experience } from './sections/Experience/Experience'
import { FrontendProjects } from './sections/FrontendProjects/FrontendProjects'
import { Hero } from './sections/Hero/Hero'
import { Skills } from './sections/Skills/Skills'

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
          <About />
        </div>
        <BackendProjects />
        <FrontendProjects />
        <AiStudyProjects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
