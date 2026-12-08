import type { ReactNode } from 'react'
import './Section.css'

// 섹션 공통 틀: 제목(h2) + 짧은 안내 + 내용. id는 상단 메뉴의 이동 목표가 된다.
export function Section({
  id,
  title,
  intro,
  tone = 'paper',
  children,
}: {
  id: string
  title: string
  intro?: string
  tone?: 'paper' | 'surface'
  children: ReactNode
}) {
  return (
    <section id={id} className={`section section-${tone}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="section-head">
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
