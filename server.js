const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const path = require('path');
const nifty = require('./src/data/nifty50');

const app = express();
app.use(cors());
app.use(express.json());

const buildYahoo = (symbols) => `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${encodeURIComponent(symbols)}`;

async function fetchQuotes(symbols) {
  const url = buildYahoo(symbols);
  const res = await fetch(url, { headers: { 'User-Agent': 'node.js' } });
  const j = await res.json();
  return (j.quoteResponse && j.quoteResponse.result) || [];
}

app.get('/api/top-movers', async (req, res) => {
  try {
    const symbols = nifty.map(s => s + '.NS').join(',');
    const results = await fetchQuotes(symbols);
    const mapped = results.map(r => ({
      symbol: r.symbol.replace('.NS',''),
      name: r.shortName || r.longName || r.symbol,
      price: r.regularMarketPrice || 0,
      change: r.regularMarketChange || 0,
      changePercent: r.regularMarketChangePercent ? Number(r.regularMarketChangePercent.toFixed(2)) : 0
    }));

    const sortedDesc = [...mapped].sort((a,b) => b.changePercent - a.changePercent);
    const sortedAsc = [...mapped].sort((a,b) => a.changePercent - b.changePercent);

    res.json({ gainers: sortedDesc.slice(0,10), losers: sortedAsc.slice(0,10) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'failed' });
  }
});

app.get('/api/quote', async (req, res) => {
  const symbols = req.query.symbols;
  if (!symbols) return res.status(400).json({ error: 'missing symbols' });
  try {
    const results = await fetchQuotes(symbols);
    const mapped = results.map(r => ({
      symbol: r.symbol.replace('.NS',''),
      price: r.regularMarketPrice || 0,
      change: r.regularMarketChange || 0,
      changePercent: r.regularMarketChangePercent ? Number(r.regularMarketChangePercent.toFixed(2)) : 0
    }));
    res.json(mapped);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'failed' });
  }
});

app.use(express.static(path.join(__dirname, 'dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log('API server listening on', PORT));
