import { displayUrl, links, profile } from '@/data/profile'
import { Icon } from '@/components/ui/Icon'
import './Contact.css'

export function Contact() {
  const rows = [
    { term: '이메일', href: `mailto:${profile.email}`, text: profile.email, external: false },
    { term: 'GitHub', href: profile.github, text: displayUrl(profile.github), external: true },
    { term: '잼박스 저장소', href: links.repo, text: displayUrl(links.repo), external: true },
    { term: '잼박스 사이트', href: links.site, text: displayUrl(links.site), external: true },
  ]

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div>
          <h2 id="contact-title">연락처</h2>
          <p className="contact-lead">
            {profile.school} {profile.major} <span className="nowrap">{profile.grade}</span> {profile.name}입니다. 화면부터 서버, 배포까지 담당할 수 있는
            풀스택 개발자 직무에 지원하고 있습니다.
          </p>
        </div>

        <dl className="contact-list">
          {rows.map((row) => (
            <div key={row.term}>
              <dt>{row.term}</dt>
              <dd>
                <a href={row.href} {...(row.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  {row.text}
                  {row.external && <Icon name="external" size={14} />}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
