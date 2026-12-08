import { skillGroups } from '@/data/skills'
import { Section } from '@/components/ui/Section'
import './Skills.css'

export function Skills() {
  return (
    <Section
      id="skills"
      title="기술"
      intro="잼박스 개발에 실제로 사용한 기술만 기재했습니다. 오른쪽 열에는 각 기술의 적용 사례를 정리했습니다."
      tone="surface"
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
