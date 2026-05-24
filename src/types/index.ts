export interface Coin {
  sym: string
  name: string
  price: number
  change24h: number
}

export interface PortfolioItem {
  sym: string
  qty: number
  avgBuyPrice: number
}

export interface PriceAlert {
  id: string
  sym: string
  direction: 'above' | 'below'
  target: number
  fired: boolean
}