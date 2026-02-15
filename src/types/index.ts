export interface CodeExample {
  language: string
  code: string
  filename?: string
}

export interface TipItem {
  type: 'tip' | 'warning' | 'note'
  content: string
}

// Structured content blocks for rich inline rendering
export type ContentBlock =
  | { type: 'text'; content: string }
  | { type: 'heading'; content: string; level: 2 | 3 | 4 }
  | { type: 'code'; language: string; code: string; filename?: string }
  | { type: 'tip'; tipType: 'tip' | 'warning' | 'note'; content: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'comparison'; before: string; after: string; beforeLabel?: string; afterLabel?: string }

export interface Step {
  id: string
  title: string
  // New: structured blocks for rich content rendering
  blocks: ContentBlock[]
  // Legacy fields kept for backward compatibility (deprecated)
  content?: string
  codeExamples?: CodeExample[]
  tips?: TipItem[]
}

export interface Course {
  id: string
  title: string
  description: string
  icon: string
  steps: Step[]
}
