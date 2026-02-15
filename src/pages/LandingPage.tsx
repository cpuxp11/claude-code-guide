import { useNavigate } from 'react-router-dom'
import { Terminal, Bot, Puzzle, Webhook, Server, Settings, ArrowRight, Rocket, BookOpen, Zap } from 'lucide-react'
import { courses, overview } from '../data/tutorialData'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Terminal, Bot, Puzzle, Webhook, Server, Settings, Rocket, BookOpen, Zap,
}

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <header className="pt-20 pb-16 px-6 text-center">
        <div className="inline-block px-3 py-1 mb-6 rounded-full border border-border text-xs font-mono text-text-subtle">
          코딩 모르는 사람도 5분이면 시작 · 2026
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
          Claude Code<br />
          <span className="text-accent">완전 초보자</span> 가이드
        </h1>
        <p className="text-text-muted text-lg max-w-xl mx-auto leading-relaxed">
          {overview.subtitle}
        </p>
        <button
          onClick={() => navigate('/course/intro/0')}
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:bg-accent/90 transition-colors"
        >
          시작하기
          <ArrowRight size={18} />
        </button>
      </header>

      {/* Principles */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="text-sm font-mono text-text-subtle uppercase tracking-wider mb-6">핵심 설계 원칙</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {overview.principles.map((p) => (
            <div key={p.title} className="p-4 rounded-lg bg-surface border border-border">
              <h3 className="font-mono text-sm font-semibold text-accent mb-2">{p.title}</h3>
              <p className="text-sm text-text-muted">{p.content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Course Grid */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <h2 className="text-sm font-mono text-text-subtle uppercase tracking-wider mb-6">6개 코스</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => {
            const Icon = iconMap[course.icon] ?? Terminal
            return (
              <button
                key={course.id}
                onClick={() => navigate(`/course/${course.id}/0`)}
                className="text-left p-5 rounded-lg bg-surface border border-border hover:border-accent/50 hover:bg-surface-hover transition-all group"
              >
                <Icon size={20} className="text-accent mb-3" />
                <h3 className="font-mono font-semibold text-text mb-1 group-hover:text-accent transition-colors">
                  {course.title}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed">{course.description}</p>
                <div className="flex items-center gap-1 mt-3 text-xs text-text-subtle">
                  <span>{course.steps.length}단계</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Extension Type Table */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <h2 className="text-sm font-mono text-text-subtle uppercase tracking-wider mb-6">전체 구조 한눈에 보기</h2>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface-hover">
                <th className="text-left p-3 font-mono text-text-subtle font-medium">확장 유형</th>
                <th className="text-left p-3 font-mono text-text-subtle font-medium">위치</th>
                <th className="text-left p-3 font-mono text-text-subtle font-medium">용도</th>
                <th className="text-left p-3 font-mono text-text-subtle font-medium">트리거</th>
              </tr>
            </thead>
            <tbody>
              {overview.extensionTypes.map((ext) => (
                <tr key={ext.name} className="border-t border-border hover:bg-surface transition-colors">
                  <td className="p-3 font-mono text-accent">{ext.name}</td>
                  <td className="p-3 text-text-muted font-mono text-xs">{ext.location}</td>
                  <td className="p-3 text-text-muted">{ext.purpose}</td>
                  <td className="p-3 text-text-subtle font-mono text-xs">{ext.trigger}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6 text-center">
        <p className="text-xs text-text-subtle">
          Built with React + Tailwind ·
          <a href="https://github.com/cpuxp/claude-code-guide" className="text-accent hover:underline ml-1">
            GitHub
          </a>
        </p>
      </footer>
    </div>
  )
}
