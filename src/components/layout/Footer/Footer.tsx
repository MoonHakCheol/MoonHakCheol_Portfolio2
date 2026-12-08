import { profile } from '@/data/profile'
import './Footer.css'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-inner">
        <p>© 2026 {profile.name}</p>
        <p>React와 TypeScript로 제작했습니다. 잼박스 화면과 설계 그림은 팀 뇌파민의 프로젝트 자료입니다.</p>
      </div>
    </footer>
  )
}
