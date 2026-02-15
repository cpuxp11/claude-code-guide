import { useEffect, useCallback } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Step, ContentBlock } from '../types'
import { CodeBlock } from './CodeBlock'
import { TipBox } from './TipBox'

interface StepContentProps {
  step: Step
  onNext?: () => void
  onPrev?: () => void
  currentIndex: number
  totalSteps: number
}

function renderTextWithInlineCode(text: string) {
  // Split by backtick-wrapped inline code
  const parts = text.split(/(`[^`]+`)/)
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="px-1.5 py-0.5 rounded bg-code-bg text-accent font-mono text-[0.9em]">
          {part.slice(1, -1)}
        </code>
      )
    }
    // Handle **bold** within text
    const boldParts = part.split(/(\*\*[^*]+\*\*)/)
    return boldParts.map((bp, j) => {
      if (bp.startsWith('**') && bp.endsWith('**')) {
        return <strong key={`${i}-${j}`} className="text-text font-semibold">{bp.slice(2, -2)}</strong>
      }
      return <span key={`${i}-${j}`}>{bp}</span>
    })
  })
}

function BlockRenderer({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case 'text':
      return (
        <div className="mb-4">
          {block.content.split('\n').map((line, i) => (
            <p key={i} className="text-text-muted leading-relaxed mb-2 last:mb-0">
              {renderTextWithInlineCode(line)}
            </p>
          ))}
        </div>
      )

    case 'heading':
      if (block.level === 2) {
        return <h2 className="text-xl font-semibold text-text mt-8 mb-4">{block.content}</h2>
      }
      if (block.level === 3) {
        return <h3 className="text-lg font-semibold text-text mt-6 mb-3">{block.content}</h3>
      }
      return <h4 className="text-base font-semibold text-text mt-4 mb-2">{block.content}</h4>

    case 'code':
      return <CodeBlock code={block.code} language={block.language} filename={block.filename} />

    case 'tip':
      return <TipBox type={block.tipType}>{renderTextWithInlineCode(block.content)}</TipBox>

    case 'list':
      if (block.ordered) {
        return (
          <ol className="list-decimal list-inside space-y-2 mb-4 text-text-muted pl-1">
            {block.items.map((item, i) => (
              <li key={i} className="leading-relaxed">{renderTextWithInlineCode(item)}</li>
            ))}
          </ol>
        )
      }
      return (
        <ul className="list-disc list-inside space-y-2 mb-4 text-text-muted pl-1">
          {block.items.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderTextWithInlineCode(item)}</li>
          ))}
        </ul>
      )

    case 'comparison':
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-6">
          <div className="rounded-lg border border-danger/30 bg-danger/5 p-4">
            <div className="text-xs font-mono font-semibold text-danger mb-2 uppercase tracking-wider">
              {block.beforeLabel ?? 'Before'}
            </div>
            <div className="text-sm text-text-muted leading-relaxed">
              {renderTextWithInlineCode(block.before)}
            </div>
          </div>
          <div className="rounded-lg border border-accent/30 bg-accent/5 p-4">
            <div className="text-xs font-mono font-semibold text-accent mb-2 uppercase tracking-wider">
              {block.afterLabel ?? 'After'}
            </div>
            <div className="text-sm text-text-muted leading-relaxed">
              {renderTextWithInlineCode(block.after)}
            </div>
          </div>
        </div>
      )

    default:
      return null
  }
}

export function StepContent({ step, onNext, onPrev, currentIndex, totalSteps }: StepContentProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      if (e.key === 'ArrowRight' && onNext) onNext()
      if (e.key === 'ArrowLeft' && onPrev) onPrev()
    },
    [onNext, onPrev]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  // Support both new blocks[] and legacy content/codeExamples/tips
  const hasBlocks = step.blocks && step.blocks.length > 0

  return (
    <article className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-text mb-6">{step.title}</h1>

      {hasBlocks ? (
        // New structured block rendering
        step.blocks.map((block, i) => <BlockRenderer key={i} block={block} />)
      ) : (
        // Legacy fallback
        <>
          {step.content?.split('\n\n').map((p, i) => (
            <p key={i} className="text-text-muted leading-relaxed mb-4">
              {renderTextWithInlineCode(p)}
            </p>
          ))}
          {step.codeExamples?.map((ex, i) => (
            <CodeBlock key={i} code={ex.code} language={ex.language} filename={ex.filename} />
          ))}
          {step.tips?.map((tip, i) => (
            <TipBox key={i} type={tip.type}>
              {tip.content}
            </TipBox>
          ))}
        </>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-12 pt-6 border-t border-border">
        <button
          onClick={onPrev}
          disabled={!onPrev}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-text-muted hover:text-text hover:bg-surface-hover transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ArrowLeft size={16} />
          <span className="text-sm">이전</span>
        </button>

        <span className="text-xs text-text-subtle font-mono">
          {currentIndex + 1} / {totalSteps}
        </span>

        <button
          onClick={onNext}
          disabled={!onNext}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-background font-semibold hover:bg-accent/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <span className="text-sm">다음</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  )
}
