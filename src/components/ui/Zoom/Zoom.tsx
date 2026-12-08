import { useRef } from 'react'
import type { Shot } from '@/data/types'
import { Icon } from '@/components/ui/Icon'
import './Zoom.css'

// 누르면 원본 크기로 크게 보는 이미지. 브라우저 기본 <dialog>를 써서 Esc·포커스 가두기·바깥 비활성화를 그대로 얻는다.
export function Zoom({
  shot,
  className,
  sizes,
  eager = false,
}: {
  shot: Shot
  className?: string
  sizes?: string
  eager?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button type="button" className={`zoom ${className ?? ''}`} onClick={() => dialog.current?.showModal()}>
        <img
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
        <span className="zoom-hint">
          <Icon name="zoom" size={16} />
          <span className="visually-hidden">크게 보기</span>
        </span>
      </button>
      <dialog
        ref={dialog}
        className="zoom-dialog"
        aria-label={shot.alt}
        onClick={(e) => {
          // 이미지 바깥(배경)을 누르면 닫는다.
          if (e.target === e.currentTarget) e.currentTarget.close()
        }}
      >
        <form method="dialog" className="zoom-close-form">
          <button type="submit" className="zoom-close">
            <Icon name="close" size={20} />
            <span className="visually-hidden">닫기</span>
          </button>
        </form>
        <img src={shot.src} alt="" width={shot.width} height={shot.height} />
      </dialog>
    </>
  )
}
