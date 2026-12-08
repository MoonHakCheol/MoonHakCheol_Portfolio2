import './CodeBlock.css'

// 짧은 코드 발췌. 하이라이터 없이 '//' 주석 줄만 옅게 칠한다.
export function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <pre className="code-block" aria-label={label} tabIndex={0}>
      <code>
        {code.split('\n').map((line, i) => (
          <span key={i} className={line.trimStart().startsWith('//') ? 'code-comment' : undefined}>
            {line}
            {'\n'}
          </span>
        ))}
      </code>
    </pre>
  )
}
