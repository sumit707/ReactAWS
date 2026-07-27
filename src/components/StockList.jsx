import React from 'react';

function Change({ value }) {
  const cls = value >= 0 ? 'stock-up' : 'stock-down';
  const sign = value >= 0 ? '+' : '';
  return <span className={cls}>{sign}{value}</span>;
}

export default function StockList({ data }) {
  return (
    <div className="stock-list">
      <table>
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Name</th>
            <th>Price (INR)</th>
            <th>Change</th>
            <th>%</th>
          </tr>
        </thead>
        <tbody>
          {data.map((s) => (
            <tr key={s.symbol}>
              <td className="symbol">{s.symbol}</td>
              <td className="name">{s.name}</td>
              <td>{s.price.toLocaleString('en-IN')}</td>
              <td><Change value={s.change} /></td>
              <td className={s.changePercent >= 0 ? 'stock-up' : 'stock-down'}>
                {s.changePercent}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
