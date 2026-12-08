import { useEffect, useState } from 'react'

// 지금 화면 위쪽(헤더 바로 아래 띠)에 걸친 섹션의 id를 돌려준다. 상단 메뉴의 현재 위치 표시에 쓴다.
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      // 화면 위에서 30%~35% 사이의 얇은 띠에 들어온 섹션을 '지금 섹션'으로 본다.
      { rootMargin: '-30% 0px -65% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [ids])

  return active
}
