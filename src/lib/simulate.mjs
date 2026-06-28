// Simulation utilities for stock prices. Kept in ESM (.mjs) to be importable by Node
// without setting "type": "module" in package.json. CRA can import .mjs files too.

export const INDIA_LIST = [
  { symbol: 'TCS', name: 'Tata Consultancy Services' },
  { symbol: 'RELIANCE', name: 'Reliance Industries' },
  { symbol: 'INFY', name: 'Infosys' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank' },
];

export const US_LIST = [
  { symbol: 'AAPL', name: 'Apple' },
  { symbol: 'MSFT', name: 'Microsoft' },
  { symbol: 'AMZN', name: 'Amazon' },
  { symbol: 'GOOGL', name: 'Alphabet (Google)' },
  { symbol: 'TSLA', name: 'Tesla' },
];

function randBetween(min, max) {
  return Math.random() * (max - min) + min;
}

export function generateInitialStocks(list) {
  return list.map((item) => {
    // Start with a reasonable random price range depending on market typicals
    const base = randBetween(20, 500);
    return {
      symbol: item.symbol,
      name: item.name,
      price: Number(base.toFixed(2)),
      changePct: 0,
    };
  });
}

export function updateStockPrices(stocks) {
  return stocks.map((s) => {
    // Random factor within ±2%
    const pct = randBetween(-0.02, 0.02); // -2% to +2%
    const newPrice = s.price * (1 + pct);
    return {
      ...s,
      price: Number(newPrice.toFixed(2)),
      changePct: Number((pct * 100).toFixed(2)),
    };
  });
}
