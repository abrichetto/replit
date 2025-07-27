import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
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
  Pause
} from "lucide-react";
import type { DashboardMetrics, Trader, StockData, TradingAgent } from "@shared/schema";

export default function Home() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1d");

  // Fetch dashboard metrics
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
  });

  // Fetch traders
  const { data: traders, isLoading: tradersLoading } = useQuery({
    queryKey: ["/api/traders"],
  });

  // Fetch stocks
  const { data: stocks, isLoading: stocksLoading } = useQuery({
    queryKey: ["/api/stocks"],
  });

  // Mock trading agents data (would come from API)
  const mockAgents: TradingAgent[] = [
    {
      id: "1",
      name: "Momentum Master",
      type: "momentum",
      status: "active",
      strategy: "Follow strong price trends with dynamic position sizing",
      performance: {
        totalPnL: 45230.50,
        winRate: 72.5,
        sharpeRatio: 1.85,
        maxDrawdown: -8.2,
        tradesExecuted: 156
      },
      riskParameters: {
        maxPositionSize: 10000,
        stopLoss: 2.0,
        takeProfitRatio: 3.0,
        maxDailyLoss: 500
      },
      assignedCapital: 100000,
      lastAction: "Bought 100 AAPL @ $195.85",
      createdAt: "2024-01-15T10:00:00Z",
      lastUpdated: new Date().toISOString()
    },
    {
      id: "2", 
      name: "Mean Reversion Pro",
      type: "mean-reversion",
      status: "active",
      strategy: "Identify overbought/oversold conditions for contrarian trades",
      performance: {
        totalPnL: 32150.75,
        winRate: 68.3,
        sharpeRatio: 1.62,
        maxDrawdown: -12.1,
        tradesExecuted: 203
      },
      riskParameters: {
        maxPositionSize: 15000,
        stopLoss: 1.5,
        takeProfitRatio: 2.5,
        maxDailyLoss: 750
      },
      assignedCapital: 150000,
      lastAction: "Sold 200 TSLA @ $248.50",
      createdAt: "2024-01-20T14:30:00Z",
      lastUpdated: new Date(Date.now() - 300000).toISOString()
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'learning': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4" />;
      case 'paused': return <Pause className="h-4 w-4" />;
      case 'learning': return <Clock className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Brain className="h-8 w-8 text-blue-600" />
            <h1 className="text-xl font-semibold text-gray-900">Agentic Quant Platform</h1>
            <Badge className="bg-blue-100 text-blue-800">
              <Activity className="h-3 w-3 mr-1" />
              Live Trading
            </Badge>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="outline" className="text-green-600 border-green-200">
              Market Open
            </Badge>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        {/* Dashboard Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {metricsLoading ? (
            [...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-8 w-full mb-2" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
              </Card>
            ))
          ) : (
            <>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total P&L</p>
                      <p className="text-2xl font-bold text-green-600">
                        {metrics ? formatCurrency(metrics.totalPnL) : formatCurrency(24000)}
                      </p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active Agents</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {metrics?.activeAgents || mockAgents.filter(a => a.status === 'active').length}
                      </p>
                    </div>
                    <Bot className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Win Rate</p>
                      <p className="text-2xl font-bold text-purple-600">
                        {metrics?.avgWinRate ? `${metrics.avgWinRate.toFixed(1)}%` : "70.4%"}
                      </p>
                    </div>
                    <BarChart3 className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Daily Volume</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {metrics ? formatCurrency(metrics.totalVolume) : formatCurrency(2850000)}
                      </p>
                    </div>
                    <DollarSign className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Trading Agents */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bot className="h-5 w-5 mr-2 text-blue-600" />
                  Trading Agents
                </CardTitle>
                <CardDescription>
                  Autonomous agents executing quantitative trading strategies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockAgents.map((agent) => (
                    <div key={agent.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <h3 className="font-semibold text-gray-900">{agent.name}</h3>
                          <Badge className={getStatusColor(agent.status)}>
                            {getStatusIcon(agent.status)}
                            <span className="ml-1 capitalize">{agent.status}</span>
                          </Badge>
                          <Badge variant="outline">{agent.type}</Badge>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Settings className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant={agent.status === 'active' ? 'destructive' : 'default'}>
                            {agent.status === 'active' ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                          </Button>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">{agent.strategy}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">P&L</p>
                          <p className={`font-semibold ${agent.performance.totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {formatCurrency(agent.performance.totalPnL)}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Win Rate</p>
                          <p className="font-semibold">{agent.performance.winRate}%</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Sharpe Ratio</p>
                          <p className="font-semibold">{agent.performance.sharpeRatio}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Trades</p>
                          <p className="font-semibold">{agent.performance.tradesExecuted}</p>
                        </div>
                      </div>
                      
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <p className="text-xs text-gray-500">Last Action:</p>
                        <p className="text-sm text-gray-700">{agent.lastAction}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Market Overview & Quick Stats */}
          <div className="space-y-6">
            {/* Market Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-green-600" />
                  Market Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                {stocksLoading ? (
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="flex justify-between">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-20" />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {(stocks || [
                      { symbol: "AAPL", price: 195.85, changePercent: 1.27 },
                      { symbol: "TSLA", price: 248.50, changePercent: -2.07 },
                      { symbol: "MSFT", price: 378.90, changePercent: 0.85 }
                    ]).map((stock: any) => (
                      <div key={stock.symbol} className="flex items-center justify-between">
                        <span className="font-medium">{stock.symbol}</span>
                        <div className="text-right">
                          <p className="font-semibold">${stock.price}</p>
                          <p className={`text-sm ${stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Top Performers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2 text-purple-600" />
                  Top Performers
                </CardTitle>
              </CardHeader>
              <CardContent>
                {tradersLoading ? (
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <Skeleton key={i} className="h-10 w-full" />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {(traders || []).slice(0, 3).map((trader: Trader, index: number) => (
                      <div key={trader.id} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
                        <div className="flex items-center space-x-2">
                          <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-semibold">
                            {index + 1}
                          </span>
                          <span className="font-medium text-sm">{trader.name}</span>
                        </div>
                        <span className="text-green-600 font-semibold text-sm">
                          {formatCurrency(trader.pnl)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Risk Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-orange-600" />
                  Risk Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Portfolio VaR</span>
                    <span className="font-semibold text-red-600">-$12,450</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Max Drawdown</span>
                    <span className="font-semibold text-orange-600">-8.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Beta to Market</span>
                    <span className="font-semibold">1.15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Leverage Ratio</span>
                    <span className="font-semibold">2.3x</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}