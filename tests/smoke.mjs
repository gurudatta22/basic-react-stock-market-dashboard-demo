// Minimal smoke test for simulate.mjs without requiring bundlers or network
const path = 'file://' + process.cwd() + '/src/lib/simulate.mjs';

const { INDIA_LIST, US_LIST, generateInitialStocks, updateStockPrices } = await import(path);

function assert(cond, msg) {
  if (!cond) {
    console.error('Assertion failed:', msg);
    process.exit(1);
  }
}

const india = generateInitialStocks(INDIA_LIST);
const us = generateInitialStocks(US_LIST);

assert(Array.isArray(india) && india.length > 0, 'India stocks should be non-empty');
assert(Array.isArray(us) && us.length > 0, 'US stocks should be non-empty');

// Ensure updateStockPrices returns arrays of same length with positive prices
let updatedIndia = updateStockPrices(india);
let updatedUS = updateStockPrices(us);

assert(updatedIndia.length === india.length, 'India length should remain the same');
assert(updatedUS.length === us.length, 'US length should remain the same');
assert(updatedIndia.every(s => s.price > 0), 'All India prices should be positive');
assert(updatedUS.every(s => s.price > 0), 'All US prices should be positive');

// Try multiple times to reduce the (very small) chance that no price changes due to rounding
function anyPriceChanged(before, after) {
  return before.some((b, i) => b.price !== after[i].price || after[i].changePct !== 0);
}

let changed = anyPriceChanged(india, updatedIndia) || anyPriceChanged(us, updatedUS);
if (!changed) {
  for (let i = 0; i < 3 && !changed; i++) {
    updatedIndia = updateStockPrices(updatedIndia);
    updatedUS = updateStockPrices(updatedUS);
    changed = anyPriceChanged(india, updatedIndia) || anyPriceChanged(us, updatedUS);
  }
}

assert(changed, 'At least one price should change after updates');

console.log('Smoke test passed.');
process.exit(0);
