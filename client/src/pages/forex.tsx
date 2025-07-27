import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Globe, 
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
  AlertCircle,
  Info,
  Percent
} from "lucide-react";

interface ForexPair {
  symbol: string;
  baseCurrency: string;
  quoteCurrency: string;
  bid: number;
  ask: number;
  spread: number;
  price: number;
  change24h: number;
  changePercent24h: number;
  high24h: number;
  low24h: number;
  volume: number;
  volatility: number;
  interestRateDiff: number;
  technicalRating: 'strong_buy' | 'buy' | 'neutral' | 'sell' | 'strong_sell';
  support: number;
  resistance: number;
  pivotPoint: number;
}

interface EconomicEvent {
  id: string;
  time: string;
  currency: string;
  event: string;
  importance: 'low' | 'medium' | 'high';
  actual?: string;
  forecast: string;
  previous: string;
  impact: 'bullish' | 'bearish' | 'neutral';
}

interface CentralBankRate {
  country: string;
  currency: string;
  currentRate: number;
  previousRate: number;
  nextMeeting: string;
  probability: {
    cut: number;
    hold: number;
    hike: number;
  };
}

export default function Forex() {
  const [selectedPair, setSelectedPair] = useState("EURUSD");
  const [selectedTimeframe, setSelectedTimeframe] = useState("1h");

  // Mock comprehensive forex data
  const forexPairs: ForexPair[] = [
    {
      symbol: "EURUSD",
      baseCurrency: "EUR",
      quoteCurrency: "USD",
      bid: 1.08445,
      ask: 1.08450,
      spread: 0.00005,
      price: 1.08448,
      change24h: 0.00250,
      changePercent24h: 0.23,
      high24h: 1.08580,
      low24h: 1.08120,
      volume: 1250000000,
      volatility: 0.68,
      interestRateDiff: -2.75, // ECB vs Fed rate difference
      technicalRating: 'buy',
      support: 1.0825,
      resistance: 1.0875,
      pivotPoint: 1.0845
    },
    {
      symbol: "GBPUSD",
      baseCurrency: "GBP",
      quoteCurrency: "USD",
      bid: 1.26895,
      ask: 1.26905,
      spread: 0.00010,
      price: 1.26900,
      change24h: -0.00430,
      changePercent24h: -0.34,
      high24h: 1.27250,
      low24h: 1.26580,
      volume: 980000000,
      volatility: 0.85,
      interestRateDiff: -0.25,
      technicalRating: 'neutral',
      support: 1.2650,
      resistance: 1.2720,
      pivotPoint: 1.2685
    },
    {
      symbol: "USDJPY",
      baseCurrency: "USD",
      quoteCurrency: "JPY",
      bid: 149.25,
      ask: 149.28,
      spread: 0.03,
      price: 149.27,
      change24h: 1.85,
      changePercent24h: 1.25,
      high24h: 149.85,
      low24h: 147.20,
      volume: 1450000000,
      volatility: 0.92,
      interestRateDiff: 5.25, // Fed vs BoJ rate difference
      technicalRating: 'strong_buy',
      support: 147.50,
      resistance: 150.00,
      pivotPoint: 148.75
    },
    {
      symbol: "GBPJPY",
      baseCurrency: "GBP",
      quoteCurrency: "JPY",
      bid: 187.40,
      ask: 187.45,
      spread: 0.05,
      price: 187.42,
      change24h: -1.25,
      changePercent24h: -0.66,
      high24h: 189.50,
      low24h: 186.80,
      volume: 420000000,
      volatility: 1.15,
      interestRateDiff: 5.00,
      technicalRating: 'sell',
      support: 186.50,
      resistance: 189.00,
      pivotPoint: 187.75
    },
    {
      symbol: "AUDUSD",
      baseCurrency: "AUD",
      quoteCurrency: "USD",
      bid: 0.67125,
      ask: 0.67135,
      spread: 0.00010,
      price: 0.67130,
      change24h: 0.00285,
      changePercent24h: 0.43,
      high24h: 0.67350,
      low24h: 0.66890,
      volume: 650000000,
      volatility: 0.78,
      interestRateDiff: -0.25,
      technicalRating: 'buy',
      support: 0.6690,
      resistance: 0.6740,
      pivotPoint: 0.6715
    }
  ];

  // Mock economic calendar
  const economicEvents: EconomicEvent[] = [
    {
      id: "1",
      time: new Date(Date.now() + 2700000).toISOString(), // 45 min from now
      currency: "USD",
      event: "Fed Chair Powell Speech",
      importance: "high",
      forecast: "Hawkish tone expected",
      previous: "Neutral",
      impact: "bearish"
    },
    {
      id: "2",
      time: new Date(Date.now() + 5400000).toISOString(), // 1.5h from now
      currency: "EUR",
      event: "ECB Monetary Policy Statement",
      importance: "high",
      actual: "Hold at 4.50%",
      forecast: "Hold at 4.50%",
      previous: "4.50%",
      impact: "neutral"
    },
    {
      id: "3",
      time: new Date(Date.now() + 10800000).toISOString(), // 3h from now
      currency: "GBP",
      event: "UK GDP Growth Rate (QoQ)",
      importance: "medium",
      forecast: "0.2%",
      previous: "0.1%",
      impact: "bullish"
    },
    {
      id: "4",
      time: new Date(Date.now() + 14400000).toISOString(), // 4h from now
      currency: "JPY",
      event: "Bank of Japan Interest Rate Decision",
      importance: "high",
      forecast: "-0.10%",
      previous: "-0.10%",
      impact: "neutral"
    }
  ];

  // Mock central bank rates
  const centralBankRates: CentralBankRate[] = [
    {
      country: "United States",
      currency: "USD",
      currentRate: 5.25,
      previousRate: 5.50,
      nextMeeting: "2025-03-19",
      probability: { cut: 75, hold: 20, hike: 5 }
    },
    {
      country: "European Union",
      currency: "EUR",
      currentRate: 4.50,
      previousRate: 4.75,
      nextMeeting: "2025-02-06",
      probability: { cut: 15, hold: 80, hike: 5 }
    },
    {
      country: "United Kingdom",
      currency: "GBP",
      currentRate: 5.00,
      previousRate: 5.25,
      nextMeeting: "2025-02-06",
      probability: { cut: 25, hold: 70, hike: 5 }
    },
    {
      country: "Japan",
      currency: "JPY",
      currentRate: -0.10,
      previousRate: -0.10,
      nextMeeting: "2025-01-31",
      probability: { cut: 5, hold: 90, hike: 5 }
    }
  ];

  const selectedPairData = forexPairs.find(p => p.symbol === selectedPair) || forexPairs[0];

  const formatPrice = (price: number, pair: string) => {
    const decimals = pair.includes('JPY') ? 3 : 5;
    return price.toFixed(decimals);
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1e9) return `$${(volume / 1e9).toFixed(2)}B`;
    if (volume >= 1e6) return `$${(volume / 1e6).toFixed(2)}M`;
    return `$${(volume / 1e3).toFixed(2)}K`;
  };

  const getTechnicalRatingColor = (rating: string) => {
    switch (rating) {
      case 'strong_buy': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'buy': return 'bg-green-500/10 text-green-300 border-green-500/30';
      case 'neutral': return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
      case 'sell': return 'bg-red-500/10 text-red-300 border-red-500/30';
      case 'strong_sell': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case 'high': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'bullish': return 'text-green-400';
      case 'bearish': return 'text-red-400';
      case 'neutral': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Globe className="h-6 w-6 text-blue-400" />
            <h1 className="text-2xl font-bold">Forex Trading</h1>
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/50">
              <Activity className="h-2.5 w-2.5 mr-1" />
              24/5 Market
            </Badge>
          </div>
          
          <div className="flex items-center space-x-3">
            <Select value={selectedPair} onValueChange={setSelectedPair}>
              <SelectTrigger className="w-32 bg-slate-800 border-slate-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {forexPairs.map(pair => (
                  <SelectItem key={pair.symbol} value={pair.symbol}>
                    {pair.symbol}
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
              <div className="text-sm text-slate-400 mb-1">Price</div>
              <div className="text-2xl font-bold text-white">
                {formatPrice(selectedPairData.price, selectedPair)}
              </div>
              <div className={`text-sm flex items-center ${selectedPairData.changePercent24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {selectedPairData.changePercent24h >= 0 ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                {selectedPairData.changePercent24h >= 0 ? '+' : ''}{selectedPairData.changePercent24h.toFixed(2)}%
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">Bid/Ask</div>
              <div className="text-lg font-bold text-white">
                {formatPrice(selectedPairData.bid, selectedPair)} / {formatPrice(selectedPairData.ask, selectedPair)}
              </div>
              <div className="text-sm text-orange-400">
                Spread: {(selectedPairData.spread * (selectedPair.includes('JPY') ? 100 : 10000)).toFixed(1)} pips
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">Daily Range</div>
              <div className="text-lg font-bold text-blue-400">
                {formatPrice(selectedPairData.low24h, selectedPair)} - {formatPrice(selectedPairData.high24h, selectedPair)}
              </div>
              <div className="text-sm text-slate-400">
                Volatility: {selectedPairData.volatility}%
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">Interest Rate Diff</div>
              <div className={`text-lg font-bold ${selectedPairData.interestRateDiff >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {selectedPairData.interestRateDiff >= 0 ? '+' : ''}{selectedPairData.interestRateDiff.toFixed(2)}%
              </div>
              <div className="text-sm text-slate-400">
                Carry Trade Signal
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="text-sm text-slate-400 mb-1">Technical Rating</div>
              <Badge className={`${getTechnicalRatingColor(selectedPairData.technicalRating)} text-sm border`}>
                {selectedPairData.technicalRating.replace('_', ' ').toUpperCase()}
              </Badge>
              <div className="text-sm text-slate-400 mt-1">
                {formatVolume(selectedPairData.volume)} volume
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Economic Calendar */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-yellow-400" />
                Economic Calendar
              </CardTitle>
              <CardDescription>
                Upcoming high-impact events affecting currency pairs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {economicEvents.map((event) => (
                  <div key={event.id} className="border border-slate-800 rounded-lg p-3 bg-slate-800/30">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <Badge className={`${getImportanceColor(event.importance)} text-xs border`}>
                          {event.importance.toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
                          {event.currency}
                        </Badge>
                        <div className={`text-xs ${getImpactColor(event.impact)}`}>
                          {event.impact}
                        </div>
                      </div>
                      <div className="text-xs text-slate-400">
                        {new Date(event.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                    
                    <div className="text-sm font-semibold text-white mb-2">{event.event}</div>
                    
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-slate-500">Forecast:</span>
                        <span className="text-white ml-1">{event.forecast}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Previous:</span>
                        <span className="text-white ml-1">{event.previous}</span>
                      </div>
                      {event.actual && (
                        <div>
                          <span className="text-slate-500">Actual:</span>
                          <span className="text-green-400 ml-1">{event.actual}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Central Bank Rates */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <Percent className="h-5 w-5 mr-2 text-green-400" />
                Central Bank Rates
              </CardTitle>
              <CardDescription>
                Current rates and meeting probabilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {centralBankRates.map((bank) => (
                  <div key={bank.currency} className="border border-slate-800 rounded-lg p-3 bg-slate-800/30">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="font-semibold text-white">{bank.country}</div>
                        <div className="text-xs text-slate-400">{bank.currency}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-white">{bank.currentRate.toFixed(2)}%</div>
                        <div className={`text-xs ${bank.currentRate > bank.previousRate ? 'text-green-400' : bank.currentRate < bank.previousRate ? 'text-red-400' : 'text-gray-400'}`}>
                          {bank.currentRate > bank.previousRate ? '↑' : bank.currentRate < bank.previousRate ? '↓' : '→'} from {bank.previousRate.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-xs text-slate-400 mb-2">
                      Next Meeting: {new Date(bank.nextMeeting).toLocaleDateString()}
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center p-2 bg-red-500/10 border border-red-500/20 rounded">
                        <div className="text-red-400">Cut</div>
                        <div className="font-semibold text-white">{bank.probability.cut}%</div>
                      </div>
                      <div className="text-center p-2 bg-gray-500/10 border border-gray-500/20 rounded">
                        <div className="text-gray-400">Hold</div>
                        <div className="font-semibold text-white">{bank.probability.hold}%</div>
                      </div>
                      <div className="text-center p-2 bg-green-500/10 border border-green-500/20 rounded">
                        <div className="text-green-400">Hike</div>
                        <div className="font-semibold text-white">{bank.probability.hike}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Technical Analysis for Selected Pair */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <BarChart3 className="h-5 w-5 mr-2 text-purple-400" />
              Technical Analysis - {selectedPair}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300">Key Levels</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Resistance:</span>
                    <span className="text-red-400 font-semibold">{formatPrice(selectedPairData.resistance, selectedPair)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Pivot Point:</span>
                    <span className="text-blue-400 font-semibold">{formatPrice(selectedPairData.pivotPoint, selectedPair)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Support:</span>
                    <span className="text-green-400 font-semibold">{formatPrice(selectedPairData.support, selectedPair)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300">Market Sentiment</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Technical Rating:</span>
                    <Badge className={`${getTechnicalRatingColor(selectedPairData.technicalRating)} text-xs border`}>
                      {selectedPairData.technicalRating.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Volatility:</span>
                    <span className={`font-semibold ${selectedPairData.volatility > 1 ? 'text-red-400' : selectedPairData.volatility > 0.7 ? 'text-yellow-400' : 'text-green-400'}`}>
                      {selectedPairData.volatility}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Trend:</span>
                    <span className={`font-semibold ${selectedPairData.changePercent24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {selectedPairData.changePercent24h >= 0 ? 'Bullish' : 'Bearish'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-300">Trading Info</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Base Currency:</span>
                    <span className="text-white font-semibold">{selectedPairData.baseCurrency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Quote Currency:</span>
                    <span className="text-white font-semibold">{selectedPairData.quoteCurrency}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Session:</span>
                    <span className="text-green-400 font-semibold">London Open</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* All Pairs Overview */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <Globe className="h-5 w-5 mr-2 text-blue-400" />
              Major Currency Pairs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="text-left py-2 text-slate-400">Pair</th>
                    <th className="text-right py-2 text-slate-400">Price</th>
                    <th className="text-right py-2 text-slate-400">24h Change</th>
                    <th className="text-right py-2 text-slate-400">Spread</th>
                    <th className="text-right py-2 text-slate-400">Rate Diff</th>
                    <th className="text-right py-2 text-slate-400">Volume</th>
                    <th className="text-right py-2 text-slate-400">Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {forexPairs.map((pair) => (
                    <tr key={pair.symbol} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                      <td className="py-3">
                        <div className="flex items-center space-x-2">
                          <Globe className="h-4 w-4 text-blue-400" />
                          <div>
                            <div className="font-semibold text-white">{pair.symbol}</div>
                            <div className="text-xs text-slate-400">{pair.baseCurrency}/{pair.quoteCurrency}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-right py-3 font-semibold text-white">
                        {formatPrice(pair.price, pair.symbol)}
                      </td>
                      <td className={`text-right py-3 font-semibold ${pair.changePercent24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {pair.changePercent24h >= 0 ? '+' : ''}{pair.changePercent24h.toFixed(2)}%
                      </td>
                      <td className="text-right py-3 text-orange-400">
                        {(pair.spread * (pair.symbol.includes('JPY') ? 100 : 10000)).toFixed(1)} pips
                      </td>
                      <td className={`text-right py-3 font-semibold ${pair.interestRateDiff >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {pair.interestRateDiff >= 0 ? '+' : ''}{pair.interestRateDiff.toFixed(2)}%
                      </td>
                      <td className="text-right py-3 text-slate-300">
                        {formatVolume(pair.volume)}
                      </td>
                      <td className="text-right py-3">
                        <Badge className={`${getTechnicalRatingColor(pair.technicalRating)} text-xs border`}>
                          {pair.technicalRating.replace('_', ' ')}
                        </Badge>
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