import React from 'react';

export default function TopBar() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <h2>India Stocks — Static Viewer</h2>
        <div className="topbar-actions">
          <input className="search" placeholder="Search symbol or name" />
        </div>
      </div>
    </header>
  );
}
