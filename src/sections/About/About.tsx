import salvador from '../../assets/images/salvador.webp'
import { Reveal } from '../../components/Reveal/Reveal'
import styles from './About.module.css'

export function About() {
  return (
    <section className={styles.about} id="sobre">
      <div className={styles.grid}>
        <Reveal as="h2" className={styles.title}>
          Comecei com algoritmos em Python. Hoje construo sistemas do banco de dados à interface.
        </Reveal>
        <Reveal as="figure" className={styles.photo}>
          <img
            src={salvador}
            width={1080}
            height={1080}
            alt="Alisson sorrindo em um terraço, com o pôr do sol sobre o mar de Salvador ao fundo"
            loading="lazy"
            decoding="async"
          />
          <figcaption>Salvador, Bahia. Disponível para trabalho 100% remoto.</figcaption>
        </Reveal>
        <Reveal className={styles.text}>
          <p>
            Em 2021 estudei lógica de programação. No ano seguinte entrei na TITAN, empresa júnior de Engenharia da
            Computação da UFBA, e usei HTML e CSS em projetos de clientes reais.
          </p>
          <p>
            Em 2024 fui selecionado para o Oracle Next Education. Aprendi Java e Spring e criei o LostPets, um sistema
            para anunciar pets perdidos e encontrados.
          </p>
          <p>
            Em 2025 a Pravix me contratou. Trabalhei com C#, ASP.NET, Python e arquitetura de microsserviços. Agora
            aprofundo os fundamentos e uso IA para desenvolver melhor.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
