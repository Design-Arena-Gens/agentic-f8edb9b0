import { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

export default function ThreatChart() {
  const [data, setData] = useState({
    labels: [] as string[],
    datasets: [
      {
        label: 'DDoS Attacks',
        data: [] as number[],
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Malware',
        data: [] as number[],
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Phishing',
        data: [] as number[],
        borderColor: '#eab308',
        backgroundColor: 'rgba(234, 179, 8, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  })

  useEffect(() => {
    const generateData = () => {
      const hours = []
      const ddos = []
      const malware = []
      const phishing = []
      
      for (let i = 23; i >= 0; i--) {
        hours.push(`${i}:00`)
        ddos.push(Math.floor(Math.random() * 500) + 200)
        malware.push(Math.floor(Math.random() * 400) + 150)
        phishing.push(Math.floor(Math.random() * 300) + 100)
      }
      
      setData({
        labels: hours.reverse(),
        datasets: [
          {
            label: 'DDoS Attacks',
            data: ddos.reverse(),
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'Malware',
            data: malware.reverse(),
            borderColor: '#f97316',
            backgroundColor: 'rgba(249, 115, 22, 0.1)',
            tension: 0.4,
            fill: true
          },
          {
            label: 'Phishing',
            data: phishing.reverse(),
            borderColor: '#eab308',
            backgroundColor: 'rgba(234, 179, 8, 0.1)',
            tension: 0.4,
            fill: true
          }
        ]
      })
    }

    generateData()
    const interval = setInterval(generateData, 5000)
    return () => clearInterval(interval)
  }, [])

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        labels: {
          color: '#94a3b8',
          font: {
            family: 'monospace'
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#06b6d4',
        bodyColor: '#e2e8f0',
        borderColor: '#06b6d4',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(148, 163, 184, 0.1)'
        },
        ticks: {
          color: '#64748b',
          font: {
            family: 'monospace'
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(148, 163, 184, 0.1)'
        },
        ticks: {
          color: '#64748b',
          font: {
            family: 'monospace'
          }
        }
      }
    }
  }

  return (
    <div className="h-80">
      <Line data={data} options={options} />
    </div>
  )
}
