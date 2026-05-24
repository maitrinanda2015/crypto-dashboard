import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import { useWebSocket } from './hooks/useWebSocket'
import { PriceChart } from './components/PriceChart'
import { CoinList } from './components/CoinList'
import { Portfolio } from './components/Portfolio'
import { AlertPanel } from './components/AlertPanel'
import { useCryptoStore } from './store/cryptoStore'
import './App.css'

const COINS = ['BTC', 'ETH', 'SOL', 'BNB', 'ADA']

export default function App() {
  useWebSocket()
  const [selected, setSelected] = useState('BTC')
  const [dark, setDark] = useState(false)
  const coins = useCryptoStore((s) => s.coins)

  return (
    <div className={`app ${dark ? 'dark' : ''}`}>
      <Toaster position="bottom-right" />

      <header className="header">
        <div className="header-left">
          <span className="header-icon">₿</span>
          <h1>Crypto Dashboard</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="live-badge">● Live</span>
          <button
            className="dark-toggle"
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
          >
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <div className="metrics">
        {coins.map((c) => (
          <div key={c.sym} className="metric-card">
            <div className="mc-label">{c.name}</div>
            <div className="mc-value">
              {c.price > 0
                ? `$${c.price.toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                  })}`
                : '—'}
            </div>
            <div className={c.change24h >= 0 ? 'up' : 'dn'}>
              {c.price > 0
                ? `${c.change24h >= 0 ? '▲' : '▼'} ${Math.abs(
                    c.change24h
                  ).toFixed(2)}%`
                : '—'}
            </div>
          </div>
        ))}
      </div>

      <div className="card chart-card">
        <div className="chart-header">
          <h2>Price chart</h2>
          <div className="tabs">
            {COINS.map((c) => (
              <button
                key={c}
                className={`tab ${selected === c ? 'active' : ''}`}
                onClick={() => setSelected(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <PriceChart sym={selected} />
      </div>

      <div className="grid-2">
        <div className="card">
          <h2>Market prices</h2>
          <CoinList />
        </div>
        <div className="card">
          <h2>Portfolio</h2>
          <Portfolio />
        </div>
      </div>

      <div className="card">
        <h2>🔔 Price alerts</h2>
        <AlertPanel />
      </div>
    </div>
  )
}