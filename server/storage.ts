import { 
  type Trader, 
  type Brokerage, 
  type AssetData,
  type StockData, 
  type NewsArticle, 
  type ChartData, 
  type Portfolio, 
  type TradingAgent,
  type QuantModel,
  type DashboardMetrics,
  type InsertTrader,
  type InsertBrokerage,
  type InsertNewsArticle
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Traders
  getTrader(id: string): Promise<Trader | undefined>;
  createTrader(trader: InsertTrader): Promise<Trader>;
  listTraders(): Promise<Trader[]>;
  updateTrader(id: string, trader: Partial<Trader>): Promise<Trader | undefined>;
  deleteTrader(id: string): Promise<boolean>;

  // Brokerages
  getBrokerage(id: string): Promise<Brokerage | undefined>;
  createBrokerage(brokerage: InsertBrokerage): Promise<Brokerage>;
  listBrokerages(): Promise<Brokerage[]>;

  // Market Data
  getStockData(symbol: string): Promise<AssetData | undefined>;
  listStockData(): Promise<AssetData[]>;
  updateStockData(symbol: string, data: AssetData): Promise<void>;

  // News
  getNewsArticle(id: string): Promise<NewsArticle | undefined>;
  createNewsArticle(article: InsertNewsArticle): Promise<NewsArticle>;
  listNews(limit?: number): Promise<NewsArticle[]>;
  getNewsBySymbol(symbol: string): Promise<NewsArticle[]>;

  // Charts
  getChartData(symbol: string, timeframe: string): Promise<ChartData | undefined>;
  updateChartData(data: ChartData): Promise<void>;

  // Portfolios
  getPortfolio(traderId: string): Promise<Portfolio | undefined>;
  updatePortfolio(portfolio: Portfolio): Promise<void>;

  // Dashboard Metrics
  getDashboardMetrics(): Promise<DashboardMetrics>;
}

export class MemStorage implements IStorage {
  private traders: Map<string, Trader> = new Map();
  private brokerages: Map<string, Brokerage> = new Map();
  private stockData: Map<string, AssetData> = new Map();
  private news: Map<string, NewsArticle> = new Map();
  private chartData: Map<string, ChartData> = new Map();
  private portfolios: Map<string, Portfolio> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize with comprehensive multi-asset trading data
    const sampleBrokerages: Brokerage[] = [
      {
        id: "1",
        name: "Interactive Brokers",
        type: "institutional",
        commissionRate: 0.005,
        marginRate: 1.5,
        minDeposit: 10000,
        tradersCount: 1250,
        totalVolume: 850000000,
        status: "active",
        features: ["API Trading", "Options", "Futures", "Forex", "Crypto"]
      },
      {
        id: "2", 
        name: "Binance",
        type: "crypto",
        commissionRate: 0.001,
        marginRate: 0.02,
        minDeposit: 0,
        tradersCount: 2850,
        totalVolume: 12500000000,
        status: "active",
        features: ["Perpetual Futures", "Spot Trading", "Margin Trading", "DeFi"]
      },
      {
        id: "3",
        name: "OANDA",
        type: "forex",
        commissionRate: 0,
        marginRate: 0.033,
        minDeposit: 0,
        tradersCount: 940,
        totalVolume: 2800000000,
        status: "active",
        features: ["Major Pairs", "Exotics", "CFDs", "MetaTrader"]
      }
    ];

    const sampleTraders: Trader[] = [
      {
        id: "1",
        name: "Alex Rodriguez",
        email: "alex@trader.com",
        brokerage: "Interactive Brokers",
        accountType: "professional",
        balance: 285000,
        pnl: 45250,
        winRate: 73.8,
        totalTrades: 412,
        status: "active",
        joinDate: "2023-01-15",
        lastActive: new Date().toISOString()
      },
      {
        id: "2",
        name: "Sarah Chen",
        email: "sarah@trader.com", 
        brokerage: "Binance",
        accountType: "professional",
        balance: 195000,
        pnl: 32150,
        winRate: 69.2,
        totalTrades: 287,
        status: "active",
        joinDate: "2023-03-22",
        lastActive: new Date(Date.now() - 300000).toISOString()
      },
      {
        id: "3",
        name: "Marcus Thompson",
        email: "marcus@trader.com",
        brokerage: "OANDA", 
        accountType: "individual",
        balance: 125000,
        pnl: 18750,
        winRate: 66.4,
        totalTrades: 156,
        status: "active",
        joinDate: "2023-06-10",
        lastActive: new Date(Date.now() - 600000).toISOString()
      }
    ];

    // Multi-asset data including crypto perps, forex, stocks, and options
    const sampleAssets: AssetData[] = [
      // Crypto Perpetual Futures
      {
        symbol: "BTCUSDT",
        name: "Bitcoin Perpetual",
        assetType: "crypto-perp",
        price: 43250.80,
        change: 1420.50,
        changePercent: 3.39,
        volume: 2850000000,
        fundingRate: 0.0001,
        openInterest: 12500000000,
        markPrice: 43251.20,
        indexPrice: 43248.90,
        lastUpdated: new Date().toISOString()
      },
      {
        symbol: "ETHUSDT",
        name: "Ethereum Perpetual",
        assetType: "crypto-perp",
        price: 2650.45,
        change: -75.30,
        changePercent: -2.76,
        volume: 1650000000,
        fundingRate: -0.0005,
        openInterest: 8200000000,
        markPrice: 2650.78,
        indexPrice: 2649.12,
        lastUpdated: new Date().toISOString()
      },
      // Forex Pairs
      {
        symbol: "EURUSD",
        name: "Euro/US Dollar",
        assetType: "forex",
        price: 1.0845,
        change: 0.0025,
        changePercent: 0.23,
        volume: 850000000,
        baseCurrency: "EUR",
        quoteCurrency: "USD",
        spread: 0.0001,
        lastUpdated: new Date().toISOString()
      },
      {
        symbol: "GBPJPY",
        name: "British Pound/Japanese Yen",
        assetType: "forex",
        price: 187.42,
        change: -1.25,
        changePercent: -0.66,
        volume: 420000000,
        baseCurrency: "GBP",
        quoteCurrency: "JPY",
        spread: 0.02,
        lastUpdated: new Date().toISOString()
      },
      // Stocks
      {
        symbol: "AAPL",
        name: "Apple Inc.",
        assetType: "stock",
        price: 195.85,
        change: 2.45,
        changePercent: 1.27,
        volume: 45250000,
        marketCap: 3050000000000,
        high52Week: 199.62,
        low52Week: 164.08,
        pe: 31.2,
        dividend: 0.96,
        sector: "Technology",
        lastUpdated: new Date().toISOString()
      },
      {
        symbol: "TSLA",
        name: "Tesla, Inc.",
        assetType: "stock",
        price: 248.50,
        change: -5.25,
        changePercent: -2.07,
        volume: 38500000,
        marketCap: 790000000000,
        high52Week: 299.29,
        low52Week: 138.80,
        pe: 45.8,
        sector: "Consumer Discretionary",
        lastUpdated: new Date().toISOString()
      },
      // Options
      {
        symbol: "AAPL250131C00200000",
        name: "AAPL Call $200 Jan 31",
        assetType: "option",
        price: 2.85,
        change: 0.15,
        changePercent: 5.56,
        volume: 1250,
        underlyingAsset: "AAPL",
        strikePrice: 200,
        expirationDate: "2025-01-31",
        optionType: "call",
        impliedVolatility: 28.5,
        delta: 0.65,
        gamma: 0.012,
        theta: -0.08,
        vega: 0.45,
        lastUpdated: new Date().toISOString()
      }
    ];

    // International news with sentiment analysis
    const sampleNews: NewsArticle[] = [
      {
        id: "1",
        title: "Fed Signals Potential Rate Cut as Inflation Cools",
        summary: "Federal Reserve officials hint at dovish policy shift amid declining inflation data, boosting market sentiment across asset classes",
        source: "Reuters",
        publishedAt: new Date(Date.now() - 300000).toISOString(),
        url: "https://reuters.com/fed-rate-cut-signals",
        sentiment: "bullish",
        sentimentScore: 0.7,
        impact: "high",
        relatedSymbols: ["SPY", "EURUSD", "BTCUSDT"],
        category: "central-bank",
        region: "us",
        tags: ["monetary-policy", "inflation", "fed", "dovish"]
      },
      {
        id: "2",
        title: "China Announces New Crypto Mining Regulations",
        summary: "Beijing introduces comprehensive framework for regulated cryptocurrency mining operations, providing clarity for institutional investors",
        source: "Xinhua",
        publishedAt: new Date(Date.now() - 900000).toISOString(),
        url: "https://xinhua.com/crypto-mining-regulations",
        sentiment: "neutral",
        sentimentScore: 0.1,
        impact: "medium",
        relatedSymbols: ["BTCUSDT", "ETHUSDT"],
        category: "regulatory",
        region: "asia",
        tags: ["crypto", "regulation", "china", "mining"]
      },
      {
        id: "3",
        title: "Tesla Q4 Deliveries Beat Estimates by 12%",
        summary: "Electric vehicle giant reports record quarterly deliveries exceeding analyst expectations, driving options activity surge",
        source: "Bloomberg",
        publishedAt: new Date(Date.now() - 1200000).toISOString(),
        url: "https://bloomberg.com/tesla-q4-deliveries",
        sentiment: "bullish",
        sentimentScore: 0.8,
        impact: "high",
        relatedSymbols: ["TSLA"],
        category: "earnings",
        region: "us",
        tags: ["earnings", "ev", "deliveries", "beat-estimates"]
      },
      {
        id: "4",
        title: "ECB Maintains Hawkish Stance Despite Economic Slowdown",
        summary: "European Central Bank officials emphasize continued commitment to fighting inflation despite mounting recession fears",
        source: "Financial Times",
        publishedAt: new Date(Date.now() - 1800000).toISOString(),
        url: "https://ft.com/ecb-hawkish-stance",
        sentiment: "bearish",
        sentimentScore: -0.4,
        impact: "medium",
        relatedSymbols: ["EURUSD", "GBPEUR"],
        category: "central-bank",
        region: "europe",
        tags: ["ecb", "inflation", "hawkish", "recession"]
      },
      {
        id: "5",
        title: "Bank of Japan Intervenes in Forex Market",
        summary: "BOJ conducts surprise currency intervention to strengthen yen amid concerns over rapid depreciation against major currencies",
        source: "Nikkei",
        publishedAt: new Date(Date.now() - 2400000).toISOString(),
        url: "https://nikkei.com/boj-intervention",
        sentiment: "neutral",
        sentimentScore: 0.2,
        impact: "high",
        relatedSymbols: ["USDJPY", "GBPJPY", "EURJPY"],
        category: "central-bank",
        region: "asia",
        tags: ["boj", "intervention", "yen", "currency"]
      }
    ];

    sampleBrokerages.forEach(b => this.brokerages.set(b.id, b));
    sampleTraders.forEach(t => this.traders.set(t.id, t));
    sampleAssets.forEach(s => this.stockData.set(s.symbol, s));
    sampleNews.forEach(n => this.news.set(n.id, n));
  }

  // Traders
  async getTrader(id: string): Promise<Trader | undefined> {
    return this.traders.get(id);
  }

  async createTrader(trader: InsertTrader): Promise<Trader> {
    const id = randomUUID();
    const newTrader: Trader = { ...trader, id };
    this.traders.set(id, newTrader);
    return newTrader;
  }

  async listTraders(): Promise<Trader[]> {
    return Array.from(this.traders.values());
  }

  async updateTrader(id: string, updates: Partial<Trader>): Promise<Trader | undefined> {
    const trader = this.traders.get(id);
    if (!trader) return undefined;
    const updated = { ...trader, ...updates };
    this.traders.set(id, updated);
    return updated;
  }

  async deleteTrader(id: string): Promise<boolean> {
    return this.traders.delete(id);
  }

  // Brokerages
  async getBrokerage(id: string): Promise<Brokerage | undefined> {
    return this.brokerages.get(id);
  }

  async createBrokerage(brokerage: InsertBrokerage): Promise<Brokerage> {
    const id = randomUUID();
    const newBrokerage: Brokerage = { ...brokerage, id };
    this.brokerages.set(id, newBrokerage);
    return newBrokerage;
  }

  async listBrokerages(): Promise<Brokerage[]> {
    return Array.from(this.brokerages.values());
  }

  // Market Data
  async getStockData(symbol: string): Promise<AssetData | undefined> {
    return this.stockData.get(symbol);
  }

  async listStockData(): Promise<AssetData[]> {
    return Array.from(this.stockData.values());
  }

  async updateStockData(symbol: string, data: AssetData): Promise<void> {
    this.stockData.set(symbol, data);
  }

  // News
  async getNewsArticle(id: string): Promise<NewsArticle | undefined> {
    return this.news.get(id);
  }

  async createNewsArticle(article: InsertNewsArticle): Promise<NewsArticle> {
    const id = randomUUID();
    const newArticle: NewsArticle = { ...article, id };
    this.news.set(id, newArticle);
    return newArticle;
  }

  async listNews(limit = 50): Promise<NewsArticle[]> {
    return Array.from(this.news.values()).slice(0, limit);
  }

  async getNewsBySymbol(symbol: string): Promise<NewsArticle[]> {
    return Array.from(this.news.values())
      .filter(article => article.relatedSymbols.includes(symbol));
  }

  // Charts
  async getChartData(symbol: string, timeframe: string): Promise<ChartData | undefined> {
    return this.chartData.get(`${symbol}-${timeframe}`);
  }

  async updateChartData(data: ChartData): Promise<void> {
    this.chartData.set(`${data.symbol}-${data.timeframe}`, data);
  }

  // Portfolios
  async getPortfolio(traderId: string): Promise<Portfolio | undefined> {
    return this.portfolios.get(traderId);
  }

  async updatePortfolio(portfolio: Portfolio): Promise<void> {
    this.portfolios.set(portfolio.traderId, portfolio);
  }

  // Dashboard Metrics
  async getDashboardMetrics(): Promise<DashboardMetrics> {
    const traders = await this.listTraders();
    const assets = await this.listStockData();
    
    return {
      totalTraders: traders.length,
      activeTraders: traders.filter(t => t.status === 'active').length,
      activeAgents: 3, // Crypto Momentum Master, Forex Carry Trader, Options Gamma Scalper
      totalVolume: assets.reduce((sum, s) => sum + s.volume, 0),
      totalPnL: traders.reduce((sum, t) => sum + t.pnl, 0),
      avgWinRate: traders.reduce((sum, t) => sum + t.winRate, 0) / traders.length,
      topPerformers: traders
        .sort((a, b) => b.pnl - a.pnl)
        .slice(0, 3)
        .map(t => t.name),
      topAgents: ["Crypto Momentum Master", "Forex Carry Trader", "Options Gamma Scalper"],
      marketStatus: "open",
      riskMetrics: {
        portfolioVaR: -28450,
        totalExposure: 1850000,
        leverageRatio: 2.3,
        betaToMarket: 1.15
      },
      lastUpdated: new Date().toISOString()
    };
  }
}

export const storage = new MemStorage();
