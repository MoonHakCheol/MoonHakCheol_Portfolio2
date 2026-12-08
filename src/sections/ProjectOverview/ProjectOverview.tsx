import { links } from '@/data/profile'
import type { ProjectOverview as Overview } from '@/data/types'
import { Section } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import './ProjectOverview.css'

// 세 프로젝트가 함께 쓰는 개요 틀: 제목·한 줄 소개 → 기간·팀·담당 업무 → 소개 글.
// 오른쪽 열에는 작업량 수치(잼박스) 또는 본인이 담당한 작업 목록을 둔다.
export function ProjectOverview({ project, tone = 'paper' }: { project: Overview; tone?: 'paper' | 'surface' }) {
  const { team, numbers, work, repo } = project
  const hasSide = Boolean(numbers?.length || work?.length)

  return (
    <Section id={project.id} title={project.name} intro={project.intro} tone={tone}>
      <dl className="project-facts">
        {project.facts.map((f) => (
          <div key={f.term}>
            <dt>{f.term}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className={hasSide ? 'project-grid' : undefined}>
        <div className="project-story">
          {project.summary.map((p) => (
            <p key={p.slice(0, 16)}>{p}</p>
          ))}

          {repo && (
            <p className="project-repo">
              <a href={repo} target="_blank" rel="noreferrer">
                <Icon name="github" size={16} />
                GitHub 저장소
                <Icon name="external" size={14} />
              </a>
            </p>
          )}

          {team && (
            <>
              <h3 className="project-sub">팀 구성과 역할</h3>
              <ul className="team">
                {team.map((m) => (
                  <li key={m.name} className={m.me ? 'is-me' : undefined}>
                    <span className="team-name">
                      {m.name}
                      {m.me && <span className="team-me">본인</span>}
                    </span>
                    <span className="team-part">{m.part}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {work && work.length > 0 && (
          <div className="project-work">
            <h3 className="project-sub">담당한 작업</h3>
            <ul className="worklist">
              {work.map((w) => (
                <li key={w.title}>
                  <strong>{w.title}</strong>
                  <span>{w.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {numbers && numbers.length > 0 && (
          <div className="project-numbers">
            <h3 className="project-sub">수치로 본 작업량</h3>
            <dl className="ledger">
              {numbers.map((n) => (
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
        )}
      </div>
    </Section>
  )
}
