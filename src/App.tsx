import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { jambox, watchman, carscope } from '@/data/projects'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { ProjectOverview } from '@/sections/ProjectOverview'
import { Trace } from '@/sections/jambox/Trace'
import { Screens } from '@/sections/jambox/Screens'
import { Design } from '@/sections/jambox/Design'
import { Troubles } from '@/sections/jambox/Troubles'
import { History } from '@/sections/jambox/History'
import { Skills } from '@/sections/Skills'
import { Contact } from '@/sections/Contact'

// 섹션 순서: 누구인지 → 프로젝트 목록 → 프로젝트별 상세(최신순) → 기술 → 연락처.
// 잼박스는 개요 아래에 기능 흐름·화면·설계·문제 해결·개발 이력이 이어진다.
export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        본문으로 건너뛰기
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />

        <ProjectOverview project={jambox} />
        <Trace />
        <Screens />
        <Design />
        <Troubles />
        <History />

        <ProjectOverview project={watchman} />
        <ProjectOverview project={carscope} tone="surface" />

        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
