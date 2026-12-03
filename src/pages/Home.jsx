import { useTitle } from '../router'
import Hero from '../components/Hero'
import HomeProjects from '../components/HomeProjects'
import About from '../components/About'
import Contact from '../components/Contact'

export default function Home() {
  useTitle('Makafui Ametepeh | Graphic Designer, UI/UX Designer and Front-End Developer')
  return (
    <>
      <Hero />
      <HomeProjects />
      <About />
      <Contact />
    </>
  )
}
