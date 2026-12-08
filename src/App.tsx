import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/sections/Hero'
import { Project } from '@/sections/Project'
import { Trace } from '@/sections/Trace'
import { Screens } from '@/sections/Screens'
import { Design } from '@/sections/Design'
import { Troubles } from '@/sections/Troubles'
import { History } from '@/sections/History'
import { Skills } from '@/sections/Skills'
import { Contact } from '@/sections/Contact'

// 섹션 순서: 누구인지 → 무엇을 만들었는지 → 어떻게 만들었는지(기능 흐름·설계) → 어떻게 일했는지 → 연락처.
export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Project />
        <Trace />
        <Screens />
        <Design />
        <Troubles />
        <History />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
