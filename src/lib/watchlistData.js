// Generates a pseudo-random sparkline seeded by ticker name
function spark(base, n = 12, vol = 0.015) {
  let p = base;
  return Array.from({ length: n }, () => {
    p = p * (1 + (Math.random() - 0.49) * vol);
    return parseFloat(p.toFixed(2));
  });
}

export const WATCHLIST_CATALOG = [
  // Stocks
  { id: 'RELIANCE', label: 'Reliance', type: 'Stock', price: 2847.5, change: 1.24 },
  { id: 'INFY', label: 'Infosys', type: 'Stock', price: 1543.2, change: -0.87 },
  { id: 'HDFCBANK', label: 'HDFC Bank', type: 'Stock', price: 1671.4, change: 0.43 },
  { id: 'WIPRO', label: 'Wipro', type: 'Stock', price: 462.3, change: -1.12 },
  { id: 'ICICIBANK', label: 'ICICI Bank', type: 'Stock', price: 1204.8, change: 0.68 },
  { id: 'TATASTEEL', label: 'Tata Steel', type: 'Stock', price: 143.6, change: 2.31 },
  { id: 'BHARTIARTL', label: 'Airtel', type: 'Stock', price: 1782.4, change: 0.94 },
  { id: 'LT', label: 'L&T', type: 'Stock', price: 3241.6, change: -0.32 },
  // Crypto
  { id: 'BTC', label: 'Bitcoin', type: 'Crypto', price: 6842300, change: 2.14 },
  { id: 'ETH', label: 'Ethereum', type: 'Crypto', price: 398400, change: 1.87 },
  { id: 'SOL', label: 'Solana', type: 'Crypto', price: 17840, change: -3.42 },
  // Commodities
  { id: 'GOLD', label: 'Gold', type: 'Commodity', price: 92450, change: 0.38 },
  { id: 'SILVER', label: 'Silver', type: 'Commodity', price: 1024, change: 0.62 },
  { id: 'CRUDEOIL', label: 'Crude Oil', type: 'Commodity', price: 6812, change: -1.28 },
];

export function enrichWithSparkline(item) {
  return { ...item, spark: spark(item.price) };
}

export const DEFAULT_WATCHLIST = ['RELIANCE', 'BTC', 'GOLD', 'INFY', 'HDFCBANK'];