import { z } from "zod";

// Trading Data Types
export const traderSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  brokerage: z.string(),
  accountType: z.enum(['individual', 'professional', 'institutional']),
  balance: z.number(),
  pnl: z.number(),
  winRate: z.number(),
  totalTrades: z.number(),
  status: z.enum(['active', 'inactive', 'suspended']),
  joinDate: z.string(),
  lastActive: z.string(),
});

export const brokerageSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(['retail', 'institutional', 'crypto', 'forex']),
  commissionRate: z.number(),
  marginRate: z.number(),
  minDeposit: z.number(),
  tradersCount: z.number(),
  totalVolume: z.number(),
  status: z.enum(['active', 'maintenance', 'suspended']),
  features: z.array(z.string()),
});

export const assetDataSchema = z.object({
  symbol: z.string(),
  name: z.string(),
  assetType: z.enum(['stock', 'crypto-perp', 'forex', 'option']),
  price: z.number(),
  change: z.number(),
  changePercent: z.number(),
  volume: z.number(),
  
  // Stock-specific fields
  marketCap: z.number().optional(),
  high52Week: z.number().optional(),
  low52Week: z.number().optional(),
  pe: z.number().optional(),
  dividend: z.number().optional(),
  sector: z.string().optional(),
  
  // Crypto perpetual futures specific
  fundingRate: z.number().optional(),
  openInterest: z.number().optional(),
  markPrice: z.number().optional(),
  indexPrice: z.number().optional(),
  
  // Forex specific
  baseCurrency: z.string().optional(),
  quoteCurrency: z.string().optional(),
  spread: z.number().optional(),
  
  // Options specific
  underlyingAsset: z.string().optional(),
  strikePrice: z.number().optional(),
  expirationDate: z.string().optional(),
  optionType: z.enum(['call', 'put']).optional(),
  impliedVolatility: z.number().optional(),
  delta: z.number().optional(),
  gamma: z.number().optional(),
  theta: z.number().optional(),
  vega: z.number().optional(),
  
  lastUpdated: z.string(),
});

export const newsArticleSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  source: z.string(),
  publishedAt: z.string(),
  url: z.string(),
  sentiment: z.enum(['bullish', 'neutral', 'bearish']),
  sentimentScore: z.number(), // -1 to 1 scale
  impact: z.enum(['high', 'medium', 'low']),
  relatedSymbols: z.array(z.string()),
  category: z.enum(['earnings', 'merger', 'regulatory', 'market', 'economic', 'geopolitical', 'central-bank']),
  region: z.enum(['global', 'us', 'europe', 'asia', 'crypto']),
  tags: z.array(z.string()),
});

export const chartDataSchema = z.object({
  symbol: z.string(),
  timeframe: z.enum(['1m', '5m', '15m', '1h', '4h', '1d', '1w', '1M']),
  data: z.array(z.object({
    timestamp: z.string(),
    open: z.number(),
    high: z.number(),
    low: z.number(),
    close: z.number(),
    volume: z.number(),
  })),
});

export const portfolioSchema = z.object({
  id: z.string(),
  traderId: z.string(),
  totalValue: z.number(),
  cashBalance: z.number(),
  dayChange: z.number(),
  dayChangePercent: z.number(),
  positions: z.array(z.object({
    symbol: z.string(),
    quantity: z.number(),
    avgPrice: z.number(),
    currentPrice: z.number(),
    marketValue: z.number(),
    unrealizedPnL: z.number(),
    unrealizedPnLPercent: z.number(),
  })),
  lastUpdated: z.string(),
});

export const tradingAgentSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(['momentum', 'mean-reversion', 'arbitrage', 'news-sentiment', 'risk-management']),
  status: z.enum(['active', 'paused', 'learning', 'disabled']),
  strategy: z.string(),
  performance: z.object({
    totalPnL: z.number(),
    winRate: z.number(),
    sharpeRatio: z.number(),
    maxDrawdown: z.number(),
    tradesExecuted: z.number(),
  }),
  riskParameters: z.object({
    maxPositionSize: z.number(),
    stopLoss: z.number(),
    takeProfitRatio: z.number(),
    maxDailyLoss: z.number(),
  }),
  assignedCapital: z.number(),
  lastAction: z.string(),
  createdAt: z.string(),
  lastUpdated: z.string(),
});

export const quantModelSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum(['price-prediction', 'volatility', 'correlation', 'sentiment', 'risk']),
  accuracy: z.number(),
  confidence: z.number(),
  lastPrediction: z.object({
    symbol: z.string(),
    prediction: z.number(),
    timeframe: z.string(),
    confidence: z.number(),
    timestamp: z.string(),
  }),
  performance: z.object({
    accuracy7d: z.number(),
    accuracy30d: z.number(),
    mse: z.number(),
    r2Score: z.number(),
  }),
  status: z.enum(['training', 'active', 'calibrating', 'deprecated']),
  lastTraining: z.string(),
});

export const dashboardMetricsSchema = z.object({
  totalTraders: z.number(),
  activeTraders: z.number(),
  activeAgents: z.number(),
  totalVolume: z.number(),
  totalPnL: z.number(),
  avgWinRate: z.number(),
  topPerformers: z.array(z.string()),
  topAgents: z.array(z.string()),
  marketStatus: z.enum(['open', 'closed', 'pre-market', 'after-hours']),
  riskMetrics: z.object({
    portfolioVaR: z.number(),
    totalExposure: z.number(),
    leverageRatio: z.number(),
    betaToMarket: z.number(),
  }),
  lastUpdated: z.string(),
});

// Type exports for Trading Data
export type Trader = z.infer<typeof traderSchema>;
export type Brokerage = z.infer<typeof brokerageSchema>;
export type AssetData = z.infer<typeof assetDataSchema>;
export type StockData = AssetData; // Legacy compatibility
export type NewsArticle = z.infer<typeof newsArticleSchema>;
export type ChartData = z.infer<typeof chartDataSchema>;
export type Portfolio = z.infer<typeof portfolioSchema>;
export type TradingAgent = z.infer<typeof tradingAgentSchema>;
export type QuantModel = z.infer<typeof quantModelSchema>;
export type DashboardMetrics = z.infer<typeof dashboardMetricsSchema>;

// Insert schemas for creation
export const insertTraderSchema = traderSchema.omit({ id: true });
export const insertBrokerageSchema = brokerageSchema.omit({ id: true });
export const insertNewsArticleSchema = newsArticleSchema.omit({ id: true });

export type InsertTrader = z.infer<typeof insertTraderSchema>;
export type InsertBrokerage = z.infer<typeof insertBrokerageSchema>;
export type InsertNewsArticle = z.infer<typeof insertNewsArticleSchema>;
