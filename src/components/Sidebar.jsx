import React from 'react';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li className="active">Market Overview</li>
          <li>Top Gainers</li>
          <li>Top Losers</li>
          <li>Watchlist</li>
          <li>Sectors</li>
        </ul>
      </nav>
    </aside>
  );
}
