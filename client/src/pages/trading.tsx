import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  TrendingDown, 
  Bot, 
  BarChart3, 
  Activity,
  Zap,
  Settings,
  Play,
  Pause,
  RefreshCw,
  Eye,
  Target,
  LineChart,
  Cpu,
  Radio,
  AlertCircle
} from "lucide-react";

interface Trade {
  id: string;
  agentId: string;
  agentName: string;
  symbol: string;
  side: 'buy' | 'sell';
  quantity: number;
  price: number;
  timestamp: string;
  indicator: string;
  signal: string;
  pnl?: number;
  status: 'pending' | 'filled' | 'cancelled';
}

interface Indicator {
  id: string;
  name: string;
  description: string;
  parameters: Record<string, any>;
  category: 'momentum' | 'trend' | 'volatility' | 'volume';
}

interface ChartPoint {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  indicatorValue?: number;
  signal?: 'buy' | 'sell' | null;
}

export default function Trading() {
  const [selectedSymbol, setSelectedSymbol] = useState("BTCUSDT");
  const [selectedAgent, setSelectedAgent] = useState("all");
  const [selectedIndicator, setSelectedIndicator] = useState("rsi");
  const [liveMode, setLiveMode] = useState(true);

  // Mock live trades data
  const [liveTrades, setLiveTrades] = useState<Trade[]>([
    {
      id: "1",
      agentId: "1",
      agentName: "Crypto Momentum Master",
      symbol: "BTCUSDT",
      side: "buy",
      quantity: 0.5,
      price: 43251.20,
      timestamp: new Date(Date.now() - 30000).toISOString(),
      indicator: "RSI + MACD",
      signal: "RSI oversold + MACD bullish cross",
      pnl: 425.50,
      status: "filled"
    },
    {
      id: "2",
      agentId: "2", 
      agentName: "Forex Carry Trader",
      symbol: "EURUSD",
      side: "sell",
      quantity: 50000,
      price: 1.0845,
      timestamp: new Date(Date.now() - 120000).toISOString(),
      indicator: "Interest Rate Differential",
      signal: "Fed hawkish pivot detected",
      pnl: -125.80,
      status: "filled"
    },
    {
      id: "3",
      agentId: "3",
      agentName: "Options Gamma Scalper",
      symbol: "AAPL250131C00200000",
      side: "buy",
      quantity: 10,
      price: 2.85,
      timestamp: new Date(Date.now() - 300000).toISOString(),
      indicator: "Gamma Exposure",
      signal: "Negative gamma squeeze setup",
      pnl: 150.00,
      status: "filled"
    }
  ]);

  // Available indicators library
  const indicators: Indicator[] = [
    {
      id: "rsi",
      name: "RSI",
      description: "Relative Strength Index for momentum analysis",
      parameters: { period: 14, overbought: 70, oversold: 30 },
      category: "momentum"
    },
    {
      id: "macd",
      name: "MACD",
      description: "Moving Average Convergence Divergence",
      parameters: { fast: 12, slow: 26, signal: 9 },
      category: "momentum"
    },
    {
      id: "bb",
      name: "Bollinger Bands",
      description: "Volatility bands with mean reversion signals",
      parameters: { period: 20, stdDev: 2 },
      category: "volatility"
    },
    {
      id: "ema",
      name: "EMA Crossover",
      description: "Exponential Moving Average crossover strategy",
      parameters: { fast: 10, slow: 21 },
      category: "trend"
    },
    {
      id: "vwap",
      name: "VWAP",
      description: "Volume Weighted Average Price",
      parameters: { period: "daily" },
      category: "volume"
    },
    {
      id: "stoch",
      name: "Stochastic",
      description: "Stochastic oscillator for momentum",
      parameters: { kPeriod: 14, dPeriod: 3 },
      category: "momentum"
    }
  ];

  // Mock chart data with signals
  const chartData: ChartPoint[] = Array.from({ length: 100 }, (_, i) => ({
    timestamp: new Date(Date.now() - (100 - i) * 60000).toISOString(),
    open: 43000 + Math.random() * 500,
    high: 43000 + Math.random() * 600,
    low: 43000 + Math.random() * 400,
    close: 43000 + Math.random() * 500,
    volume: Math.random() * 1000000,
    indicatorValue: 30 + Math.random() * 40, // RSI-like values
    signal: Math.random() > 0.95 ? (Math.random() > 0.5 ? 'buy' : 'sell') : null
  }));

  // Simulate live trade updates
  useEffect(() => {
    if (!liveMode) return;

    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance of new trade every 5 seconds
        const newTrade: Trade = {
          id: Date.now().toString(),
          agentId: Math.random() > 0.5 ? "1" : "2",
          agentName: Math.random() > 0.5 ? "Crypto Momentum Master" : "Forex Carry Trader",
          symbol: Math.random() > 0.5 ? "BTCUSDT" : "EURUSD",
          side: Math.random() > 0.5 ? "buy" : "sell",
          quantity: Math.random() * 2,
          price: 43000 + Math.random() * 500,
          timestamp: new Date().toISOString(),
          indicator: "RSI + MACD",
          signal: "Live signal detected",
          status: "pending"
        };
        
        setLiveTrades(prev => [newTrade, ...prev.slice(0, 19)]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [liveMode]);

  const handleIndicatorChange = (agentId: string, indicatorId: string) => {
    // In real implementation, this would send API request to update agent's indicator
    console.log(`Updating agent ${agentId} to use indicator ${indicatorId}`);
  };

  const formatPrice = (price: number, symbol: string) => {
    if (symbol.includes("USD") && symbol.length === 6) return price.toFixed(5); // Forex
    return price.toLocaleString('en-US', { minimumFractionDigits: 2 });
  };

  const getSignalColor = (signal: string) => {
    if (signal.toLowerCase().includes('buy') || signal.toLowerCase().includes('bullish')) {
      return 'text-green-400';
    }
    if (signal.toLowerCase().includes('sell') || signal.toLowerCase().includes('bearish')) {
      return 'text-red-400';
    }
    return 'text-yellow-400';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Activity className="h-6 w-6 text-green-400" />
            <h1 className="text-2xl font-bold">Live Trading</h1>
            <Badge className={`${liveMode ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
              <Radio className="h-3 w-3 mr-1" />
              {liveMode ? 'Live' : 'Paused'}
            </Badge>
          </div>
          
          <div className="flex items-center space-x-3">
            <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
              <SelectTrigger className="w-32 bg-slate-800 border-slate-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BTCUSDT">BTC/USDT</SelectItem>
                <SelectItem value="ETHUSDT">ETH/USDT</SelectItem>
                <SelectItem value="EURUSD">EUR/USD</SelectItem>
                <SelectItem value="AAPL">AAPL</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              variant={liveMode ? "destructive" : "default"}
              size="sm"
              onClick={() => setLiveMode(!liveMode)}
            >
              {liveMode ? <Pause className="h-4 w-4 mr-1" /> : <Play className="h-4 w-4 mr-1" />}
              {liveMode ? 'Pause' : 'Resume'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart with Live Signals */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center">
                    <LineChart className="h-5 w-5 mr-2 text-blue-400" />
                    {selectedSymbol} Chart
                  </CardTitle>
                  
                  <div className="flex items-center space-x-2">
                    <Select value={selectedIndicator} onValueChange={setSelectedIndicator}>
                      <SelectTrigger className="w-32 bg-slate-800 border-slate-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {indicators.map(ind => (
                          <SelectItem key={ind.id} value={ind.id}>
                            {ind.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button size="sm" variant="ghost">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Simplified chart representation */}
                <div className="h-96 bg-slate-800/30 rounded-lg p-4 relative">
                  <div className="text-center text-slate-400 mt-40">
                    Live Chart with {indicators.find(i => i.id === selectedIndicator)?.name} Indicator
                  </div>
                  
                  {/* Signal indicators overlay */}
                  <div className="absolute top-4 right-4 space-y-2">
                    {chartData.slice(-5).filter(d => d.signal).map((point, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${point.signal === 'buy' ? 'bg-green-400' : 'bg-red-400'}`} />
                        <span className="text-xs text-slate-400">
                          {point.signal?.toUpperCase()} at {formatPrice(point.close, selectedSymbol)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Chart controls */}
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-800">
                  <div className="flex space-x-2">
                    {['1m', '5m', '15m', '1h', '4h', '1d'].map(tf => (
                      <Button key={tf} size="sm" variant="ghost" className="text-xs">
                        {tf}
                      </Button>
                    ))}
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm text-slate-400">
                    <span>Last: {formatPrice(43251.20, selectedSymbol)}</span>
                    <span className="text-green-400">+1.27%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Live Trades Feed */}
          <div>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <Bot className="h-5 w-5 mr-2 text-green-400" />
                  Live Agent Trades
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {liveTrades.map((trade) => (
                    <div key={trade.id} className="border border-slate-800 rounded-lg p-3 bg-slate-800/30">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="font-semibold text-sm text-white">{trade.agentName}</div>
                          <div className="text-xs text-slate-400">{trade.symbol}</div>
                        </div>
                        <Badge className={`${trade.side === 'buy' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'} text-xs`}>
                          {trade.side.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                        <div>
                          <span className="text-slate-500">Qty:</span>
                          <span className="text-white ml-1">{trade.quantity}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Price:</span>
                          <span className="text-white ml-1">{formatPrice(trade.price, trade.symbol)}</span>
                        </div>
                      </div>
                      
                      <div className="text-xs mb-2">
                        <div className="text-slate-500">Signal:</div>
                        <div className={`${getSignalColor(trade.signal)} font-medium`}>
                          {trade.signal}
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-500">
                          {new Date(trade.timestamp).toLocaleTimeString()}
                        </span>
                        {trade.pnl && (
                          <span className={`font-semibold ${trade.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Indicator Library */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <Cpu className="h-5 w-5 mr-2 text-purple-400" />
              Indicator Library
            </CardTitle>
            <CardDescription>
              Assign indicators to agents for dynamic strategy execution
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="momentum" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-slate-800">
                <TabsTrigger value="momentum">Momentum</TabsTrigger>
                <TabsTrigger value="trend">Trend</TabsTrigger>
                <TabsTrigger value="volatility">Volatility</TabsTrigger>
                <TabsTrigger value="volume">Volume</TabsTrigger>
              </TabsList>
              
              {['momentum', 'trend', 'volatility', 'volume'].map(category => (
                <TabsContent key={category} value={category} className="mt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {indicators.filter(ind => ind.category === category).map(indicator => (
                      <Card key={indicator.id} className="bg-slate-800/50 border-slate-700">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">{indicator.name}</CardTitle>
                          <CardDescription className="text-xs">
                            {indicator.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-2">
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-slate-400">Assign to Agent:</span>
                              <Select onValueChange={(agentId) => handleIndicatorChange(agentId, indicator.id)}>
                                <SelectTrigger className="w-24 h-6 text-xs bg-slate-700 border-slate-600">
                                  <SelectValue placeholder="Agent" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="1">Agent 1</SelectItem>
                                  <SelectItem value="2">Agent 2</SelectItem>
                                  <SelectItem value="3">Agent 3</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            
                            <div className="text-xs text-slate-500">
                              {Object.entries(indicator.parameters).map(([key, value]) => (
                                <div key={key} className="flex justify-between">
                                  <span>{key}:</span>
                                  <span>{String(value)}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}