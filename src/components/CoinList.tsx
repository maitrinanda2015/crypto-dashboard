import { useCryptoStore } from '../store/cryptoStore'

const ICONS: Record<string, string> = {
  BTC: '₿', ETH: 'Ξ', SOL: 'S', BNB: 'B', ADA: 'A',
}
const BG: Record<string, string> = {
  BTC: '#FFF3E0', ETH: '#EEF2FF',
  SOL: '#F3E8FF', BNB: '#FFFBEB', ADA: '#E8F0FF',
}
const CLR: Record<string, string> = {
  BTC: '#F7931A', ETH: '#627EEA',
  SOL: '#9945FF', BNB: '#F3BA2F', ADA: '#0033AD',
}

export function CoinList() {
  const coins = useCryptoStore((s) => s.coins)

  return (
    <div>
      {coins.map((c) => (
        <div key={c.sym} className="coin-row">
          <div className="coin-info">
            <div
              className="coin-icon"
              style={{ background: BG[c.sym], color: CLR[c.sym] }}
            >
              {ICONS[c.sym]}
            </div>
            <div>
              <div className="coin-name">{c.name}</div>
              <div className="coin-sym">{c.sym}</div>
            </div>
          </div>
          <div className="coin-price">
            <div className="coin-usd">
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
        </div>
      ))}
    </div>
  )
}