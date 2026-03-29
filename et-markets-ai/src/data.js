export const STOCKS = [
  {
    symbol: "RELIANCE",
    company: "Reliance Industries Ltd.",
    price: 2845.30,
    change: 1.45,
    volume: "8.4M",
    dividend: 0.35,
    peRatio: 28.5,
    recommended: true,
    signal: "Divergence Breakout",
    confidence: 88,
    risk: "Medium",
    analysis: "AI detected a strong bullish divergence on the 4H timeframe. Despite broader market weakness, institutional block buying increased by 14% over the last 24 hours. The management's latest filing suggests a faster-than-expected 5G monetization. Historical backtest of this exact setup yields an 82% win rate for a 5-8% short-term upswing."
  },
  {
    symbol: "TCS",
    company: "Tata Consultancy Services",
    price: 3950.00,
    change: -2.10,
    volume: "3.2M",
    dividend: 2.10,
    peRatio: 29.8,
    recommended: false,
    signal: "Management Tone Shift",
    confidence: 76,
    risk: "High",
    analysis: "Our NLP engine processed the Q3 transcript and found a 22% increase in cautious keywords regarding 'US client spending'. Technicals show a double-top formation. Probability of short-term downside is high. Consider hedging long positions or looking for lower support entries."
  },
  {
    symbol: "ZOMATO",
    company: "Zomato Ltd.",
    price: 165.20,
    change: 4.80,
    volume: "45.1M",
    dividend: 0.00,
    peRatio: 95.2,
    recommended: true,
    signal: "Volume Anomaly",
    confidence: 94,
    risk: "High",
    analysis: "Insider filing analysis and real-time order books show unusual institutional accumulation. The 'Cup and Handle' pattern detected yesterday has broken out. Momentum indicators (RSI 68) suggest room to run before overbought levels. Perfect actionable setup for a swing trade."
  },
  {
    symbol: "HDFCBANK",
    company: "HDFC Bank Ltd.",
    price: 1420.50,
    change: -0.30,
    volume: "12.8M",
    dividend: 1.35,
    peRatio: 16.2,
    recommended: false,
    signal: "Neutral",
    confidence: 50,
    risk: "Low",
    analysis: "Consolidating within a tight range of 1410-1440. No significant management filings or macro catalysts detected in the last 48 hours. Suggest adding to watchlist until a decisive breakout occurs on either side."
  },
  {
    symbol: "IRFC",
    company: "Indian Railway Finance",
    price: 148.90,
    change: 8.50,
    volume: "89.3M",
    dividend: 4.50,
    peRatio: 14.8,
    recommended: true,
    signal: "Macro Catalyst",
    confidence: 91,
    risk: "Medium",
    analysis: "Railway ministry recent infrastructure announcements correlate highly with previous IRFC 15%+ multi-day rallies. NLP analysis on govt tender pages indicates increased allocations. Technical chart points to a 'Flag' continuation pattern. Strong buy signal with high volume support."
  },
  {
    symbol: "ITC",
    company: "ITC Limited",
    price: 435.60,
    change: 0.50,
    volume: "15.4M",
    dividend: 3.80,
    peRatio: 25.1,
    recommended: true,
    signal: "Support Bounce",
    confidence: 82,
    risk: "Low",
    analysis: "Strong buying observed at the 200-day moving average. High dividend yield provides a margin of safety. Management commentary remains stable regarding core businesses."
  }
];

// Helper to generate fake chart data
export const generateChartData = (startPrice, volatility, trend) => {
  const data = [];
  let currentPrice = startPrice;
  const now = new Date();
  for(let i = 30; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    
    // random walk
    const change = (Math.random() - 0.5) * volatility + trend;
    currentPrice = currentPrice + change;
    
    data.push({
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: currentPrice
    });
  }
  return data;
};

// Dynamic Generator for simulated backend searches
export const generateDynamicStock = (symbolStr) => {
  const symbol = symbolStr.toUpperCase();
  const price = Math.random() * 2000 + 50;
  const confidence = Math.floor(Math.random() * 40) + 50; // 50 to 90
  const isPositive = Math.random() > 0.5;
  const change = (Math.random() * 5 * (isPositive ? 1 : -1));
  const signals = ["Trend Reversal", "Volume Spike", "Moving Average Crossover", "Sentiment Shift", "Regulatory Catalyst"];
  const risks = ["Low", "Medium", "High"];
  
  return {
    symbol,
    company: `${symbol} (Simulated Backend)`,
    price,
    change: Number(change.toFixed(2)),
    volume: (Math.random() * 10 + 1).toFixed(1) + "M",
    dividend: Number((Math.random() * 3).toFixed(2)),
    peRatio: Number((Math.random() * 40 + 10).toFixed(1)),
    recommended: confidence > 75 && isPositive,
    signal: signals[Math.floor(Math.random() * signals.length)],
    confidence,
    risk: risks[Math.floor(Math.random() * risks.length)],
    analysis: `Our deep learning pipeline simulated an analysis for ${symbol}. The AI detected varying order book liquidity alongside semantic shifts in recent news articles mentioning ${symbol}. With a confidence score of ${confidence}%, the short-term directional movement indicates a ${isPositive ? 'bullish' : 'bearish'} setup. High uncertainty remains pending upcoming macroeconomic data points.`
  };
};
