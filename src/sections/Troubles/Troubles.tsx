import { troubles } from '@/data/troubles'
import { Section } from '@/components/ui/Section'
import { Icon } from '@/components/ui/Icon'
import './Troubles.css'

const parts = [
  { key: 'problem', label: '문제' },
  { key: 'cause', label: '원인' },
  { key: 'solution', label: '해결' },
] as const

// 브라우저 기본 <details>로 펼치고 접는다. 첫 항목만 펼친 채로 시작한다.
export function Troubles() {
  return (
    <Section
      id="troubles"
      title="문제 해결 사례"
      intro="개발과 운영 과정에서 실제로 겪은 장애와 버그입니다. 증상, 원인, 해결 순서로 기록하고, 재발을 막기 위해 해결 방법을 문서와 스크립트에 반영했습니다."
      tone="surface"
    >
      <div className="troubles">
        {troubles.map((t, i) => (
          <details key={t.title} className="trouble" open={i === 0}>
            <summary>
              <span className="trouble-title">{t.title}</span>
              <span className="trouble-toggle" aria-hidden="true">
                <Icon name="plus" size={18} />
              </span>
            </summary>
            <dl className="trouble-body">
              {parts.map((p) => (
                <div key={p.key}>
                  <dt>{p.label}</dt>
                  <dd>{t[p.key]}</dd>
                </div>
              ))}
            </dl>
          </details>
        ))}
      </div>
    </Section>
  )
}
