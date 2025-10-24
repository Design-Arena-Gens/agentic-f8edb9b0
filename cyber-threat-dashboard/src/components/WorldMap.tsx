import { useEffect, useState } from 'react'

interface ThreatLine {
  id: number
  x1: number
  y1: number
  x2: number
  y2: number
  color: string
}

const cities = [
  { name: 'New York', x: 25, y: 35 },
  { name: 'London', x: 48, y: 30 },
  { name: 'Tokyo', x: 85, y: 38 },
  { name: 'Moscow', x: 60, y: 28 },
  { name: 'Beijing', x: 78, y: 35 },
  { name: 'Sydney', x: 88, y: 70 },
  { name: 'São Paulo', x: 32, y: 65 },
  { name: 'Mumbai', x: 70, y: 50 },
  { name: 'Lagos', x: 50, y: 55 },
  { name: 'Berlin', x: 52, y: 30 }
]

export default function WorldMap() {
  const [threats, setThreats] = useState<ThreatLine[]>([])
  const [pulses, setPulses] = useState<{ x: number; y: number; id: number }[]>([])

  useEffect(() => {
    const interval = setInterval(() => {
      const source = cities[Math.floor(Math.random() * cities.length)]
      const target = cities[Math.floor(Math.random() * cities.length)]
      
      if (source !== target) {
        const colors = ['#ef4444', '#f97316', '#eab308', '#ec4899']
        const newThreat: ThreatLine = {
          id: Date.now(),
          x1: source.x,
          y1: source.y,
          x2: target.x,
          y2: target.y,
          color: colors[Math.floor(Math.random() * colors.length)]
        }
        
        setThreats(prev => [...prev.slice(-20), newThreat])
        
        setPulses(prev => [...prev, { x: target.x, y: target.y, id: Date.now() }])
        
        setTimeout(() => {
          setPulses(prev => prev.filter(p => p.id !== newThreat.id))
        }, 2000)
      }
    }, 800)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-full h-96 bg-slate-950/50 rounded-lg overflow-hidden border border-cyan-500/20">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="cityGlow">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        <rect width="100" height="100" fill="url(#mapBg)" />
        
        {cities.map((city, idx) => (
          <g key={idx}>
            <circle
              cx={city.x}
              cy={city.y}
              r="0.8"
              fill="#06b6d4"
              className="animate-pulse"
            />
            <circle
              cx={city.x}
              cy={city.y}
              r="2"
              fill="url(#cityGlow)"
              opacity="0.3"
            />
          </g>
        ))}
        
        {threats.map((threat) => (
          <g key={threat.id}>
            <line
              x1={threat.x1}
              y1={threat.y1}
              x2={threat.x2}
              y2={threat.y2}
              stroke={threat.color}
              strokeWidth="0.2"
              opacity="0.6"
              className="animate-pulse"
            />
            <circle
              cx={threat.x1}
              cy={threat.y1}
              r="0.5"
              fill={threat.color}
              opacity="0.8"
            />
          </g>
        ))}
        
        {pulses.map((pulse) => (
          <circle
            key={pulse.id}
            cx={pulse.x}
            cy={pulse.y}
            r="3"
            fill="none"
            stroke="#ef4444"
            strokeWidth="0.3"
            opacity="0.8"
            className="animate-ping"
          />
        ))}
        
        <path
          d="M 10,40 Q 30,20 50,35 T 90,40"
          fill="none"
          stroke="#1e293b"
          strokeWidth="0.5"
          opacity="0.3"
        />
        <path
          d="M 15,55 Q 35,45 55,50 T 85,55"
          fill="none"
          stroke="#1e293b"
          strokeWidth="0.5"
          opacity="0.3"
        />
      </svg>
      
      <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm px-3 py-2 rounded border border-cyan-500/30">
        <p className="text-xs text-cyan-400 font-mono">
          Active Threats: <span className="text-red-400 font-bold">{threats.length}</span>
        </p>
      </div>
    </div>
  )
}
