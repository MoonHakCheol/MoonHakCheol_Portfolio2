import { useId, useState } from 'react'
import { screens } from '@/data/screens'
import { Section } from '@/components/ui/Section'
import { TabPanel, Tabs } from '@/components/ui/Tabs'
import { Zoom } from '@/components/ui/Zoom'
import './Screens.css'

export function Screens() {
  const baseId = useId()
  const [activeId, setActiveId] = useState(screens[0].id)
  const screen = screens.find((s) => s.id === activeId) ?? screens[0]
  const isMobile = screen.shots.length > 1

  return (
    <Section
      id="screens"
      title="주요 화면"
      intro="잼박스의 기타 주요 화면입니다. 이미지를 선택하면 원본 크기로 확인할 수 있습니다."
      tone="surface"
    >
      <Tabs
        baseId={baseId}
        label="화면 선택"
        items={screens.map((s) => ({ id: s.id, label: s.title }))}
        active={activeId}
        onChange={setActiveId}
      />

      <TabPanel baseId={baseId} id={screen.id} className="screens-panel">
        <div className={`screens-shots${isMobile ? ' is-phones' : ''}`}>
          {screen.shots.map((shot) => (
            <Zoom
              key={shot.src}
              shot={shot}
              className={isMobile ? 'screens-phone' : 'screens-web'}
              sizes={isMobile ? '(max-width: 860px) 33vw, 220px' : '(max-width: 860px) 100vw, 700px'}
            />
          ))}
        </div>
        <div className="screens-text">
          <h3>{screen.title}</h3>
          <p className="screens-summary">{screen.summary}</p>
          <ul>
            {screen.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </TabPanel>
    </Section>
  )
}
