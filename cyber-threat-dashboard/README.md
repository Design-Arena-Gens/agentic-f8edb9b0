# 🛡️ Cyber Threat Intelligence Dashboard

A real-time cybersecurity monitoring dashboard that visualizes global cyber threats, attacks, and security breaches with a stunning cyberpunk aesthetic. Built with React, TypeScript, and Chart.js.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-brightgreen) ![React](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3-cyan)

## ✨ Features

### 🌍 Animated World Map
- Real-time visualization of cyber attacks across the globe
- Animated threat lines connecting attack origins to targets
- Pulsing indicators for active threats
- Live threat counter

### 📊 Real-Time Statistics
- **Total Threats**: Global threat volume tracking
- **Active Attacks**: Current ongoing cyber attacks
- **Blocked Attempts**: Successfully prevented breaches
- **Vulnerabilities**: Known security weaknesses
- Auto-updating every 3 seconds

### 📈 Interactive Charts
- **Threat Activity**: 24-hour line chart tracking DDoS, Malware, and Phishing
- **Malware Trends**: Doughnut chart showing threat type distribution
- **Top Threat Countries**: Ranked list with animated progress bars

### 🚨 Recent Breaches Table
- Comprehensive incident reporting
- Color-coded severity levels (Critical, High, Medium)
- Attack type classification
- Affected records count
- Timestamp tracking

### 🎨 Cyberpunk Theme
- Dark gradient backgrounds
- Neon color palette (Cyan, Purple, Pink, Orange)
- Glowing effects and animations
- Custom scrollbars
- Responsive design for all devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Design-Arena-Gens/agentic-f8edb9b0.git
cd agentic-f8edb9b0/cyber-threat-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## 🛠️ Technology Stack

### Core
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling

### Visualization
- **Chart.js** - Data visualization library
- **react-chartjs-2** - React wrapper for Chart.js
- **Custom SVG** - Animated world map

### UI Components
- **shadcn/ui** - Accessible component library
- **Lucide React** - Icon library
- **Custom animations** - CSS keyframes

## 📁 Project Structure

```
cyber-threat-dashboard/
├── src/
│   ├── components/
│   │   ├── StatsCard.tsx          # Animated statistics cards
│   │   ├── WorldMap.tsx           # Interactive threat map
│   │   ├── ThreatChart.tsx        # 24h activity line chart
│   │   ├── MalwareTrends.tsx      # Malware distribution chart
│   │   ├── TopThreatCountries.tsx # Country ranking component
│   │   └── RecentBreaches.tsx     # Breach data table
│   ├── components/ui/             # shadcn/ui components
│   ├── App.tsx                    # Main application
│   ├── App.css                    # Custom styles
│   └── main.tsx                   # Entry point
├── public/                        # Static assets
├── package.json                   # Dependencies
└── README.md                      # Documentation
```

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Cyan | `#06b6d4` | Primary accent, borders, highlights |
| Purple | `#a855f7` | Secondary accent, data points |
| Pink | `#ec4899` | Tertiary accent, critical alerts |
| Orange | `#f97316` | Warnings, malware indicators |
| Red | `#ef4444` | Critical severity |
| Green | `#4ade80` | Success states |
| Slate-950 | `#020617` | Primary background |
| Slate-900 | `#0f172a` | Card backgrounds |

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_URL=your_api_url_here
VITE_UPDATE_INTERVAL=3000
```

### Customization
- **Update Intervals**: Modify intervals in component `useEffect` hooks
- **Color Scheme**: Update Tailwind classes in components
- **Data Sources**: Replace mock data with real API calls
- **Chart Types**: Customize Chart.js options in chart components

## 📊 Data Simulation

The dashboard uses simulated data for demonstration purposes:
- Statistics update every 3 seconds
- World map generates new threats every 800ms
- Charts refresh every 5-6 seconds
- All data is randomly generated within realistic ranges

To integrate real data:
1. Replace mock data generation with API calls
2. Update component state with real-time data
3. Implement WebSocket connections for live updates
4. Add error handling and loading states

## 🌐 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel deploy --prod
```

### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

**Design Arena Founders**
- Email: founders@designarena.ai
- GitHub: [@grxxce](https://github.com/grxxce)

## 🙏 Acknowledgments

- Chart.js for excellent data visualization
- shadcn/ui for beautiful accessible components
- Tailwind CSS for rapid styling
- Lucide for modern icons
- The cybersecurity community for inspiration

## 📞 Support

For support, email founders@designarena.ai or open an issue in the GitHub repository.

## 🔮 Future Enhancements

- [ ] Integration with real cyber threat APIs
- [ ] User authentication and personalized dashboards
- [ ] Alert system for critical threats
- [ ] Historical data analysis
- [ ] Export functionality for reports
- [ ] Dark/light theme toggle
- [ ] Customizable dashboard widgets
- [ ] Real-time notifications
- [ ] Advanced filtering and search
- [ ] Multi-language support

---

**⚠️ Disclaimer**: This dashboard uses simulated data for demonstration purposes. All statistics and breach information are fictional and for educational use only.
