import { useCryptoStore } from '../store/cryptoStore'

export function Portfolio() {
  const coins = useCryptoStore((s) => s.coins)
  const portfolio = useCryptoStore((s) => s.portfolio)

  const rows = portfolio
    .map((p) => {
      const coin = coins.find((c) => c.sym === p.sym)
      if (!coin || coin.price === 0) return null
      const value = p.qty * coin.price
      const pnl = p.qty * (coin.price - p.avgBuyPrice)
      const pnlPct =
        ((coin.price - p.avgBuyPrice) / p.avgBuyPrice) * 100
      return { ...p, coin, value, pnl, pnlPct }
    })
    .filter(Boolean)

  const total = rows.reduce((s, r) => s + (r?.value ?? 0), 0)

  if (rows.length === 0) {
    return (
      <div style={{ color: '#888', fontSize: 13, padding: '12px 0' }}>
        Loading portfolio...
      </div>
    )
  }

  return (
    <div>
      {rows.map(
        (r) =>
          r && (
            <div key={r.sym} className="portfolio-row">
              <div>
                <div className="port-name">{r.coin.name}</div>
                <div className="port-detail">
                  {r.qty} {r.sym}
                </div>
              </div>
              <div className="port-val">
                <div className="port-usd">
                  ${r.value.toLocaleString('en-US', {
                    maximumFractionDigits: 0,
                  })}
                </div>
                <div className={r.pnl >= 0 ? 'up' : 'dn'}>
                  {r.pnl >= 0 ? '+' : ''}$
                  {Math.abs(r.pnl).toLocaleString('en-US', {
                    maximumFractionDigits: 0,
                  })}{' '}
                  ({r.pnlPct.toFixed(2)}%)
                </div>
              </div>
            </div>
          )
      )}
      <div className="port-total">
        <span>Total value</span>
        <span>
          ${total.toLocaleString('en-US', { maximumFractionDigits: 0 })}
        </span>
      </div>
    </div>
  )
}