import { useState, useCallback } from 'react'
import { Highlight, themes } from 'prism-react-renderer'
import { Copy, Check } from 'lucide-react'

interface CodeBlockProps {
  code: string
  language: string
  filename?: string
}

export function CodeBlock({ code, language, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [code])

  return (
    <div className="rounded-lg border border-border overflow-hidden my-4">
      {filename && (
        <div className="flex items-center justify-between px-4 py-2 bg-surface-hover border-b border-border">
          <span className="text-xs font-mono text-text-muted">{filename}</span>
          <button
            onClick={handleCopy}
            className="text-text-subtle hover:text-text transition-colors"
            aria-label="코드 복사"
          >
            {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
          </button>
        </div>
      )}
      <Highlight theme={themes.nightOwl} code={code.trim()} language={language}>
        {({ tokens, getLineProps, getTokenProps }) => (
          <div className="relative">
            {!filename && (
              <button
                onClick={handleCopy}
                className="absolute top-2 right-2 text-text-subtle hover:text-text transition-colors z-10"
                aria-label="코드 복사"
              >
                {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
              </button>
            )}
            <pre className="overflow-x-auto p-4 bg-code-bg text-sm leading-relaxed">
              <code>
                {tokens.map((line, i) => (
                  <div key={i} {...getLineProps({ line })} className="table-row">
                    <span className="table-cell pr-4 text-text-subtle select-none text-right w-8 text-xs">
                      {i + 1}
                    </span>
                    <span className="table-cell">
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
            <div className="absolute bottom-2 right-2">
              <span className="text-[10px] text-text-subtle font-mono">{language}</span>
            </div>
          </div>
        )}
      </Highlight>
    </div>
  )
}
