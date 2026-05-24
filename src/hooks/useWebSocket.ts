import { useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import { useCryptoStore } from '../store/cryptoStore'

const STREAMS = ['btcusdt', 'ethusdt', 'solusdt', 'bnbusdt', 'adausdt']
  .map((s) => `${s}@ticker`)
  .join('/')

const SYM_MAP: Record<string, string> = {
  BTCUSDT: 'BTC',
  ETHUSDT: 'ETH',
  SOLUSDT: 'SOL',
  BNBUSDT: 'BNB',
  ADAUSDT: 'ADA',
}

export function useWebSocket() {
  const wsRef = useRef<WebSocket | null>(null)
  const storeRef = useRef(useCryptoStore.getState())

  useEffect(() => {
    const unsub = useCryptoStore.subscribe((state) => {
      storeRef.current = state
    })
    return () => unsub()
  }, [])

  useEffect(() => {
    const ws = new WebSocket(
      `wss://stream.binance.com:9443/stream?streams=${STREAMS}`
    )
    wsRef.current = ws

    ws.onopen = () => console.log('✅ WebSocket connected')

    ws.onmessage = (event) => {
      const json = JSON.parse(event.data)
      const data = json.data
      const sym = SYM_MAP[data?.s]
      if (!sym) return

      const price = parseFloat(data.c)
      const change = parseFloat(data.P)

      storeRef.current.updatePrice(sym, price, change)

      storeRef.current.alerts.forEach((alert) => {
        if (alert.fired || alert.sym !== sym) return
        const hit =
          (alert.direction === 'above' && price >= alert.target) ||
          (alert.direction === 'below' && price <= alert.target)
        if (hit) {
          storeRef.current.fireAlert(alert.id)
          toast(
            `🔔 ${sym} ${
              alert.direction === 'above' ? 'rose above' : 'fell below'
            } $${alert.target.toLocaleString()}`,
            { duration: 6000 }
          )
        }
      })
    }

    ws.onerror = () => toast.error('WebSocket error!')
    ws.onclose = () => console.log('WebSocket closed')

    return () => ws.close()
  }, [])
}