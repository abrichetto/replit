import { 
  type Trader, 
  type Brokerage, 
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
  getStockData(symbol: string): Promise<StockData | undefined>;
  listStockData(): Promise<StockData[]>;
  updateStockData(symbol: string, data: StockData): Promise<void>;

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
  private stockData: Map<string, StockData> = new Map();
  private news: Map<string, NewsArticle> = new Map();
  private chartData: Map<string, ChartData> = new Map();
  private portfolios: Map<string, Portfolio> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize with sample data for trading dashboard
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
        features: ["API Trading", "Options", "Futures", "Forex"]
      },
      {
        id: "2", 
        name: "TD Ameritrade",
        type: "retail",
        commissionRate: 0,
        marginRate: 8.5,
        minDeposit: 0,
        tradersCount: 845,
        totalVolume: 425000000,
        status: "active",
        features: ["Commission-free Stocks", "ETFs", "Research Tools"]
      }
    ];

    const sampleTraders: Trader[] = [
      {
        id: "1",
        name: "Alex Rodriguez",
        email: "alex@trader.com",
        brokerage: "Interactive Brokers",
        accountType: "professional",
        balance: 125000,
        pnl: 15250,
        winRate: 68.5,
        totalTrades: 245,
        status: "active",
        joinDate: "2023-01-15",
        lastActive: new Date().toISOString()
      },
      {
        id: "2",
        name: "Sarah Chen",
        email: "sarah@trader.com", 
        brokerage: "TD Ameritrade",
        accountType: "individual",
        balance: 85000,
        pnl: 8750,
        winRate: 72.3,
        totalTrades: 156,
        status: "active",
        joinDate: "2023-03-22",
        lastActive: new Date(Date.now() - 300000).toISOString()
      }
    ];

    const sampleStocks: StockData[] = [
      {
        symbol: "AAPL",
        name: "Apple Inc.",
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
      }
    ];

    sampleBrokerages.forEach(b => this.brokerages.set(b.id, b));
    sampleTraders.forEach(t => this.traders.set(t.id, t));
    sampleStocks.forEach(s => this.stockData.set(s.symbol, s));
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
  async getStockData(symbol: string): Promise<StockData | undefined> {
    return this.stockData.get(symbol);
  }

  async listStockData(): Promise<StockData[]> {
    return Array.from(this.stockData.values());
  }

  async updateStockData(symbol: string, data: StockData): Promise<void> {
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
    const stocks = await this.listStockData();
    
    return {
      totalTraders: traders.length,
      activeTraders: traders.filter(t => t.status === 'active').length,
      activeAgents: 2, // Mock data - would be calculated from agents
      totalVolume: stocks.reduce((sum, s) => sum + s.volume, 0),
      totalPnL: traders.reduce((sum, t) => sum + t.pnl, 0),
      avgWinRate: traders.reduce((sum, t) => sum + t.winRate, 0) / traders.length,
      topPerformers: traders
        .sort((a, b) => b.pnl - a.pnl)
        .slice(0, 3)
        .map(t => t.name),
      topAgents: ["Momentum Master", "Mean Reversion Pro"],
      marketStatus: "open",
      riskMetrics: {
        portfolioVaR: -12450,
        totalExposure: 850000,
        leverageRatio: 2.3,
        betaToMarket: 1.15
      },
      lastUpdated: new Date().toISOString()
    };
  }
}

export const storage = new MemStorage();
