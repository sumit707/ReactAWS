import React, { useEffect, useState } from "react";
import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import StockList from "./components/StockList";

export default function App() {
  const [gainers, setGainers] = useState([]);
  const [losers, setLosers] = useState([]);

  async function load() {
    try {
      const res = await fetch('http://localhost:4000/api/top-movers');
      const j = await res.json();
      setGainers(j.gainers || []);
      setLosers(j.losers || []);
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    load();
    const id = setInterval(load, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="app layout">
      <TopBar />
      <div className="content">
        <Sidebar />
        <main>
          <h3>Top Gainers</h3>
          <StockList data={gainers} />

          <h3 style={{ marginTop: '1.5rem' }}>Top Losers</h3>
          <StockList data={losers} />
        </main>
      </div>
    </div>
  );
}
