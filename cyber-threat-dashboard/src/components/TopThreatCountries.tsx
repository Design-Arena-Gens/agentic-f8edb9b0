import { useEffect, useState } from 'react'

interface Country {
  name: string
  flag: string
  attacks: number
  percentage: number
  color: string
}

export default function TopThreatCountries() {
  const [countries, setCountries] = useState<Country[]>([
    { name: 'China', flag: '🇨🇳', attacks: 12450, percentage: 28, color: 'bg-red-500' },
    { name: 'Russia', flag: '🇷🇺', attacks: 9870, percentage: 22, color: 'bg-orange-500' },
    { name: 'North Korea', flag: '🇰🇵', attacks: 7320, percentage: 16, color: 'bg-yellow-500' },
    { name: 'Iran', flag: '🇮🇷', attacks: 5640, percentage: 13, color: 'bg-pink-500' },
    { name: 'USA', flag: '🇺🇸', attacks: 4230, percentage: 9, color: 'bg-purple-500' },
    { name: 'Brazil', flag: '🇧🇷', attacks: 3120, percentage: 7, color: 'bg-blue-500' },
    { name: 'India', flag: '🇮🇳', attacks: 2340, percentage: 5, color: 'bg-cyan-500' }
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setCountries(prev => 
        prev.map(country => ({
          ...country,
          attacks: country.attacks + Math.floor(Math.random() * 100) - 50,
          percentage: Math.floor(Math.random() * 5) + country.percentage - 2
        }))
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-4">
      {countries.map((country, idx) => (
        <div key={idx} className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{country.flag}</span>
              <span className="text-sm text-gray-300 font-medium">{country.name}</span>
            </div>
            <div className="text-right">
              <p className="text-sm font-mono text-purple-400">{country.attacks.toLocaleString()}</p>
              <p className="text-xs text-gray-500">{country.percentage}%</p>
            </div>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className={`${country.color} h-full rounded-full transition-all duration-500 shadow-lg`}
              style={{ width: `${country.percentage}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  )
}
