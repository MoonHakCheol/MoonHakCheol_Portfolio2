import { useEffect, useState } from 'react'
import { navItems, profile } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { Icon } from '@/components/ui/Icon'
import './Header.css'

// 맨 위 소개(#top)도 지켜봐서, 맨 위로 돌아오면 메뉴의 현재 위치 표시를 지운다.
const ids = ['top', ...navItems.flatMap((n) => [n.id, ...(n.sections ?? [])])]

// 지금 보이는 섹션이 속한 메뉴 항목 id(하위 섹션이면 묶인 항목).
const navIdOf = (id: string | null) => navItems.find((n) => n.id === id || n.sections?.includes(id ?? ''))?.id

export function Header() {
  const active = navIdOf(useActiveSection(ids))
  const [open, setOpen] = useState(false)

  // 모바일 메뉴가 열린 채 Esc를 누르면 닫는다.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true" />
          <span>{profile.name}</span>
          <span className="brand-role">{profile.role}</span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
          <span className="visually-hidden">{open ? '메뉴 닫기' : '메뉴 열기'}</span>
        </button>

        <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="섹션 메뉴">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
