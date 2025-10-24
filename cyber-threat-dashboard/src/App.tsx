import { useState, useEffect } from 'react'
import './App.css'
import { Shield, AlertTriangle, Globe, Activity, TrendingUp, Database } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import WorldMap from './components/WorldMap'
import ThreatChart from './components/ThreatChart'
import MalwareTrends from './components/MalwareTrends'
import RecentBreaches from './components/RecentBreaches'
import TopThreatCountries from './components/TopThreatCountries'
import StatsCard from './components/StatsCard'

function App() {
  const [stats, setStats] = useState({
    totalThreats: 0,
    activeAttacks: 0,
    blockedAttempts: 0,
    vulnerabilities: 0
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setStats({
        totalThreats: Math.floor(Math.random() * 10000) + 50000,
        activeAttacks: Math.floor(Math.random() * 500) + 1200,
        blockedAttempts: Math.floor(Math.random() * 5000) + 25000,
        vulnerabilities: Math.floor(Math.random() * 100) + 450
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
      
      <div className="relative z-10">
        <header className="border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-10 h-10 text-cyan-400 animate-pulse" />
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    CYBER THREAT INTELLIGENCE
                  </h1>
                  <p className="text-sm text-cyan-400/60">Real-Time Global Security Monitor</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse shadow-lg shadow-green-400/50"></div>
                <span className="text-green-400 text-sm font-mono">LIVE</span>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              title="Total Threats"
              value={stats.totalThreats.toLocaleString()}
              icon={<AlertTriangle className="w-6 h-6" />}
              color="red"
              trend="+12%"
            />
            <StatsCard
              title="Active Attacks"
              value={stats.activeAttacks.toLocaleString()}
              icon={<Activity className="w-6 h-6" />}
              color="orange"
              trend="+8%"
            />
            <StatsCard
              title="Blocked Attempts"
              value={stats.blockedAttempts.toLocaleString()}
              icon={<Shield className="w-6 h-6" />}
              color="green"
              trend="+15%"
            />
            <StatsCard
              title="Vulnerabilities"
              value={stats.vulnerabilities.toLocaleString()}
              icon={<Database className="w-6 h-6" />}
              color="purple"
              trend="-3%"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <Card className="lg:col-span-2 bg-slate-900/50 border-cyan-500/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-cyan-400">
                  <Globe className="w-5 h-5" />
                  Global Threat Map
                </CardTitle>
                <CardDescription className="text-cyan-400/60">
                  Live visualization of cyber attacks worldwide
                </CardDescription>
              </CardHeader>
              <CardContent>
                <WorldMap />
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-purple-500/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-400">
                  <TrendingUp className="w-5 h-5" />
                  Top Threat Countries
                </CardTitle>
                <CardDescription className="text-purple-400/60">
                  Attack origins by volume
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TopThreatCountries />
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card className="bg-slate-900/50 border-pink-500/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-pink-400">
                  <Activity className="w-5 h-5" />
                  Threat Activity (24h)
                </CardTitle>
                <CardDescription className="text-pink-400/60">
                  Attack patterns over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ThreatChart />
              </CardContent>
            </Card>

            <Card className="bg-slate-900/50 border-orange-500/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-400">
                  <AlertTriangle className="w-5 h-5" />
                  Malware Trends
                </CardTitle>
                <CardDescription className="text-orange-400/60">
                  Top malware types detected
                </CardDescription>
              </CardHeader>
              <CardContent>
                <MalwareTrends />
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <Card className="bg-slate-900/50 border-red-500/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-400">
                  <Database className="w-5 h-5" />
                  Recent Security Breaches
                </CardTitle>
                <CardDescription className="text-red-400/60">
                  Latest reported incidents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RecentBreaches />
              </CardContent>
            </Card>
          </div>
        </main>

        <footer className="border-t border-cyan-500/20 bg-slate-950/80 backdrop-blur-sm mt-12">
          <div className="container mx-auto px-4 py-6 text-center">
            <p className="text-cyan-400/60 text-sm font-mono">
              © 2025 Cyber Threat Intelligence Dashboard | Data updated in real-time
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
