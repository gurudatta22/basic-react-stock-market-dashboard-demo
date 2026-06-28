import React from 'react';

function USDashboard({ stocks }) {
  return (
    <div>
      <h2 className="market-title">US</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Name</th>
            <th>Price ($)</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map((s) => (
            <tr key={s.symbol}>
              <td>{s.symbol}</td>
              <td>{s.name}</td>
              <td>{s.price.toFixed(2)}</td>
              <td className={s.changePct >= 0 ? 'change-pos' : 'change-neg'}>
                {s.changePct >= 0 ? '+' : ''}{s.changePct.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default USDashboard;
