import { useState } from 'react'
import { v4 as uuid } from 'uuid'
import { useCryptoStore } from '../store/cryptoStore'

const COINS = ['BTC', 'ETH', 'SOL', 'BNB', 'ADA']

export function AlertPanel() {
  const { alerts, addAlert, removeAlert } = useCryptoStore()
  const [sym, setSym] = useState('BTC')
  const [dir, setDir] = useState<'above' | 'below'>('above')
  const [target, setTarget] = useState('')

  const handleAdd = () => {
    const val = parseFloat(target)
    if (!val || isNaN(val)) return
    addAlert({
      id: uuid(),
      sym,
      direction: dir,
      target: val,
      fired: false,
    })
    setTarget('')
  }

  return (
    <div>
      <div className="alert-form">
        <select value={sym} onChange={(e) => setSym(e.target.value)}>
          {COINS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select
          value={dir}
          onChange={(e) => setDir(e.target.value as 'above' | 'below')}
        >
          <option value="above">rises above</option>
          <option value="below">falls below</option>
        </select>
        <input
          type="number"
          placeholder="Target price ($)"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <button onClick={handleAdd}>Add alert</button>
      </div>

      <div className="alert-list">
        {alerts.length === 0 && (
          <div style={{ fontSize: 12, color: '#888', padding: '8px 0' }}>
            No alerts set
          </div>
        )}
        {alerts.map((a) => (
          <div
            key={a.id}
            className={`alert-item ${a.fired ? 'fired' : ''}`}
          >
            <div className="al-info">
              <span className="al-sym">{a.sym}</span>
              <span className="al-cond">
                {a.direction === 'above' ? ' ↑ above' : ' ↓ below'} $
                {a.target.toLocaleString()}
              </span>
              {a.fired && <span className="al-tag">Fired!</span>}
            </div>
            <button
              className="al-del"
              onClick={() => removeAlert(a.id)}
              aria-label="Delete alert"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}