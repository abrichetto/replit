import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Bitcoin, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  AlertTriangle,
  Clock,
  DollarSign,
  BarChart3,
  Zap,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Timer
} from "lucide-react";

interface FuturesData {
  symbol: string;
  name: string;
  markPrice: number;
  indexPrice: number;
  fundingRate: number;
  nextFundingTime: string;
  openInterest: number;
  volume24h: number;
  priceChange24h: number;
  priceChangePercent24h: number;
  high24h: number;
  low24h: number;
  basis: number;
  basisPercent: number;
  premiumIndex: number;
  longShortRatio: number;
  topTraderLongShortRatio: number;
  liquidations24h: {
    longs: number;
    shorts: number;
    total: number;
  };
}

interface FundingHistory {
  symbol: string;
  fundingRate: number;
  fundingTime: string;
  markPrice: number;
}

export default function Futures() {
  const [selectedSymbol, setSelectedSymbol] = useState("BTCUSDT");
  const [selectedTimeframe, setSelectedTimeframe] = useState("1h");

  // Mock comprehensive futures data
  const futuresData: FuturesData[] = [
    {
      symbol: "BTCUSDT",
      name: "Bitcoin Perpetual",
      markPrice: 43251.20,
      indexPrice: 43248.90,
      fundingRate: 0.0001,
      nextFundingTime: new Date(Date.now() + 4800000).toISOString(), // 1h 20m from now
      openInterest: 12580000000,
      volume24h: 28500000000,
      priceChange24h: 1420.50,
      priceChangePercent24h: 3.39,
      high24h: 43892.50,
      low24h: 41250.00,
      basis: 2.30,
      basisPercent: 0.0053,
      premiumIndex: 0.0012,
      longShortRatio: 1.24,
      topTraderLongShortRatio: 0.87,
      liquidations24h: {
        longs: 45200000,
        shorts: 38750000,
        total: 83950000
      }
    },
    {
      symbol: "ETHUSDT",
      name: "Ethereum Perpetual",
      markPrice: 2650.78,
      indexPrice: 2649.12,
      fundingRate: -0.0005,
      nextFundingTime: new Date(Date.now() + 4800000).toISOString(),
      openInterest: 8200000000,
      volume24h: 16500000000,
      priceChange24h: -75.30,
      priceChangePercent24h: -2.76,
      high24h: 2785.50,
      low24h: 2620.00,
      basis: 1.66,
      basisPercent: 0.0063,
      premiumIndex: -0.0018,
      longShortRatio: 0.92,
      topTraderLongShortRatio: 1.15,
      liquidations24h: {
        longs: 28500000,
        shorts: 34200000,
        total: 62700000
      }
    },
    {
      symbol: "ADAUSDT",
      name: "Cardano Perpetual",
      markPrice: 0.4825,
      indexPrice: 0.4823,
      fundingRate: 0.0003,
      nextFundingTime: new Date(Date.now() + 4800000).toISOString(),
      openInterest: 425000000,
      volume24h: 850000000,
      priceChange24h: 0.0185,
      priceChangePercent24h: 3.98,
      high24h: 0.4950,
      low24h: 0.4620,
      basis: 0.0002,
      basisPercent: 0.0041,
      premiumIndex: 0.0008,
      longShortRatio: 1.47,
      topTraderLongShortRatio: 0.74,
      liquidations24h: {
        longs: 8500000,
        shorts: 5200000,
        total: 13700000
      }
    }
  ];

  // Mock funding rate history
  const fundingHistory: FundingHistory[] = Array.from({ length: 24 }, (_, i) => ({
    symbol: selectedSymbol,
    fundingRate: (Math.random() - 0.5) * 0.001,
    fundingTime: new Date(Date.now() - i * 8 * 3600000).toISOString(), // Every 8 hours
    markPrice: 43000 + Math.random() * 2000
  }));

  const selectedFuture = futuresData.find(f => f.symbol === selectedSymbol) || futuresData[0];

  const formatCurrency = (amount: number, decimals = 2) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(amount);
  };

  const formatPercent = (percent: number, decimals = 4) => {
    return `${percent >= 0 ? '+' : ''}${(percent * 100).toFixed(decimals)}%`;
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1e9) return `$${(volume / 1e9).toFixed(2)}B`;
    if (volume >= 1e6) return `$${(volume / 1e6).toFixed(2)}M`;
    return `$${(volume / 1e3).toFixed(2)}K`;
  };

  const getFundingRateColor = (rate: number) => {
    if (rate > 0.0005) return 'text-red-400';
    if (rate > 0) return 'text-yellow-400';
    if (rate > -0.0005) return 'text-blue-400';
    return 'text-green-400';
  };

  const getTimeToFunding = (fundingTime: string) => {
    const now = new Date();
    const funding = new Date(fundingTime);
    const diff = funding.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Bitcoin className="h-6 w-6 text-orange-400" />
            <h1 className="text-2xl font-bold">Crypto Perpetual Futures</h1>
            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/50">
              <Activity className="h-2.5 w-2.5 mr-1" />
              Live Data
            </Badge>
          </div>
          
          <div className="flex items-center space-x-3">
            <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
              <SelectTrigger className="w-40 bg-slate-800 border-slate-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {futuresData.map(future => (
                  <SelectItem key={future.symbol} value={future.symbol}>
                    {future.symbol}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="sm" className="border-slate-700">
              <RefreshCw className="h-4 w-4 mr-1" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Price Overview */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">Mark Price</div>
              <div className="text-2xl font-bold text-white">
                {formatCurrency(selectedFuture.markPrice, selectedSymbol.includes('ADA') ? 4 : 2)}
              </div>
              <div className={`text-sm flex items-center ${selectedFuture.priceChangePercent24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {selectedFuture.priceChangePercent24h >= 0 ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                {selectedFuture.priceChangePercent24h >= 0 ? '+' : ''}{selectedFuture.priceChangePercent24h.toFixed(2)}%
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">Index Price</div>
              <div className="text-xl font-bold text-blue-400">
                {formatCurrency(selectedFuture.indexPrice, selectedSymbol.includes('ADA') ? 4 : 2)}
              </div>
              <div className="text-sm text-slate-400">
                Basis: {formatCurrency(selectedFuture.basis, selectedSymbol.includes('ADA') ? 4 : 2)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">Funding Rate</div>
              <div className={`text-xl font-bold ${getFundingRateColor(selectedFuture.fundingRate)}`}>
                {formatPercent(selectedFuture.fundingRate)}
              </div>
              <div className="text-xs text-slate-400 flex items-center">
                <Timer className="h-3 w-3 mr-1" />
                Next: {getTimeToFunding(selectedFuture.nextFundingTime)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">Open Interest</div>
              <div className="text-xl font-bold text-purple-400">
                {formatVolume(selectedFuture.openInterest)}
              </div>
              <div className="text-sm text-slate-400">
                24h Vol: {formatVolume(selectedFuture.volume24h)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">Long/Short Ratio</div>
              <div className={`text-xl font-bold ${selectedFuture.longShortRatio > 1 ? 'text-green-400' : 'text-red-400'}`}>
                {selectedFuture.longShortRatio.toFixed(2)}
              </div>
              <div className="text-xs text-slate-400">
                Top Traders: {selectedFuture.topTraderLongShortRatio.toFixed(2)}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Market Data */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-green-400" />
                  Market Data - {selectedFuture.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-slate-800/30 p-3 rounded">
                    <div className="text-xs text-slate-400">24h High</div>
                    <div className="text-lg font-bold text-green-400">
                      {formatCurrency(selectedFuture.high24h, selectedSymbol.includes('ADA') ? 4 : 2)}
                    </div>
                  </div>
                  
                  <div className="bg-slate-800/30 p-3 rounded">
                    <div className="text-xs text-slate-400">24h Low</div>
                    <div className="text-lg font-bold text-red-400">
                      {formatCurrency(selectedFuture.low24h, selectedSymbol.includes('ADA') ? 4 : 2)}
                    </div>
                  </div>
                  
                  <div className="bg-slate-800/30 p-3 rounded">
                    <div className="text-xs text-slate-400">Premium Index</div>
                    <div className={`text-lg font-bold ${selectedFuture.premiumIndex >= 0 ? 'text-yellow-400' : 'text-blue-400'}`}>
                      {formatPercent(selectedFuture.premiumIndex)}
                    </div>
                  </div>
                </div>

                {/* Liquidations */}
                <div className="border-t border-slate-800 pt-4">
                  <h3 className="text-sm font-semibold mb-3 flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-2 text-red-400" />
                    24h Liquidations
                  </h3>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-red-500/10 border border-red-500/20 p-3 rounded">
                      <div className="text-xs text-red-400">Longs Liquidated</div>
                      <div className="text-lg font-bold text-red-400">
                        {formatVolume(selectedFuture.liquidations24h.longs)}
                      </div>
                    </div>
                    
                    <div className="bg-green-500/10 border border-green-500/20 p-3 rounded">
                      <div className="text-xs text-green-400">Shorts Liquidated</div>
                      <div className="text-lg font-bold text-green-400">
                        {formatVolume(selectedFuture.liquidations24h.shorts)}
                      </div>
                    </div>
                    
                    <div className="bg-slate-800/50 p-3 rounded">
                      <div className="text-xs text-slate-400">Total</div>
                      <div className="text-lg font-bold text-white">
                        {formatVolume(selectedFuture.liquidations24h.total)}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Funding Rate History */}
          <div>
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-blue-400" />
                  Funding History
                </CardTitle>
                <CardDescription>
                  Historical funding rates (8h intervals)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-80 overflow-y-auto">
                  {fundingHistory.slice(0, 12).map((funding, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-slate-800 last:border-b-0">
                      <div>
                        <div className="text-xs text-slate-400">
                          {new Date(funding.fundingTime).toLocaleDateString()} {new Date(funding.fundingTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        <div className="text-xs text-slate-500">
                          Mark: {formatCurrency(funding.markPrice, selectedSymbol.includes('ADA') ? 4 : 2)}
                        </div>
                      </div>
                      <div className={`text-sm font-semibold ${getFundingRateColor(funding.fundingRate)}`}>
                        {formatPercent(funding.fundingRate)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* All Futures Overview */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <Target className="h-5 w-5 mr-2 text-purple-400" />
              All Perpetual Futures
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left py-2 text-slate-400">Symbol</th>
                    <th className="text-right py-2 text-slate-400">Mark Price</th>
                    <th className="text-right py-2 text-slate-400">24h Change</th>
                    <th className="text-right py-2 text-slate-400">Funding Rate</th>
                    <th className="text-right py-2 text-slate-400">Open Interest</th>
                    <th className="text-right py-2 text-slate-400">Volume 24h</th>
                    <th className="text-right py-2 text-slate-400">Long/Short</th>
                  </tr>
                </thead>
                <tbody>
                  {futuresData.map((future) => (
                    <tr key={future.symbol} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                      <td className="py-3">
                        <div className="flex items-center space-x-2">
                          <Bitcoin className="h-4 w-4 text-orange-400" />
                          <div>
                            <div className="font-semibold text-white">{future.symbol}</div>
                            <div className="text-xs text-slate-400">{future.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-right py-3 font-semibold text-white">
                        {formatCurrency(future.markPrice, future.symbol.includes('ADA') ? 4 : 2)}
                      </td>
                      <td className={`text-right py-3 font-semibold ${future.priceChangePercent24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {future.priceChangePercent24h >= 0 ? '+' : ''}{future.priceChangePercent24h.toFixed(2)}%
                      </td>
                      <td className={`text-right py-3 font-semibold ${getFundingRateColor(future.fundingRate)}`}>
                        {formatPercent(future.fundingRate)}
                      </td>
                      <td className="text-right py-3 text-purple-400 font-semibold">
                        {formatVolume(future.openInterest)}
                      </td>
                      <td className="text-right py-3 text-slate-300">
                        {formatVolume(future.volume24h)}
                      </td>
                      <td className={`text-right py-3 font-semibold ${future.longShortRatio > 1 ? 'text-green-400' : 'text-red-400'}`}>
                        {future.longShortRatio.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}