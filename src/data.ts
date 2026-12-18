export type Transaction = {
  id: string
  date: string
  time: string
  customer: string
  method: 'UPI' | 'Card' | 'Wallet' | 'Net Banking'
  gross: number
  fees: number
  refund: number
  net: number
  status: 'Settled' | 'Pending' | 'Refunded' | 'Exception'
}

export const transactions: Transaction[] = [
  { id: 'TXN-80421', date: '18 Dec 2026', time: '14:32', customer: 'Aarav Sharma', method: 'UPI', gross: 2480, fees: 49, refund: 0, net: 2431, status: 'Settled' },
  { id: 'TXN-80420', date: '18 Dec 2026', time: '13:48', customer: 'Meera Kapoor', method: 'Card', gross: 1750, fees: 35, refund: 0, net: 1715, status: 'Settled' },
  { id: 'TXN-80419', date: '18 Dec 2026', time: '12:16', customer: 'Rohan Mehta', method: 'UPI', gross: 950, fees: 19, refund: 950, net: -19, status: 'Refunded' },
  { id: 'TXN-80418', date: '18 Dec 2026', time: '11:54', customer: 'Ananya Iyer', method: 'Wallet', gross: 3200, fees: 64, refund: 0, net: 3136, status: 'Pending' },
  { id: 'TXN-80417', date: '18 Dec 2026', time: '10:21', customer: 'Vikram Singh', method: 'Net Banking', gross: 1420, fees: 28, refund: 0, net: 1392, status: 'Settled' },
  { id: 'TXN-80416', date: '18 Dec 2026', time: '09:37', customer: 'Priya Das', method: 'Card', gross: 2100, fees: 41, refund: 210, net: 1849, status: 'Exception' },
  { id: 'TXN-80415', date: '17 Dec 2026', time: '18:42', customer: 'Kabir Nair', method: 'UPI', gross: 900, fees: 18, refund: 0, net: 882, status: 'Settled' },
]

export const salesTrend = [
  { name: '12 Dec', sales: 9200, settlement: 8700 },
  { name: '13 Dec', sales: 9800, settlement: 9400 },
  { name: '14 Dec', sales: 8900, settlement: 8600 },
  { name: '15 Dec', sales: 11400, settlement: 10800 },
  { name: '16 Dec', sales: 10600, settlement: 10100 },
  { name: '17 Dec', sales: 12200, settlement: 11500 },
  { name: '18 Dec', sales: 11800, settlement: 10620 },
]
