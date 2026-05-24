import { create } from 'zustand'
import { Coin, PortfolioItem, PriceAlert } from '../types'

interface CryptoStore {
  coins: Coin[]
  portfolio: PortfolioItem[]
  alerts: PriceAlert[]
  priceHistory: Record<string, number[]>
  updatePrice: (sym: string, price: number, change: number) => void
  addAlert: (alert: PriceAlert) => void
  removeAlert: (id: string) => void
  fireAlert: (id: string) => void
}

const DEFAULT_COINS: Coin[] = [
  { sym: 'BTC', name: 'Bitcoin',  price: 0, change24h: 0 },
  { sym: 'ETH', name: 'Ethereum', price: 0, change24h: 0 },
  { sym: 'SOL', name: 'Solana',   price: 0, change24h: 0 },
  { sym: 'BNB', name: 'BNB',      price: 0, change24h: 0 },
  { sym: 'ADA', name: 'Cardano',  price: 0, change24h: 0 },
]

export const useCryptoStore = create<CryptoStore>((set) => ({
  coins: DEFAULT_COINS,

  portfolio: [
    { sym: 'BTC', qty: 0.15, avgBuyPrice: 60000 },
    { sym: 'ETH', qty: 2.5,  avgBuyPrice: 3000  },
    { sym: 'SOL', qty: 10,   avgBuyPrice: 150   },
    { sym: 'BNB', qty: 3,    avgBuyPrice: 500   },
  ],

  alerts: [],
  priceHistory: {},

 updatePrice: (sym, price, change) =>
  set((state) => {
    const prev = state.priceHistory[sym] ?? []
    const next = prev.length >= 50 ? [...prev.slice(1), price] : [...prev, price]
    return {
      coins: state.coins.map((c) =>
        c.sym === sym ? { ...c, price, change24h: change } : c
      ),
      priceHistory: {
        ...state.priceHistory,
        [sym]: next,
      },
    }
  }),

  addAlert: (alert) =>
    set((state) => ({ alerts: [...state.alerts, alert] })),

  removeAlert: (id) =>
    set((state) => ({
      alerts: state.alerts.filter((a) => a.id !== id),
    })),

  fireAlert: (id) =>
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === id ? { ...a, fired: true } : a
      ),
    })),
}))