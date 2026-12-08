import { links } from '@/data/profile'
import { project } from '@/data/project'
import { Section } from '@/components/ui/Section'
import './Project.css'

export function Project() {
  return (
    <Section id="project" title={project.title} tone="surface">
      <dl className="project-facts">
        {project.facts.map((f) => (
          <div key={f.term}>
            <dt>{f.term}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="project-grid">
        <div className="project-story">
          {project.summary.map((p) => (
            <p key={p.slice(0, 16)}>{p}</p>
          ))}

          <h3 className="project-sub">팀 구성과 역할</h3>
          <ul className="team">
            {project.team.map((m) => (
              <li key={m.name} className={m.me ? 'is-me' : undefined}>
                <span className="team-name">
                  {m.name}
                  {m.me && <span className="team-me">본인</span>}
                </span>
                <span className="team-part">{m.part}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="project-numbers">
          <h3 className="project-sub">수치로 본 작업량</h3>
          <dl className="ledger">
            {project.numbers.map((n) => (
              <div key={n.label}>
                <dt>
                  {n.label}
                  <span>{n.note}</span>
                </dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
          <p className="ledger-source">
            출처: <a href={links.repo} target="_blank" rel="noreferrer">GitHub 저장소</a>의 커밋·PR·
            <a href={links.releases} target="_blank" rel="noreferrer">릴리스</a> 기록과 코드(2026년 12월 기준)
          </p>
        </div>
      </div>
    </Section>
  )
}
