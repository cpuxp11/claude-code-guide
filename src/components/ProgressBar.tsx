interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const pct = total > 0 ? (current / total) * 100 : 0

  return (
    <div className="h-1.5 bg-border w-full fixed top-0 z-50">
      <div
        className="h-full bg-accent transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
