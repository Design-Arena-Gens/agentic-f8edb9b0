import { useEffect, useState } from 'react'
import { AlertTriangle, Shield, Database, Server } from 'lucide-react'

interface Breach {
  id: number
  company: string
  type: string
  severity: 'Critical' | 'High' | 'Medium'
  records: string
  date: string
  icon: React.ReactNode
}

const severityColors = {
  Critical: 'text-red-400 bg-red-500/10 border-red-500/30',
  High: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  Medium: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30'
}

export default function RecentBreaches() {
  const [breaches, setBreaches] = useState<Breach[]>([
    {
      id: 1,
      company: 'TechCorp Global',
      type: 'Ransomware Attack',
      severity: 'Critical',
      records: '2.3M',
      date: '2 hours ago',
      icon: <AlertTriangle className="w-5 h-5" />
    },
    {
      id: 2,
      company: 'FinanceHub Inc',
      type: 'Data Breach',
      severity: 'Critical',
      records: '1.8M',
      date: '5 hours ago',
      icon: <Database className="w-5 h-5" />
    },
    {
      id: 3,
      company: 'HealthCare Systems',
      type: 'SQL Injection',
      severity: 'High',
      records: '890K',
      date: '8 hours ago',
      icon: <Server className="w-5 h-5" />
    },
    {
      id: 4,
      company: 'RetailMart',
      type: 'Phishing Campaign',
      severity: 'High',
      records: '650K',
      date: '12 hours ago',
      icon: <Shield className="w-5 h-5" />
    },
    {
      id: 5,
      company: 'CloudServices Ltd',
      type: 'API Vulnerability',
      severity: 'Medium',
      records: '320K',
      date: '18 hours ago',
      icon: <Database className="w-5 h-5" />
    }
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setBreaches(prev => {
        const updated = [...prev]
        const randomIdx = Math.floor(Math.random() * updated.length)
        updated[randomIdx] = {
          ...updated[randomIdx],
          records: `${(Math.random() * 3 + 0.5).toFixed(1)}M`
        }
        return updated
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-700">
            <th className="text-left py-3 px-4 text-sm font-mono text-cyan-400">Company</th>
            <th className="text-left py-3 px-4 text-sm font-mono text-cyan-400">Attack Type</th>
            <th className="text-left py-3 px-4 text-sm font-mono text-cyan-400">Severity</th>
            <th className="text-left py-3 px-4 text-sm font-mono text-cyan-400">Records</th>
            <th className="text-left py-3 px-4 text-sm font-mono text-cyan-400">Time</th>
          </tr>
        </thead>
        <tbody>
          {breaches.map((breach) => (
            <tr 
              key={breach.id} 
              className="border-b border-slate-800 hover:bg-slate-800/30 transition-colors"
            >
              <td className="py-4 px-4">
                <div className="flex items-center gap-3">
                  <div className="text-red-400">
                    {breach.icon}
                  </div>
                  <span className="text-gray-300 font-medium">{breach.company}</span>
                </div>
              </td>
              <td className="py-4 px-4 text-gray-400">{breach.type}</td>
              <td className="py-4 px-4">
                <span className={`px-3 py-1 rounded-full text-xs font-mono border ${severityColors[breach.severity]}`}>
                  {breach.severity}
                </span>
              </td>
              <td className="py-4 px-4 text-purple-400 font-mono font-bold">{breach.records}</td>
              <td className="py-4 px-4 text-gray-500 text-sm">{breach.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
