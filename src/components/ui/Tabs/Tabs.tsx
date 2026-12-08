import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import './Tabs.css'

export type TabItem = { id: string; label: ReactNode }

// WAI-ARIA 탭 패턴: 좌우 화살표·Home·End로 탭을 옮기고, 고른 탭만 Tab 키 순서에 둔다.
export function Tabs({
  baseId,
  items,
  active,
  onChange,
  label,
  variant = 'chips',
}: {
  baseId: string
  items: TabItem[]
  active: string
  onChange: (id: string) => void
  label: string
  variant?: 'chips' | 'list'
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const move = (e: KeyboardEvent, index: number) => {
    const last = items.length - 1
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (index === last ? 0 : index + 1)
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (index === 0 ? last : index - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    onChange(items[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} className={`tabs tabs-${variant}`}>
      {items.map((item, i) => {
        const selected = item.id === active
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={tabId(baseId, item.id)}
            aria-selected={selected}
            aria-controls={panelId(baseId, item.id)}
            tabIndex={selected ? 0 : -1}
            className="tab"
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => move(e, i)}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

// 탭과 패널을 aria로 잇기 위한 id. Tabs와 TabPanel이 같은 baseId를 쓰도록 부모에서 넘긴다.
export function TabPanel({
  baseId,
  id,
  children,
  className,
}: {
  baseId: string
  id: string
  children: ReactNode
  className?: string
}) {
  return (
    <div role="tabpanel" id={panelId(baseId, id)} aria-labelledby={tabId(baseId, id)} className={className} tabIndex={0}>
      {children}
    </div>
  )
}

const tabId = (base: string, id: string) => `${base}-tab-${id}`
const panelId = (base: string, id: string) => `${base}-panel-${id}`
