import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  BarChart3, 
  PieChart,
  RefreshCw,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle,
  Building,
  Bitcoin,
  Globe,
  Target,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import type { Portfolio, Brokerage } from "@shared/schema";

interface BrokerageBalance {
  brokerageId: string;
  brokerageName: string;
  type: string;
  totalBalance: number;
  availableBalance: number;
  marginUsed: number;
  marginAvailable: number;
  pnlDaily: number;
  pnlWeekly: number;
  pnlMonthly: number;
  pnlTotal: number;
  positions: Position[];
  lastUpdated: string;
}

interface Position {
  symbol: string;
  assetType: 'stock' | 'crypto-perp' | 'forex' | 'option';
  side: 'long' | 'short';
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  marketValue: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
  marginReq: number;
  leverage?: number;
}

export default function Portfolios() {
  const [selectedBrokerage, setSelectedBrokerage] = useState("all");
  const [showSensitiveData, setShowSensitiveData] = useState(true);
  const [timeframe, setTimeframe] = useState("daily");

  // Mock comprehensive brokerage data
  const brokerageBalances: BrokerageBalance[] = [
    {
      brokerageId: "1",
      brokerageName: "Interactive Brokers",
      type: "institutional",
      totalBalance: 284750.50,
      availableBalance: 128450.25,
      marginUsed: 156300.25,
      marginAvailable: 85450.00,
      pnlDaily: 4250.75,
      pnlWeekly: 12450.50,
      pnlMonthly: 28450.75,
      pnlTotal: 84750.50,
      positions: [
        {
          symbol: "AAPL",
          assetType: "stock",
          side: "long",
          quantity: 500,
          avgPrice: 185.25,
          currentPrice: 195.85,
          marketValue: 97925.00,
          unrealizedPnL: 5300.00,
          unrealizedPnLPercent: 5.71,
          marginReq: 19585.00
        },
        {
          symbol: "TSLA",
          assetType: "stock", 
          side: "short",
          quantity: 200,
          avgPrice: 255.00,
          currentPrice: 248.50,
          marketValue: -49700.00,
          unrealizedPnL: 1300.00,
          unrealizedPnLPercent: 2.55,
          marginReq: 12425.00
        }
      ],
      lastUpdated: new Date().toISOString()
    },
    {
      brokerageId: "2",
      brokerageName: "Binance",
      type: "crypto",
      totalBalance: 195450.80,
      availableBalance: 65450.30,
      marginUsed: 130000.50,
      marginAvailable: 195450.80,
      pnlDaily: -2850.25,
      pnlWeekly: 8450.75,
      pnlMonthly: 22850.50,
      pnlTotal: 45450.80,
      positions: [
        {
          symbol: "BTCUSDT",
          assetType: "crypto-perp",
          side: "long",
          quantity: 3.5,
          avgPrice: 41250.00,
          currentPrice: 43250.80,
          marketValue: 151377.80,
          unrealizedPnL: 7002.80,
          unrealizedPnLPercent: 4.85,
          marginReq: 15137.78,
          leverage: 10
        },
        {
          symbol: "ETHUSDT",
          assetType: "crypto-perp",
          side: "short",
          quantity: 15.0,
          avgPrice: 2750.00,
          currentPrice: 2650.45,
          marketValue: -39756.75,
          unrealizedPnL: 1492.25,
          unrealizedPnLPercent: 3.62,
          marginReq: 7951.35,
          leverage: 5
        }
      ],
      lastUpdated: new Date().toISOString()
    },
    {
      brokerageId: "3",
      brokerageName: "OANDA",
      type: "forex",
      totalBalance: 125850.00,
      availableBalance: 85450.00,
      marginUsed: 40400.00,
      marginAvailable: 125850.00,
      pnlDaily: 850.25,
      pnlWeekly: -1250.75,
      pnlMonthly: 5850.25,
      pnlTotal: 25850.00,
      positions: [
        {
          symbol: "EURUSD",
          assetType: "forex",
          side: "long",
          quantity: 100000,
          avgPrice: 1.0825,
          currentPrice: 1.0845,
          marketValue: 108450.00,
          unrealizedPnL: 200.00,
          unrealizedPnLPercent: 0.18,
          marginReq: 3253.50,
          leverage: 30
        },
        {
          symbol: "GBPJPY",
          assetType: "forex",
          side: "short",
          quantity: 50000,
          avgPrice: 189.50,
          currentPrice: 187.42,
          marketValue: -93710.00,
          unrealizedPnL: 1040.00,
          unrealizedPnLPercent: 1.10,
          marginReq: 2811.30,
          leverage: 30
        }
      ],
      lastUpdated: new Date().toISOString()
    },
    {
      brokerageId: "4",
      brokerageName: "TastyTrade",
      type: "retail",
      totalBalance: 85250.00,
      availableBalance: 45250.00,
      marginUsed: 40000.00,
      marginAvailable: 85250.00,
      pnlDaily: 1250.50,
      pnlWeekly: 3850.25,
      pnlMonthly: 8250.75,
      pnlTotal: 15250.00,
      positions: [
        {
          symbol: "AAPL250131C00200000",
          assetType: "option",
          side: "long",
          quantity: 25,
          avgPrice: 2.50,
          currentPrice: 2.85,
          marketValue: 7125.00,
          unrealizedPnL: 875.00,
          unrealizedPnLPercent: 14.00,
          marginReq: 0
        },
        {
          symbol: "TSLA250228P00240000",
          assetType: "option",
          side: "short",
          quantity: 10,
          avgPrice: 8.50,
          currentPrice: 6.25,
          marketValue: -6250.00,
          unrealizedPnL: 2250.00,
          unrealizedPnLPercent: 26.47,
          marginReq: 12500.00
        }
      ],
      lastUpdated: new Date().toISOString()
    },
    {
      brokerageId: "5",
      brokerageName: "Charles Schwab",
      type: "retail",
      totalBalance: 165450.75,
      availableBalance: 95450.75,
      marginUsed: 70000.00,
      marginAvailable: 165450.75,
      pnlDaily: 2450.25,
      pnlWeekly: 5850.50,
      pnlMonthly: 15450.75,
      pnlTotal: 65450.75,
      positions: [
        {
          symbol: "SPY",
          assetType: "stock",
          side: "long",
          quantity: 250,
          avgPrice: 485.00,
          currentPrice: 492.75,
          marketValue: 123187.50,
          unrealizedPnL: 1937.50,
          unrealizedPnLPercent: 1.60,
          marginReq: 24637.50
        },
        {
          symbol: "QQQ",
          assetType: "stock",
          side: "long",
          quantity: 150,
          avgPrice: 420.00,
          currentPrice: 425.85,
          marketValue: 63877.50,
          unrealizedPnL: 877.50,
          unrealizedPnLPercent: 1.39,
          marginReq: 12775.50
        }
      ],
      lastUpdated: new Date().toISOString()
    }
  ];

  const totalPortfolioValue = brokerageBalances.reduce((sum, b) => sum + b.totalBalance, 0);
  const totalPnL = brokerageBalances.reduce((sum, b) => sum + b.pnlTotal, 0);
  const totalDailyPnL = brokerageBalances.reduce((sum, b) => sum + b.pnlDaily, 0);

  const filteredBalances = selectedBrokerage === "all" 
    ? brokerageBalances 
    : brokerageBalances.filter(b => b.brokerageId === selectedBrokerage);

  const formatCurrency = (amount: number) => {
    if (!showSensitiveData) return "****";
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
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

  const getBrokerageTypeColor = (type: string) => {
    switch (type) {
      case 'institutional': return 'bg-purple-500/20 text-purple-400 border-purple-500/50';
      case 'crypto': return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
      case 'forex': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'retail': return 'bg-green-500/20 text-green-400 border-green-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Wallet className="h-6 w-6 text-green-400" />
            <h1 className="text-2xl font-bold">Portfolio & P&L</h1>
          </div>
          
          <div className="flex items-center space-x-3">
            <Select value={selectedBrokerage} onValueChange={setSelectedBrokerage}>
              <SelectTrigger className="w-48 bg-slate-800 border-slate-700">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Brokerages</SelectItem>
                {brokerageBalances.map(b => (
                  <SelectItem key={b.brokerageId} value={b.brokerageId}>
                    {b.brokerageName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSensitiveData(!showSensitiveData)}
              className="border-slate-700"
            >
              {showSensitiveData ? <EyeOff className="h-4 w-4 mr-1" /> : <Eye className="h-4 w-4 mr-1" />}
              {showSensitiveData ? 'Hide' : 'Show'}
            </Button>
            
            <Button variant="outline" size="sm" className="border-slate-700">
              <RefreshCw className="h-4 w-4 mr-1" />
              Sync
            </Button>
          </div>
        </div>

        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Total Portfolio</div>
                  <div className="text-2xl font-bold text-white">
                    {formatCurrency(totalPortfolioValue)}
                  </div>
                </div>
                <DollarSign className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Daily P&L</div>
                  <div className={`text-2xl font-bold ${totalDailyPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {totalDailyPnL >= 0 ? '+' : ''}{formatCurrency(totalDailyPnL)}
                  </div>
                </div>
                {totalDailyPnL >= 0 ? 
                  <TrendingUp className="h-8 w-8 text-green-400" /> : 
                  <TrendingDown className="h-8 w-8 text-red-400" />
                }
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Total P&L</div>
                  <div className={`text-2xl font-bold ${totalPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {totalPnL >= 0 ? '+' : ''}{formatCurrency(totalPnL)}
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
                  <div className="text-sm text-slate-400">Active Brokerages</div>
                  <div className="text-2xl font-bold text-white">
                    {brokerageBalances.length}
                  </div>
                </div>
                <Building className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Brokerage Breakdown */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold flex items-center">
              <Building className="h-5 w-5 mr-2 text-blue-400" />
              Brokerage Accounts
            </h2>
            
            {filteredBalances.map((brokerage) => (
              <Card key={brokerage.brokerageId} className="bg-slate-900/50 border-slate-800">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{brokerage.brokerageName}</CardTitle>
                    <Badge className={`${getBrokerageTypeColor(brokerage.type)} text-xs border`}>
                      {brokerage.type.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-slate-400">Total Balance</div>
                      <div className="text-lg font-bold text-white">
                        {formatCurrency(brokerage.totalBalance)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-400">Available</div>
                      <div className="text-lg font-bold text-green-400">
                        {formatCurrency(brokerage.availableBalance)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-400">Margin Used</div>
                      <div className="text-lg font-bold text-orange-400">
                        {formatCurrency(brokerage.marginUsed)}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-400">Daily P&L</div>
                      <div className={`text-lg font-bold ${brokerage.pnlDaily >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {brokerage.pnlDaily >= 0 ? '+' : ''}{formatCurrency(brokerage.pnlDaily)}
                      </div>
                    </div>
                  </div>

                  {/* Margin Usage */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-slate-400 mb-1">
                      <span>Margin Usage</span>
                      <span>{((brokerage.marginUsed / brokerage.marginAvailable) * 100).toFixed(1)}%</span>
                    </div>
                    <Progress 
                      value={(brokerage.marginUsed / brokerage.marginAvailable) * 100} 
                      className="h-2"
                    />
                  </div>

                  {/* P&L Breakdown */}
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="text-center p-2 bg-slate-800/50 rounded">
                      <div className="text-slate-400">Weekly</div>
                      <div className={`font-semibold ${brokerage.pnlWeekly >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {brokerage.pnlWeekly >= 0 ? '+' : ''}{formatCurrency(brokerage.pnlWeekly)}
                      </div>
                    </div>
                    <div className="text-center p-2 bg-slate-800/50 rounded">
                      <div className="text-slate-400">Monthly</div>
                      <div className={`font-semibold ${brokerage.pnlMonthly >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {brokerage.pnlMonthly >= 0 ? '+' : ''}{formatCurrency(brokerage.pnlMonthly)}
                      </div>
                    </div>
                    <div className="text-center p-2 bg-slate-800/50 rounded">
                      <div className="text-slate-400">Total</div>
                      <div className={`font-semibold ${brokerage.pnlTotal >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {brokerage.pnlTotal >= 0 ? '+' : ''}{formatCurrency(brokerage.pnlTotal)}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Positions */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold flex items-center">
              <PieChart className="h-5 w-5 mr-2 text-green-400" />
              Active Positions
            </h2>
            
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-4">
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {filteredBalances.flatMap(b => 
                    b.positions.map((position, index) => (
                      <div key={`${b.brokerageId}-${index}`} className="border border-slate-800 rounded-lg p-3 bg-slate-800/30">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {getAssetIcon(position.assetType)}
                            <div>
                              <div className="font-semibold text-sm text-white">{position.symbol}</div>
                              <div className="text-xs text-slate-400">{b.brokerageName}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={`${position.side === 'long' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'} text-xs`}>
                              {position.side.toUpperCase()}
                            </Badge>
                            {position.leverage && (
                              <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
                                {position.leverage}x
                              </Badge>
                            )}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-3 gap-2 text-xs mb-2">
                          <div>
                            <span className="text-slate-500">Qty:</span>
                            <span className="text-white ml-1">{position.quantity}</span>
                          </div>
                          <div>
                            <span className="text-slate-500">Avg:</span>
                            <span className="text-white ml-1">{formatCurrency(position.avgPrice)}</span>
                          </div>
                          <div>
                            <span className="text-slate-500">Current:</span>
                            <span className="text-white ml-1">{formatCurrency(position.currentPrice)}</span>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center text-xs">
                          <div>
                            <span className="text-slate-500">Market Value:</span>
                            <span className="text-white ml-1">{formatCurrency(Math.abs(position.marketValue))}</span>
                          </div>
                          <div className="text-right">
                            <div className={`font-semibold ${position.unrealizedPnL >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {position.unrealizedPnL >= 0 ? '+' : ''}{formatCurrency(position.unrealizedPnL)}
                            </div>
                            <div className={`text-xs ${position.unrealizedPnLPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                              ({position.unrealizedPnLPercent >= 0 ? '+' : ''}{position.unrealizedPnLPercent.toFixed(2)}%)
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}