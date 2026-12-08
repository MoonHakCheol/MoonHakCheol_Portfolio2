import { Fragment } from 'react'

// 파일 경로를 '/' 뒤에서만 줄바꿈되게 만든다(단어 중간에서 끊기지 않게).
export function breakPath(path: string) {
  return path.split('/').map((part, i, all) => (
    <Fragment key={i}>
      {part}
      {i < all.length - 1 && (
        <>
          /<wbr />
        </>
      )}
    </Fragment>
  ))
}
