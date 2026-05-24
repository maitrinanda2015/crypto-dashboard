import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { useCryptoStore } from '../store/cryptoStore'

const COLORS: Record<string, string> = {
  BTC: '#F7931A',
  ETH: '#627EEA',
  SOL: '#9945FF',
  BNB: '#F3BA2F',
  ADA: '#0033AD',
}

export function PriceChart({ sym }: { sym: string }) {
  const priceHistory = useCryptoStore((s) => s.priceHistory)
  const history = priceHistory[sym] ?? []
  const data = history.map((price, i) => ({ i, price }))

  if (data.length < 2) {
    return (
      <div
        style={{
          height: 220,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#888',
          fontSize: 14,
        }}
      >
        Waiting for live data...
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart
        data={data}
        margin={{ top: 5, right: 10, bottom: 5, left: 10 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="i" hide />
        <YAxis
          domain={['auto', 'auto']}
          tickFormatter={(v) =>
            v >= 1000 ? `$${(v / 1000).toFixed(1)}k` : `$${v.toFixed(2)}`
          }
          width={75}
          tick={{ fontSize: 11 }}
        />
        <Tooltip
          formatter={(value: any) => [
            `$${Number(value).toLocaleString('en-US', {
              minimumFractionDigits: 2,
            })}`,
            sym,
          ]}
          labelFormatter={() => ''}
        />
        <Line
          type="monotone"
          dataKey="price"
          stroke={COLORS[sym] ?? '#888'}
          strokeWidth={2}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}