import { hero } from '@/data/hero'
import { displayUrl, links, profile } from '@/data/profile'
import { Icon } from '@/components/ui/Icon'
import './Hero.css'

// 맨 위는 '나'를 먼저 보여 준다: 이름·직무·한 줄 소개 + 학력·연락처 정보, 그 아래에 대표 프로젝트 화면.
export function Hero() {
  const siteHost = new URL(links.site).host
  const info = [
    {
      term: '학교',
      value: (
        <>
          {profile.school} {profile.major} <span className="nowrap">{profile.grade}</span>
        </>
      ),
    },
    { term: '희망 직무', value: profile.role },
    {
      term: '이메일',
      value: <a href={`mailto:${profile.email}`}>{profile.email}</a>,
    },
    {
      term: 'GitHub',
      value: (
        <a href={profile.github} target="_blank" rel="noreferrer">
          {displayUrl(profile.github)}
        </a>
      ),
    },
    { term: '대표 프로젝트', value: profile.mainProject },
  ]

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="hero-intro">
          <div>
            <h1 id="hero-title" className="hero-name">
              {profile.name}
              <span className="hero-name-en" lang="en">
                {profile.nameEn}
              </span>
            </h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-tagline">{hero.tagline}</p>
            <p className="hero-lead">{hero.lead}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Icon name="mail" size={18} />
                이메일 보내기
              </a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
                <Icon name="github" size={18} />
                GitHub
              </a>
              <a className="btn btn-ghost" href={links.site} target="_blank" rel="noreferrer">
                잼박스 사이트
                <Icon name="external" size={16} />
              </a>
            </div>
          </div>

          <dl className="hero-info" aria-label="인적 정보">
            {info.map((row) => (
              <div key={row.term}>
                <dt>{row.term}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 대표 프로젝트: 실제 운영 중인 잼박스 화면. 웹 창 위에 같은 서비스의 앱 화면을 겹쳐 둔다. */}
        <figure className="hero-stage">
          <figcaption>대표 프로젝트 잼박스: 운영 중인 웹과 안드로이드 앱 화면</figcaption>
          <div className="browser">
            <div className="browser-bar" aria-hidden="true">
              <span className="browser-url">{siteHost}</span>
            </div>
            <img
              className="browser-shot"
              src={hero.shots.web.src}
              alt={hero.shots.web.alt}
              width={hero.shots.web.width}
              height={hero.shots.web.height}
              fetchPriority="high"
            />
          </div>
          <div className="phone">
            <img
              src={hero.shots.mobile.src}
              alt={hero.shots.mobile.alt}
              width={hero.shots.mobile.width}
              height={hero.shots.mobile.height}
            />
          </div>
        </figure>
      </div>
    </section>
  )
}
