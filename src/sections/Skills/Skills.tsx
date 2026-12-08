import { skillGroups } from '@/data/skills'
import { Section } from '@/components/ui/Section'
import './Skills.css'

export function Skills() {
  return (
    <Section
      id="skills"
      title="기술"
      intro="세 프로젝트에서 실제로 사용한 기술만 기재했습니다. 오른쪽 열에는 각 기술을 적용한 프로젝트와 내용을 정리했습니다."
    >
      <div className="skills" role="table" aria-label="분야별 기술">
        <div className="skills-row skills-head" role="row">
          <span role="columnheader">분야</span>
          <span role="columnheader">기술</span>
          <span role="columnheader">적용 사례</span>
        </div>
        {skillGroups.map((g) => (
          <div key={g.area} className="skills-row" role="row">
            <span role="rowheader" className="skills-area">
              {g.area}
            </span>
            <span role="cell">
              <ul className="skills-items">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </span>
            <span role="cell" className="skills-usage">
              {g.usage}
            </span>
          </div>
        ))}
      </div>
    </Section>
  )
}
