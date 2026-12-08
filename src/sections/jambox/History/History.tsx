import { collaboration, nextSteps, releases } from '@/data/projects/jambox/history'
import { links } from '@/data/profile'
import { Section } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import './History.css'

export function History() {
  return (
    <Section
      id="history"
      title="잼박스 개발 이력"
      tone="surface"
      intro="2026년 9월 설계 문서 작성을 시작으로 마일스톤마다 새 버전을 배포했습니다. 모든 릴리스는 GitHub에 태그와 함께 기록되어 있습니다."
    >
      <div className="history">
        <div>
          <ol className="timeline">
            {releases.map((r) => (
              <li key={r.version}>
                <time className="timeline-date" dateTime={`2026-${r.date.replace('.', '-')}`}>
                  {r.date}
                </time>
                <span className="timeline-dot" aria-hidden="true" />
                <div>
                  <span className="timeline-version">{r.version}</span>
                  <p>{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <a className="history-link" href={links.releases} target="_blank" rel="noreferrer">
            GitHub 릴리스 전체 보기
            <Icon name="external" size={15} />
          </a>
        </div>

        <div className="history-side">
          <h3>협업 방식</h3>
          <dl className="collab">
            {collaboration.map((c) => (
              <div key={c.label}>
                <dt>{c.label}</dt>
                <dd>{c.text}</dd>
              </div>
            ))}
          </dl>

          <h3>완료 및 향후 과제</h3>
          <ul className="next-steps">
            {nextSteps.map((s) => (
              <li key={s.text} className={s.done ? 'is-done' : undefined}>
                <span className="next-mark" aria-hidden="true">
                  {s.done && <Icon name="check" size={14} />}
                </span>
                <span>
                  <span className="visually-hidden">{s.done ? '완료: ' : '예정: '}</span>
                  {s.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
