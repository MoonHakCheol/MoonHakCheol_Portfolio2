import { useId, useState, type CSSProperties } from 'react'
import { traceFeatures, traceIntro } from '@/data/projects/jambox/trace'
import { Section } from '@/components/ui/Section'
import { TabPanel, Tabs } from '@/components/ui/Tabs'
import { Zoom } from '@/components/ui/Zoom'
import { useInView } from '@/hooks/useInView'
import { breakPath } from '@/utils/text'
import './Trace.css'

// 이 포트폴리오의 중심: 기능 하나가 화면 → 공용 규칙 → API → 데이터로 내려가는 길을
// 잼박스 지도의 번호 마커처럼 그린다. 섹션이 처음 보일 때와 기능을 바꿀 때 길이 다시 그려진다.
export function Trace() {
  const baseId = useId()
  const [activeId, setActiveId] = useState(traceFeatures[0].id)
  const [routeArea, seen] = useInView<HTMLDivElement>()
  const feature = traceFeatures.find((f) => f.id === activeId) ?? traceFeatures[0]

  return (
    <Section id="trace" title="잼박스 기능별 처리 경로" intro={traceIntro} tone="surface">
      <div className="trace">
        <div className="trace-side">
          <Tabs
            baseId={baseId}
            label="기능 선택"
            variant="list"
            items={traceFeatures.map((f) => ({
              id: f.id,
              label: (
                <>
                  <span className="trace-tab-title">{f.title}</span>
                  <span className="trace-tab-summary">{f.summary}</span>
                </>
              ),
            }))}
            active={activeId}
            onChange={setActiveId}
          />
          <Zoom key={feature.id} shot={feature.shot} className="trace-shot" sizes="(max-width: 860px) 100vw, 380px" />
        </div>

        <div ref={routeArea}>
          <TabPanel baseId={baseId} id={feature.id} className="trace-panel">
            {/* key로 기능이 바뀔 때마다 목록을 새로 그려 선 긋기 움직임을 다시 재생한다. */}
            <ol key={feature.id} className={`route${seen ? ' is-drawn' : ''}`} aria-label={`${feature.title} 처리 순서`}>
              {feature.stops.map((stop, i) => (
                <li key={stop.layer} className="stop" style={{ '--i': i } as CSSProperties}>
                  <span className="pin" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div className="stop-body">
                    <h3>
                      {stop.layer}
                      <span className="stop-tech">{stop.tech}</span>
                    </h3>
                    <p>{stop.text}</p>
                    <code className="stop-file">{breakPath(stop.file)}</code>
                  </div>
                </li>
              ))}
            </ol>
          </TabPanel>
        </div>
      </div>
    </Section>
  )
}
