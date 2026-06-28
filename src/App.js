import React, { useState } from 'react';
import { INDIA_LIST, US_LIST, generateInitialStocks, updateStockPrices } from './lib/simulate.mjs';
import IndiaDashboard from './components/IndiaDashboard';
import USDashboard from './components/USDashboard';
import './App.css';

function App() {
  const [indiaStocks, setIndiaStocks] = useState(() => generateInitialStocks(INDIA_LIST));
  const [usStocks, setUsStocks] = useState(() => generateInitialStocks(US_LIST));

  const onRefresh = () => {
    setIndiaStocks(prev => updateStockPrices(prev));
    setUsStocks(prev => updateStockPrices(prev));
  };

  return (
    <div>
      <header className="app-header">
        <h1 className="app-title">Dual Market Dashboards</h1>
        <button className="refresh-btn" onClick={onRefresh}>Refresh Prices</button>
      </header>
      <div className="dashboards">
        <div className="dashboard">
          <IndiaDashboard stocks={indiaStocks} />
        </div>
        <div className="dashboard">
          <USDashboard stocks={usStocks} />
        </div>
      </div>
    </div>
  );
}

export default App;
