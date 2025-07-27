import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  TrendingDown, 
  Brain, 
  BarChart3, 
  Users, 
  DollarSign, 
  Activity,
  Bot,
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  Play,
  Pause,
  Bitcoin,
  Globe,
  Building,
  Target,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Newspaper,
  TrendingUpIcon
} from "lucide-react";
import type { DashboardMetrics, Trader, AssetData, TradingAgent, NewsArticle } from "@shared/schema";

export default function Home() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1d");
  const [selectedAssetType, setSelectedAssetType] = useState("all");

  // Fetch dashboard metrics
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
  });

  // Fetch traders
  const { data: traders, isLoading: tradersLoading } = useQuery({
    queryKey: ["/api/traders"],
  });

  // Fetch assets (formerly stocks)
  const { data: assets, isLoading: assetsLoading } = useQuery({
    queryKey: ["/api/stocks"], // Keep same endpoint for compatibility
  });

  // Mock comprehensive asset data for all your trading markets
  const mockAssets: AssetData[] = [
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
    // Forex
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

  // Mock news with international coverage and sentiment analysis
  const mockNews: NewsArticle[] = [
    {
      id: "1",
      title: "Fed Signals Potential Rate Cut as Inflation Cools",
      summary: "Federal Reserve officials hint at dovish policy shift amid declining inflation data",
      source: "Reuters",
      publishedAt: new Date(Date.now() - 300000).toISOString(),
      url: "#",
      sentiment: "bullish",
      sentimentScore: 0.7,
      impact: "high",
      relatedSymbols: ["SPY", "EURUSD", "BTCUSDT"],
      category: "central-bank",
      region: "us",
      tags: ["monetary-policy", "inflation", "fed"]
    },
    {
      id: "2",
      title: "China Announces New Crypto Mining Regulations",
      summary: "Beijing introduces framework for regulated cryptocurrency mining operations",
      source: "Xinhua",
      publishedAt: new Date(Date.now() - 900000).toISOString(),
      url: "#",
      sentiment: "neutral",
      sentimentScore: 0.1,
      impact: "medium",
      relatedSymbols: ["BTCUSDT", "ETHUSDT"],
      category: "regulatory",
      region: "asia",
      tags: ["crypto", "regulation", "china"]
    },
    {
      id: "3",
      title: "Tesla Q4 Deliveries Beat Estimates",
      summary: "Electric vehicle giant reports record quarterly deliveries exceeding analyst expectations",
      source: "Bloomberg",
      publishedAt: new Date(Date.now() - 1200000).toISOString(),
      url: "#",
      sentiment: "bullish",
      sentimentScore: 0.8,
      impact: "high",
      relatedSymbols: ["TSLA"],
      category: "earnings",
      region: "us",
      tags: ["earnings", "ev", "deliveries"]
    }
  ];

  // Enhanced trading agents with multi-asset capabilities
  const mockAgents: TradingAgent[] = [
    {
      id: "1",
      name: "Crypto Momentum Master",
      type: "momentum",
      status: "active",
      strategy: "Multi-timeframe momentum in BTC/ETH perps with dynamic funding rate arbitrage",
      performance: {
        totalPnL: 85420.75,
        winRate: 74.2,
        sharpeRatio: 2.15,
        maxDrawdown: -6.8,
        tradesExecuted: 342
      },
      riskParameters: {
        maxPositionSize: 50000,
        stopLoss: 1.5,
        takeProfitRatio: 3.0,
        maxDailyLoss: 2500
      },
      assignedCapital: 250000,
      lastAction: "Long BTCUSDT 0.5 BTC @ $43,251",
      createdAt: "2024-01-15T10:00:00Z",
      lastUpdated: new Date().toISOString()
    },
    {
      id: "2", 
      name: "Forex Carry Trader",
      type: "arbitrage",
      status: "active",
      strategy: "Interest rate differentials and correlation analysis across major currency pairs",
      performance: {
        totalPnL: 42180.30,
        winRate: 68.9,
        sharpeRatio: 1.85,
        maxDrawdown: -4.2,
        tradesExecuted: 189
      },
      riskParameters: {
        maxPositionSize: 100000,
        stopLoss: 0.8,
        takeProfitRatio: 2.0,
        maxDailyLoss: 1500
      },
      assignedCapital: 200000,
      lastAction: "Short GBPJPY 50k @ 187.42",
      createdAt: "2024-01-20T14:30:00Z",
      lastUpdated: new Date(Date.now() - 300000).toISOString()
    },
    {
      id: "3",
      name: "Options Gamma Scalper",
      type: "mean-reversion",
      status: "learning",
      strategy: "Delta-neutral gamma scalping on high-volume tech options with IV rank filtering",
      performance: {
        totalPnL: 28750.60,
        winRate: 71.5,
        sharpeRatio: 1.62,
        maxDrawdown: -8.9,
        tradesExecuted: 156
      },
      riskParameters: {
        maxPositionSize: 25000,
        stopLoss: 2.0,
        takeProfitRatio: 1.5,
        maxDailyLoss: 1000
      },
      assignedCapital: 150000,
      lastAction: "Closed AAPL iron condor +$450",
      createdAt: "2024-01-25T09:15:00Z",
      lastUpdated: new Date(Date.now() - 600000).toISOString()
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const formatPrice = (price: number, assetType: string) => {
    if (assetType === 'forex') return price.toFixed(5);
    if (assetType === 'crypto-perp') return price.toLocaleString('en-US', { minimumFractionDigits: 2 });
    return price.toFixed(2);
  };

  const getAssetIcon = (assetType: string) => {
    switch (assetType) {
      case 'crypto-perp': return <Bitcoin className="h-4 w-4" />;
      case 'forex': return <Globe className="h-4 w-4" />;
      case 'stock': return <Building className="h-4 w-4" />;
      case 'option': return <Target className="h-4 w-4" />;
      default: return <BarChart3 className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'paused': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'learning': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-3 w-3" />;
      case 'paused': return <Pause className="h-3 w-3" />;
      case 'learning': return <Clock className="h-3 w-3" />;
      default: return <AlertTriangle className="h-3 w-3" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish': return 'text-green-400';
      case 'bearish': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const filteredAssets = selectedAssetType === 'all' 
    ? mockAssets 
    : mockAssets.filter(asset => asset.assetType === selectedAssetType);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-sm border-b border-slate-800 px-6 py-3 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Brain className="h-7 w-7 text-green-400" />
            <h1 className="text-lg font-bold text-white">Agentic Quant</h1>
            <Badge className="bg-green-500/20 text-green-400 border-green-500/50 text-xs">
              <Activity className="h-2.5 w-2.5 mr-1" />
              Live
            </Badge>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="outline" className="text-green-400 border-green-500/50 text-xs">
              Markets Open
            </Badge>
            <Button variant="outline" size="sm" className="border-slate-700 text-slate-300">
              <Settings className="h-3 w-3 mr-1" />
              Config
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-4 space-y-4">
        {/* Compact Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          <Card className="bg-slate-900/50 border-slate-800 compact">
            <CardContent className="p-3">
              <div className="text-xs text-slate-400 mb-1">Total P&L</div>
              <div className="text-lg font-bold neon-green">
                {metrics ? formatCurrency(metrics.totalPnL) : formatCurrency(156351)}
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-slate-900/50 border-slate-800 compact">
            <CardContent className="p-3">
              <div className="text-xs text-slate-400 mb-1">Active Agents</div>
              <div className="text-lg font-bold text-blue-400">
                {metrics?.activeAgents || mockAgents.filter(a => a.status === 'active').length}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 compact">
            <CardContent className="p-3">
              <div className="text-xs text-slate-400 mb-1">Win Rate</div>
              <div className="text-lg font-bold text-purple-400">
                {metrics?.avgWinRate ? `${metrics.avgWinRate.toFixed(1)}%` : "71.5%"}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 compact">
            <CardContent className="p-3">
              <div className="text-xs text-slate-400 mb-1">24h Volume</div>
              <div className="text-lg font-bold text-orange-400">
                {formatCurrency(5850000000)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 compact">
            <CardContent className="p-3">
              <div className="text-xs text-slate-400 mb-1">Portfolio VaR</div>
              <div className="text-lg font-bold text-red-400">
                -$28.4k
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 compact">
            <CardContent className="p-3">
              <div className="text-xs text-slate-400 mb-1">Leverage</div>
              <div className="text-lg font-bold text-yellow-400">
                2.3x
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 compact">
            <CardContent className="p-3">
              <div className="text-xs text-slate-400 mb-1">Sharpe Ratio</div>
              <div className="text-lg font-bold text-cyan-400">
                1.87
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800 compact">
            <CardContent className="p-3">
              <div className="text-xs text-slate-400 mb-1">Beta</div>
              <div className="text-lg font-bold text-indigo-400">
                1.15
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Trading Agents - Compact Version */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center">
                  <Bot className="h-4 w-4 mr-2 text-blue-400" />
                  Trading Agents
                  <Badge className="ml-2 bg-blue-500/20 text-blue-400 text-xs">
                    {mockAgents.filter(a => a.status === 'active').length} Active
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockAgents.map((agent) => (
                  <div key={agent.id} className="border border-slate-800 rounded-lg p-3 bg-slate-800/30">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-sm text-white">{agent.name}</h3>
                        <Badge className={`${getStatusColor(agent.status)} text-xs border`}>
                          {getStatusIcon(agent.status)}
                          <span className="ml-1 capitalize">{agent.status}</span>
                        </Badge>
                      </div>
                      <div className="flex space-x-1">
                        <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                          <Settings className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                          {agent.status === 'active' ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-2 text-xs">
                      <div>
                        <div className="text-slate-500">P&L</div>
                        <div className={`font-semibold ${agent.performance.totalPnL >= 0 ? 'neon-green' : 'neon-red'}`}>
                          {formatCurrency(agent.performance.totalPnL)}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-500">Win Rate</div>
                        <div className="font-semibold text-white">{agent.performance.winRate}%</div>
                      </div>
                      <div>
                        <div className="text-slate-500">Sharpe</div>
                        <div className="font-semibold text-white">{agent.performance.sharpeRatio}</div>
                      </div>
                      <div>
                        <div className="text-slate-500">Trades</div>
                        <div className="font-semibold text-white">{agent.performance.tradesExecuted}</div>
                      </div>
                    </div>
                    
                    <div className="mt-2 pt-2 border-t border-slate-700">
                      <div className="text-xs text-slate-400">Last: {agent.lastAction}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Multi-Asset Market Data */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm flex items-center">
                    <BarChart3 className="h-4 w-4 mr-2 text-green-400" />
                    Markets
                  </CardTitle>
                  <div className="flex space-x-1">
                    {['all', 'crypto-perp', 'forex', 'stock', 'option'].map(type => (
                      <Button
                        key={type}
                        size="sm"
                        variant={selectedAssetType === type ? "default" : "ghost"}
                        className="h-6 px-2 text-xs"
                        onClick={() => setSelectedAssetType(type)}
                      >
                        {type === 'all' ? 'All' : type === 'crypto-perp' ? 'Crypto' : type.charAt(0).toUpperCase() + type.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {filteredAssets.map((asset) => (
                    <div key={asset.symbol} className="flex items-center justify-between py-1.5 px-2 rounded bg-slate-800/30 hover:bg-slate-800/50 transition-colors">
                      <div className="flex items-center space-x-2">
                        {getAssetIcon(asset.assetType)}
                        <div>
                          <div className="font-medium text-sm text-white">{asset.symbol}</div>
                          <div className="text-xs text-slate-400">{asset.name}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-sm text-white">
                          {asset.assetType === 'forex' ? formatPrice(asset.price, asset.assetType) : formatCurrency(asset.price)}
                        </div>
                        <div className={`text-xs flex items-center ${asset.changePercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {asset.changePercent >= 0 ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                          {asset.changePercent >= 0 ? '+' : ''}{asset.changePercent.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* News Feed with Sentiment Analysis */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center">
              <Newspaper className="h-4 w-4 mr-2 text-orange-400" />
              Global News & Sentiment
              <Badge className="ml-2 bg-orange-500/20 text-orange-400 text-xs">
                Live Feed
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {mockNews.map((article) => (
                <div key={article.id} className="border border-slate-800 rounded-lg p-3 bg-slate-800/30 hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <Badge className={`${getSentimentColor(article.sentiment)} text-xs`}>
                      {article.sentiment.toUpperCase()}
                    </Badge>
                    <div className="text-xs text-slate-500">
                      {new Date(article.publishedAt).toLocaleTimeString()}
                    </div>
                  </div>
                  
                  <h3 className="font-semibold text-sm text-white mb-1">{article.title}</h3>
                  <p className="text-xs text-slate-400 mb-2">{article.summary}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-1">
                      {article.relatedSymbols.slice(0, 2).map(symbol => (
                        <Badge key={symbol} variant="outline" className="text-xs border-slate-700 text-slate-300">
                          {symbol}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center space-x-1">
                      <Badge className={`text-xs ${article.impact === 'high' ? 'bg-red-500/20 text-red-400' : article.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                        {article.impact}
                      </Badge>
                      <div className="text-xs text-slate-500">{article.source}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}