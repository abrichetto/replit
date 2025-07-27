import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Target, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  Calendar,
  Clock,
  DollarSign,
  BarChart3,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  Zap,
  Timer,
  Percent,
  Calculator
} from "lucide-react";

interface OptionData {
  symbol: string;
  underlying: string;
  optionType: 'call' | 'put';
  strike: number;
  expiration: string;
  price: number;
  bid: number;
  ask: number;
  volume: number;
  openInterest: number;
  impliedVolatility: number;
  delta: number;
  gamma: number;
  theta: number;
  vega: number;
  rho: number;
  intrinsicValue: number;
  extrinsicValue: number;
  moneyness: 'ITM' | 'ATM' | 'OTM';
  daysToExpiry: number;
  underlyingPrice: number;
}

interface VolatilitySurface {
  strike: number;
  expiry: string;
  impliedVol: number;
  delta: number;
}

interface UnusualActivity {
  symbol: string;
  underlying: string;
  volume: number;
  avgVolume: number;
  volumeRatio: number;
  price: number;
  priceChange: number;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  flow: 'sweep' | 'block' | 'split';
}

export default function Options() {
  const [selectedUnderlying, setSelectedUnderlying] = useState("AAPL");
  const [selectedExpiry, setSelectedExpiry] = useState("2025-01-31");
  const [optionFilter, setOptionFilter] = useState("all");

  // Mock comprehensive options data
  const optionsData: OptionData[] = [
    // AAPL Calls
    {
      symbol: "AAPL250131C00195000",
      underlying: "AAPL",
      optionType: "call",
      strike: 195,
      expiration: "2025-01-31",
      price: 4.85,
      bid: 4.80,
      ask: 4.90,
      volume: 2540,
      openInterest: 15420,
      impliedVolatility: 26.8,
      delta: 0.72,
      gamma: 0.015,
      theta: -0.12,
      vega: 0.58,
      rho: 0.08,
      intrinsicValue: 0.85,
      extrinsicValue: 4.00,
      moneyness: "ITM",
      daysToExpiry: 4,
      underlyingPrice: 195.85
    },
    {
      symbol: "AAPL250131C00200000",
      underlying: "AAPL",
      optionType: "call",
      strike: 200,
      expiration: "2025-01-31",
      price: 2.85,
      bid: 2.80,
      ask: 2.90,
      volume: 4250,
      openInterest: 28450,
      impliedVolatility: 28.5,
      delta: 0.65,
      gamma: 0.012,
      theta: -0.08,
      vega: 0.45,
      rho: 0.06,
      intrinsicValue: 0,
      extrinsicValue: 2.85,
      moneyness: "OTM",
      daysToExpiry: 4,
      underlyingPrice: 195.85
    },
    // AAPL Puts
    {
      symbol: "AAPL250131P00190000",
      underlying: "AAPL",
      optionType: "put",
      strike: 190,
      expiration: "2025-01-31",
      price: 1.25,
      bid: 1.20,
      ask: 1.30,
      volume: 1850,
      openInterest: 12540,
      impliedVolatility: 24.2,
      delta: -0.28,
      gamma: 0.008,
      theta: -0.06,
      vega: 0.32,
      rho: -0.04,
      intrinsicValue: 0,
      extrinsicValue: 1.25,
      moneyness: "OTM",
      daysToExpiry: 4,
      underlyingPrice: 195.85
    },
    // TSLA Options
    {
      symbol: "TSLA250228C00250000",
      underlying: "TSLA",
      optionType: "call",
      strike: 250,
      expiration: "2025-02-28",
      price: 8.50,
      bid: 8.40,
      ask: 8.60,
      volume: 3250,
      openInterest: 18450,
      impliedVolatility: 42.5,
      delta: 0.58,
      gamma: 0.018,
      theta: -0.15,
      vega: 0.68,
      rho: 0.12,
      intrinsicValue: 0,
      extrinsicValue: 8.50,
      moneyness: "OTM",
      daysToExpiry: 32,
      underlyingPrice: 248.50
    },
    {
      symbol: "TSLA250228P00240000",
      underlying: "TSLA",
      optionType: "put",
      strike: 240,
      expiration: "2025-02-28",
      price: 6.25,
      bid: 6.20,
      ask: 6.30,
      volume: 2140,
      openInterest: 14520,
      impliedVolatility: 38.8,
      delta: -0.42,
      gamma: 0.015,
      theta: -0.12,
      vega: 0.58,
      rho: -0.08,
      intrinsicValue: 0,
      extrinsicValue: 6.25,
      moneyness: "OTM",
      daysToExpiry: 32,
      underlyingPrice: 248.50
    }
  ];

  // Mock unusual options activity
  const unusualActivity: UnusualActivity[] = [
    {
      symbol: "AAPL250131C00205000",
      underlying: "AAPL",
      volume: 15420,
      avgVolume: 2850,
      volumeRatio: 5.41,
      price: 1.85,
      priceChange: 0.45,
      sentiment: "bullish",
      flow: "sweep"
    },
    {
      symbol: "TSLA250228P00230000",
      underlying: "TSLA",
      volume: 8250,
      avgVolume: 1450,
      volumeRatio: 5.69,
      price: 12.50,
      priceChange: 2.25,
      sentiment: "bearish",
      flow: "block"
    },
    {
      symbol: "QQQ250207C00430000",
      underlying: "QQQ",
      volume: 12540,
      avgVolume: 3250,
      volumeRatio: 3.86,
      price: 8.75,
      priceChange: 1.85,
      sentiment: "bullish",
      flow: "split"
    }
  ];

  const filteredOptions = optionsData.filter(option => {
    if (selectedUnderlying !== "ALL" && option.underlying !== selectedUnderlying) return false;
    if (selectedExpiry !== "ALL" && option.expiration !== selectedExpiry) return false;
    if (optionFilter === "calls" && option.optionType !== "call") return false;
    if (optionFilter === "puts" && option.optionType !== "put") return false;
    return true;
  });

  const formatCurrency = (amount: number, decimals = 2) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(amount);
  };

  const formatPercent = (percent: number, decimals = 2) => {
    return `${percent.toFixed(decimals)}%`;
  };

  const getMoneyColor = (moneyness: string) => {
    switch (moneyness) {
      case 'ITM': return 'text-green-400';
      case 'ATM': return 'text-yellow-400';
      case 'OTM': return 'text-slate-400';
      default: return 'text-slate-400';
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'bullish': return 'text-green-400';
      case 'bearish': return 'text-red-400';
      case 'neutral': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  const getFlowColor = (flow: string) => {
    switch (flow) {
      case 'sweep': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'block': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'split': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getIVRankColor = (iv: number) => {
    if (iv > 40) return 'text-red-400';
    if (iv > 25) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getDTEColor = (days: number) => {
    if (days <= 7) return 'text-red-400';
    if (days <= 30) return 'text-yellow-400';
    return 'text-green-400';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Target className="h-6 w-6 text-purple-400" />
            <h1 className="text-2xl font-bold">Options Trading</h1>
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/50">
              <Activity className="h-2.5 w-2.5 mr-1" />
              Live Greeks
            </Badge>
          </div>
          
          <div className="flex items-center space-x-3">
            <Select value={selectedUnderlying} onValueChange={setSelectedUnderlying}>
              <SelectTrigger className="w-24 bg-slate-800 border-slate-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All</SelectItem>
                <SelectItem value="AAPL">AAPL</SelectItem>
                <SelectItem value="TSLA">TSLA</SelectItem>
                <SelectItem value="QQQ">QQQ</SelectItem>
                <SelectItem value="SPY">SPY</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={optionFilter} onValueChange={setOptionFilter}>
              <SelectTrigger className="w-24 bg-slate-800 border-slate-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="calls">Calls</SelectItem>
                <SelectItem value="puts">Puts</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="sm" className="border-slate-700">
              <RefreshCw className="h-4 w-4 mr-1" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Market Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Total Volume</div>
                  <div className="text-2xl font-bold text-white">
                    {(filteredOptions.reduce((sum, opt) => sum + opt.volume, 0)).toLocaleString()}
                  </div>
                </div>
                <BarChart3 className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Avg IV</div>
                  <div className="text-2xl font-bold text-purple-400">
                    {(filteredOptions.reduce((sum, opt) => sum + opt.impliedVolatility, 0) / filteredOptions.length).toFixed(1)}%
                  </div>
                </div>
                <Zap className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Put/Call Ratio</div>
                  <div className="text-2xl font-bold text-orange-400">
                    {(filteredOptions.filter(o => o.optionType === 'put').length / 
                      filteredOptions.filter(o => o.optionType === 'call').length).toFixed(2)}
                  </div>
                </div>
                <Calculator className="h-8 w-8 text-orange-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Open Interest</div>
                  <div className="text-2xl font-bold text-green-400">
                    {(filteredOptions.reduce((sum, opt) => sum + opt.openInterest, 0) / 1000).toFixed(0)}K
                  </div>
                </div>
                <Target className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Options Chain */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <Target className="h-5 w-5 mr-2 text-purple-400" />
                  Options Chain - {selectedUnderlying}
                </CardTitle>
                <CardDescription>
                  Live options data with Greeks and implied volatility
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-slate-800">
                        <th className="text-left py-2 text-slate-400">Symbol</th>
                        <th className="text-right py-2 text-slate-400">Strike</th>
                        <th className="text-right py-2 text-slate-400">Price</th>
                        <th className="text-right py-2 text-slate-400">Volume</th>
                        <th className="text-right py-2 text-slate-400">OI</th>
                        <th className="text-right py-2 text-slate-400">IV</th>
                        <th className="text-right py-2 text-slate-400">Delta</th>
                        <th className="text-right py-2 text-slate-400">Gamma</th>
                        <th className="text-right py-2 text-slate-400">Theta</th>
                        <th className="text-right py-2 text-slate-400">DTE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOptions.slice(0, 10).map((option) => (
                        <tr key={option.symbol} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                          <td className="py-2">
                            <div className="flex items-center space-x-1">
                              <Badge className={`${option.optionType === 'call' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'} text-xs`}>
                                {option.optionType.charAt(0).toUpperCase()}
                              </Badge>
                              <div>
                                <div className="text-white text-xs">{option.underlying}</div>
                                <div className={`text-xs ${getMoneyColor(option.moneyness)}`}>
                                  {option.moneyness}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="text-right py-2 text-white font-semibold">
                            ${option.strike}
                          </td>
                          <td className="text-right py-2 text-white font-semibold">
                            ${option.price.toFixed(2)}
                          </td>
                          <td className="text-right py-2 text-blue-400">
                            {option.volume.toLocaleString()}
                          </td>
                          <td className="text-right py-2 text-slate-300">
                            {(option.openInterest / 1000).toFixed(1)}K
                          </td>
                          <td className={`text-right py-2 font-semibold ${getIVRankColor(option.impliedVolatility)}`}>
                            {option.impliedVolatility.toFixed(1)}%
                          </td>
                          <td className={`text-right py-2 ${option.delta >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {option.delta.toFixed(3)}
                          </td>
                          <td className="text-right py-2 text-yellow-400">
                            {option.gamma.toFixed(3)}
                          </td>
                          <td className="text-right py-2 text-red-400">
                            {option.theta.toFixed(3)}
                          </td>
                          <td className={`text-right py-2 ${getDTEColor(option.daysToExpiry)}`}>
                            {option.daysToExpiry}d
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Unusual Activity */}
          <div>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-orange-400" />
                  Unusual Activity
                </CardTitle>
                <CardDescription>
                  High volume options with unusual flow
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {unusualActivity.map((activity, index) => (
                    <div key={index} className="border border-slate-800 rounded-lg p-3 bg-slate-800/30">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <Badge className={`${getFlowColor(activity.flow)} text-xs border`}>
                            {activity.flow.toUpperCase()}
                          </Badge>
                          <div className={`text-xs ${getSentimentColor(activity.sentiment)}`}>
                            {activity.sentiment}
                          </div>
                        </div>
                        <div className="text-xs text-slate-400">
                          {activity.underlying}
                        </div>
                      </div>
                      
                      <div className="text-sm font-semibold text-white mb-2">
                        {activity.symbol.split('C')[0].split('P')[0]}
                        {activity.symbol.includes('C') ? 'C' : 'P'}
                        {activity.symbol.slice(-8)}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                        <div>
                          <span className="text-slate-500">Volume:</span>
                          <span className="text-blue-400 ml-1 font-semibold">{activity.volume.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Ratio:</span>
                          <span className="text-orange-400 ml-1 font-semibold">{activity.volumeRatio.toFixed(1)}x</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Price:</span>
                          <span className="text-white ml-1">${activity.price.toFixed(2)}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Change:</span>
                          <span className={`ml-1 font-semibold ${activity.priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {activity.priceChange >= 0 ? '+' : ''}${activity.priceChange.toFixed(2)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div 
                          className="bg-orange-400 h-2 rounded-full" 
                          style={{ width: `${Math.min(activity.volumeRatio * 15, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Greeks Analysis */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <Calculator className="h-5 w-5 mr-2 text-green-400" />
              Portfolio Greeks Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300">Delta Exposure</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">
                    {filteredOptions.reduce((sum, opt) => sum + opt.delta * opt.volume, 0).toFixed(0)}
                  </div>
                  <div className="text-xs text-slate-400">Total Delta</div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{ width: "65%" }}></div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300">Gamma Risk</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">
                    {filteredOptions.reduce((sum, opt) => sum + opt.gamma * opt.volume, 0).toFixed(1)}
                  </div>
                  <div className="text-xs text-slate-400">Total Gamma</div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-yellow-400 h-2 rounded-full" style={{ width: "45%" }}></div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300">Theta Decay</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400">
                    {filteredOptions.reduce((sum, opt) => sum + opt.theta * opt.volume, 0).toFixed(0)}
                  </div>
                  <div className="text-xs text-slate-400">Daily Decay</div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-red-400 h-2 rounded-full" style={{ width: "30%" }}></div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300">Vega Risk</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">
                    {filteredOptions.reduce((sum, opt) => sum + opt.vega * opt.volume, 0).toFixed(0)}
                  </div>
                  <div className="text-xs text-slate-400">Vol Sensitivity</div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-purple-400 h-2 rounded-full" style={{ width: "55%" }}></div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300">Rho Exposure</h3>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">
                    {filteredOptions.reduce((sum, opt) => sum + opt.rho * opt.volume, 0).toFixed(0)}
                  </div>
                  <div className="text-xs text-slate-400">Rate Sensitivity</div>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="bg-blue-400 h-2 rounded-full" style={{ width: "25%" }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Volatility Surface */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <Zap className="h-5 w-5 mr-2 text-purple-400" />
              Implied Volatility Surface - {selectedUnderlying}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-6 gap-2 text-xs">
              <div className="text-slate-400 font-semibold">Strike/DTE</div>
              <div className="text-slate-400 font-semibold text-center">7d</div>
              <div className="text-slate-400 font-semibold text-center">14d</div>
              <div className="text-slate-400 font-semibold text-center">30d</div>
              <div className="text-slate-400 font-semibold text-center">60d</div>
              <div className="text-slate-400 font-semibold text-center">90d</div>
              
              {[180, 190, 200, 210, 220].map(strike => (
                <>
                  <div key={strike} className="text-white font-semibold">${strike}</div>
                  {[7, 14, 30, 60, 90].map(dte => {
                    const iv = 25 + Math.random() * 15; // Mock IV data
                    return (
                      <div key={`${strike}-${dte}`} className={`text-center p-2 rounded ${getIVRankColor(iv)}`}>
                        {iv.toFixed(1)}%
                      </div>
                    );
                  })}
                </>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}