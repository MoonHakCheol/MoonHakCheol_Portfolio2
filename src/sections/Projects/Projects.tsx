import { projects } from '@/data/projects'
import { Section } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import './Projects.css'

// 세 프로젝트를 최신순으로 한눈에 보여 주는 목록. 이름을 누르면 해당 프로젝트 섹션으로 이동한다.
export function Projects() {
  return (
    <Section
      id="projects"
      title="프로젝트"
      intro="학기마다 팀 프로젝트를 하나씩 진행하며 화면에서 서버, 배포까지 담당 범위를 넓혀 왔습니다. 최신 프로젝트부터 소개합니다."
      tone="surface"
    >
      <ol className="plist">
        {projects.map((p) => (
          <li key={p.id} className="plist-item">
            <p className="plist-period">{p.period}</p>
            <div className="plist-main">
              <h3>
                <a href={`#${p.id}`}>
                  {p.name}
                  <Icon name="down" size={18} />
                </a>
              </h3>
              <p>{p.intro}</p>
            </div>
            <dl className="plist-meta">
              <div>
                <dt>역할</dt>
                <dd>{p.role}</dd>
              </div>
              <div>
                <dt>기술</dt>
                <dd>
                  <ul className="plist-stack">
                    {p.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </Section>
  )
}
