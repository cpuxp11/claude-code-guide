import { Lightbulb, AlertTriangle, Info } from 'lucide-react'

interface TipBoxProps {
  type: 'tip' | 'warning' | 'note'
  children: React.ReactNode
}

const config = {
  tip: {
    icon: Lightbulb,
    label: '팁',
    border: 'border-accent',
    bg: 'bg-accent/10',
    iconColor: 'text-accent',
  },
  warning: {
    icon: AlertTriangle,
    label: '주의',
    border: 'border-warning',
    bg: 'bg-warning/10',
    iconColor: 'text-warning',
  },
  note: {
    icon: Info,
    label: '참고',
    border: 'border-info',
    bg: 'bg-info/10',
    iconColor: 'text-info',
  },
}

export function TipBox({ type, children }: TipBoxProps) {
  const { icon: Icon, label, border, bg, iconColor } = config[type]

  return (
    <div className={`border-l-4 ${border} ${bg} rounded-r-lg p-4 my-4`}>
      <div className="flex items-center gap-2 mb-2">
        <Icon size={16} className={iconColor} />
        <span className={`text-sm font-semibold ${iconColor}`}>{label}</span>
      </div>
      <div className="text-[15px] text-text-muted leading-relaxed">{children}</div>
    </div>
  )
}
