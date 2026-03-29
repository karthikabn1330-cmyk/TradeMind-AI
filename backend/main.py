from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import yfinance as yf
import pandas as pd
import numpy as np
import datetime
from sklearn.linear_model import LinearRegression

app = FastAPI()

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def calculate_rsi(series, period=14):
    delta = series.diff()
    gain = (delta.where(delta > 0, 0)).rolling(window=period).mean()
    loss = (-delta.where(delta < 0, 0)).rolling(window=period).mean()
    rs = gain / loss
    return 100 - (100 / (1 + rs))

@app.get("/analyze")
def analyze_stock(symbol: str):
    # Ensure it's an NSE stock if user just types the name
    if not symbol.endswith('.NS') and not symbol.endswith('.BO'):
        symbol = f"{symbol}.NS"
        
    stock = yf.Ticker(symbol)
    
    # Fetch 2 years of history to be safe for 200 DMA and regression
    hist = stock.history(period="2y")
    
    if hist.empty:
        raise HTTPException(status_code=404, detail="Stock data not found or invalid symbol.")
        
    hist['SMA_50'] = hist['Close'].rolling(window=50).mean()
    hist['SMA_200'] = hist['Close'].rolling(window=200).mean()
    hist['RSI_14'] = calculate_rsi(hist['Close'])
    
    # Today's data
    latest = hist.iloc[-1]
    prev_close = hist.iloc[-2]['Close']
    current_price = latest['Close']
    change_pct = ((current_price - prev_close) / prev_close) * 100
    
    sma50 = latest['SMA_50']
    sma200 = latest['SMA_200']
    rsi = latest['RSI_14']
    
    # Simple Technical AI rules
    signal = "HOLD"
    confidence = 50
    explanation = ""
    risk_level = "Medium"
    
    if rsi < 30:
        signal = "BUY"
        confidence = 85
        risk_level = "High"
        explanation = f"The RSI stands at {rsi:.2f}, indicating deeply oversold conditions. Historical patterns suggest a high probability of a bounce. "
    elif rsi > 70:
        signal = "SELL"
        confidence = 80
        risk_level = "Medium"
        explanation = f"The RSI stands at {rsi:.2f}, indicating deeply overbought conditions. The asset is stretched. "
    else:
        if sma50 > sma200:
            signal = "BUY"
            confidence = 70
            risk_level = "Low"
            explanation = "The stock is currently trading in a 'Golden Cross' configuration (50-day average above 200-day average), indicating long-term strength. "
        elif sma50 < sma200:
            signal = "SELL"
            confidence = 65
            risk_level = "Low"
            explanation = "The stock is in a structural downtrend (50-day average below 200-day average). Trend continues to show weakness. "
        else:
            signal = "HOLD"
            confidence = 50
            explanation = "Market is in consolidation. Await a breakout to confirm direction before committing capital. "
    
    # Add volume analysis
    if latest['Volume'] > hist['Volume'].mean() * 1.5:
        explanation += "Unusually high volume detected, giving strong conviction to this directional move."
        confidence += 5
        
    # Machine Learning Prediction (1W, 1M, 1Y)
    # Train a very simple Linear Regression on the last 300 days of closing prices to forecast trend
    df_pred = hist.dropna(subset=['Close']).tail(300)
    X = np.arange(len(df_pred)).reshape(-1, 1)
    y = df_pred['Close'].values
    
    model = LinearRegression()
    model.fit(X, y)
    
    # Calculate daily volatility for realistic "range" predictions
    daily_returns = hist['Close'].pct_change().dropna()
    volatility = daily_returns.std()
    
    current_idx = len(df_pred)
    pred_1w = model.predict([[current_idx + 7]])[0]
    pred_1m = model.predict([[current_idx + 30]])[0]
    pred_1y = model.predict([[current_idx + 365]])[0]
    
    # Add volatility bands to predictions based on time horizon
    def create_range(pred, days):
        margin = pred * volatility * np.sqrt(days) * 1.5
        return {
            "low": round(pred - margin, 2),
            "high": round(pred + margin, 2),
            "target": round(pred, 2)
        }
        
    predictions = {
        "1_week": create_range(pred_1w, 7),
        "1_month": create_range(pred_1m, 30),
        "1_year": create_range(pred_1y, 365)
    }

    return {
        "symbol": symbol.replace('.NS', ''),
        "companyName": stock.info.get('longName', symbol),
        "currentPrice": round(current_price, 2),
        "changePct": round(change_pct, 2),
        "volume": f"{latest['Volume']/1000000:.1f}M",
        "signal": signal,
        "confidence": min(100, int(confidence)),
        "risk": risk_level,
        "explanation": explanation,
        "technicals": {
            "rsi": round(rsi, 2),
            "sma50": round(sma50, 2),
            "sma200": round(sma200, 2)
        },
        "predictions": predictions
    }
