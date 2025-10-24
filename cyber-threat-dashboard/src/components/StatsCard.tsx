import { Card, CardContent } from '@/components/ui/card'

interface StatsCardProps {
  title: string
  value: string
  icon: React.ReactNode
  color: 'red' | 'orange' | 'green' | 'purple'
  trend: string
}

const colorClasses = {
  red: {
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    text: 'text-red-400',
    glow: 'shadow-red-500/50'
  },
  orange: {
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    text: 'text-orange-400',
    glow: 'shadow-orange-500/50'
  },
  green: {
    bg: 'bg-green-500/10',
    border: 'border-green-500/30',
    text: 'text-green-400',
    glow: 'shadow-green-500/50'
  },
  purple: {
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
    glow: 'shadow-purple-500/50'
  }
}

export default function StatsCard({ title, value, icon, color, trend }: StatsCardProps) {
  const colors = colorClasses[color]
  
  return (
    <Card className={`${colors.bg} ${colors.border} backdrop-blur-sm border-2 hover:shadow-lg ${colors.glow} transition-all duration-300`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-lg ${colors.bg} ${colors.border} border`}>
            <div className={colors.text}>
              {icon}
            </div>
          </div>
          <span className={`text-sm font-mono ${colors.text}`}>{trend}</span>
        </div>
        <h3 className="text-sm text-gray-400 mb-1">{title}</h3>
        <p className={`text-3xl font-bold ${colors.text} font-mono`}>{value}</p>
      </CardContent>
    </Card>
  )
}
