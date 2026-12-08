import { useId, useState } from 'react'
import { decisions, diagrams, snippets } from '@/data/projects/jambox/design'
import { Section } from '@/components/ui/Section'
import { TabPanel, Tabs } from '@/components/ui/Tabs'
import { Zoom } from '@/components/ui/Zoom'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { breakPath } from '@/utils/text'
import './Design.css'

export function Design() {
  const baseId = useId()
  const [activeId, setActiveId] = useState(diagrams[0].id)
  const diagram = diagrams.find((d) => d.id === activeId) ?? diagrams[0]

  return (
    <Section
      id="design"
      title="잼박스 설계"
      tone="surface"
      intro="설계 그림과 문서로 구조를 먼저 확정한 뒤 구현했습니다. 아래 그림은 직접 작성한 설계 문서에서 발췌했습니다."
    >
      <Tabs
        baseId={baseId}
        label="설계 그림 선택"
        items={diagrams.map((d) => ({ id: d.id, label: d.title }))}
        active={activeId}
        onChange={setActiveId}
      />
      <TabPanel baseId={baseId} id={diagram.id} className="diagram-panel">
        <Zoom key={diagram.id} shot={diagram.shot} sizes="(max-width: 860px) 100vw, 760px" />
        <p>{diagram.text}</p>
      </TabPanel>

      <h3 className="design-sub">설계 결정과 근거</h3>
      <ul className="decisions">
        {decisions.map((d) => (
          <li key={d.title}>
            <h4>{d.title}</h4>
            <p>{d.text}</p>
          </li>
        ))}
      </ul>

      <h3 className="design-sub">코드 예시</h3>
      <div className="snippets">
        {snippets.map((s) => (
          <article key={s.title} className="snippet">
            <div className="snippet-text">
              <h4>{s.title}</h4>
              <p>{s.note}</p>
              <code className="snippet-file">{breakPath(s.file)}</code>
            </div>
            <CodeBlock code={s.code} label={`${s.title} 코드`} />
          </article>
        ))}
      </div>
    </Section>
  )
}
