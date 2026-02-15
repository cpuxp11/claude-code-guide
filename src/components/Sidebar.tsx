import { useState } from 'react'
import { Terminal, Bot, Puzzle, Webhook, Server, Settings, ChevronRight, Check, Menu, X, Rocket, BookOpen, Zap } from 'lucide-react'
import type { Course } from '../types'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Terminal, Bot, Puzzle, Webhook, Server, Settings, Rocket, BookOpen, Zap,
}

interface SidebarProps {
  courses: Course[]
  currentCourseId?: string
  currentStepIndex?: number
  completedSteps: Set<string>
  onNavigate: (courseId: string, stepIndex: number) => void
}

export function Sidebar({ courses, currentCourseId, currentStepIndex, completedSteps, onNavigate }: SidebarProps) {
  const [expandedCourse, setExpandedCourse] = useState<string | null>(currentCourseId ?? null)
  const [mobileOpen, setMobileOpen] = useState(false)

  const totalSteps = courses.reduce((acc, c) => acc + c.steps.length, 0)
  const completedCount = completedSteps.size

  const handleNavigate = (courseId: string, stepIndex: number) => {
    onNavigate(courseId, stepIndex)
    setMobileOpen(false)
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-border">
        <a href="." className="block font-mono text-lg font-bold text-accent hover:opacity-80 transition-opacity">
          Claude Code Guide
        </a>
        <p className="text-xs text-text-subtle mt-1">확장 시스템 완전 가이드</p>
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        {courses.map((course) => {
          const Icon = iconMap[course.icon] ?? Terminal
          const isExpanded = expandedCourse === course.id
          const isCurrent = currentCourseId === course.id

          return (
            <div key={course.id}>
              <button
                onClick={() => setExpandedCourse(isExpanded ? null : course.id)}
                className={`w-full flex items-center gap-3 px-5 py-3 text-left transition-colors ${
                  isCurrent ? 'bg-surface-hover text-text' : 'text-text-muted hover:text-text hover:bg-surface-hover'
                }`}
              >
                <Icon size={16} className={isCurrent ? 'text-accent' : ''} />
                <span className="flex-1 text-sm font-medium">{course.title}</span>
                <ChevronRight
                  size={14}
                  className={`transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                />
              </button>

              {isExpanded && (
                <div className="pb-1">
                  {course.steps.map((step, idx) => {
                    const stepKey = `${course.id}-${idx}`
                    const isActive = isCurrent && currentStepIndex === idx
                    const isCompleted = completedSteps.has(stepKey)

                    return (
                      <button
                        key={step.id}
                        onClick={() => handleNavigate(course.id, idx)}
                        className={`w-full flex items-center gap-3 pl-12 pr-5 py-2 text-left text-sm transition-colors ${
                          isActive
                            ? 'text-accent bg-accent/10'
                            : isCompleted
                            ? 'text-text-subtle hover:text-text-muted'
                            : 'text-text-muted hover:text-text'
                        }`}
                      >
                        {isCompleted ? (
                          <Check size={12} className="text-accent shrink-0" />
                        ) : (
                          <span className="w-3 text-center text-xs text-text-subtle shrink-0">{idx + 1}</span>
                        )}
                        <span className="truncate">{step.title}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      <div className="p-5 border-t border-border">
        <div className="flex items-center justify-between text-xs text-text-subtle">
          <span>{completedCount}/{totalSteps} 완료</span>
          <span>{totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0}%</span>
        </div>
        <div className="h-1 bg-border rounded-full mt-2">
          <div
            className="h-full bg-accent rounded-full transition-all duration-300"
            style={{ width: `${totalSteps > 0 ? (completedCount / totalSteps) * 100 : 0}%` }}
          />
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-surface border border-border rounded-lg lg:hidden"
        aria-label="메뉴 토글"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-72 bg-surface border-r border-border transition-transform lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  )
}
