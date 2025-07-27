import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Bot, 
  Settings, 
  Play,
  Pause,
  Square,
  Plus,
  Edit,
  Trash2,
  Activity,
  BarChart3,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Brain,
  Target,
  Shield,
  DollarSign,
  Percent,
  Timer,
  Copy
} from "lucide-react";
import type { TradingAgent } from "@shared/schema";

interface AgentConfig {
  id: string;
  name: string;
  type: 'momentum' | 'mean-reversion' | 'arbitrage' | 'news-sentiment' | 'risk-management';
  status: 'active' | 'paused' | 'learning' | 'disabled';
  strategy: string;
  assignedCapital: number;
  maxPositionSize: number;
  stopLoss: number;
  takeProfitRatio: number;
  maxDailyLoss: number;
  leverage: number;
  indicators: string[];
  symbols: string[];
  timeframes: string[];
  riskLevel: 'conservative' | 'moderate' | 'aggressive';
  autoRebalance: boolean;
  newsEnabled: boolean;
  backtestResults?: {
    totalReturn: number;
    sharpeRatio: number;
    maxDrawdown: number;
    winRate: number;
  };
}

export default function Agents() {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  
  const queryClient = useQueryClient();

  // Mock comprehensive agent configurations
  const agentConfigs: AgentConfig[] = [
    {
      id: "1",
      name: "Crypto Momentum Master",
      type: "momentum",
      status: "active",
      strategy: "Multi-timeframe momentum with funding rate arbitrage across BTC/ETH perpetuals",
      assignedCapital: 250000,
      maxPositionSize: 50000,
      stopLoss: 1.5,
      takeProfitRatio: 3.0,
      maxDailyLoss: 2500,
      leverage: 10,
      indicators: ["RSI", "MACD", "Bollinger Bands"],
      symbols: ["BTCUSDT", "ETHUSDT", "ADAUSDT"],
      timeframes: ["5m", "15m", "1h"],
      riskLevel: "aggressive",
      autoRebalance: true,
      newsEnabled: true,
      backtestResults: {
        totalReturn: 34.2,
        sharpeRatio: 2.15,
        maxDrawdown: -6.8,
        winRate: 74.2
      }
    },
    {
      id: "2",
      name: "Forex Carry Trader",
      type: "arbitrage",
      status: "active",
      strategy: "Interest rate differential exploitation with correlation matrix analysis",
      assignedCapital: 200000,
      maxPositionSize: 100000,
      stopLoss: 0.8,
      takeProfitRatio: 2.0,
      maxDailyLoss: 1500,
      leverage: 30,
      indicators: ["Interest Rate Differential", "Economic Calendar", "COT Data"],
      symbols: ["EURUSD", "GBPJPY", "AUDJPY", "NZDUSD"],
      timeframes: ["1h", "4h", "1d"],
      riskLevel: "moderate",
      autoRebalance: true,
      newsEnabled: true,
      backtestResults: {
        totalReturn: 21.1,
        sharpeRatio: 1.85,
        maxDrawdown: -4.2,
        winRate: 68.9
      }
    },
    {
      id: "3",
      name: "Options Gamma Scalper",
      type: "mean-reversion",
      status: "learning",
      strategy: "Delta-neutral gamma scalping with implied volatility rank filtering",
      assignedCapital: 150000,
      maxPositionSize: 25000,
      stopLoss: 2.0,
      takeProfitRatio: 1.5,
      maxDailyLoss: 1000,
      leverage: 1,
      indicators: ["Gamma Exposure", "Implied Volatility Rank", "Delta"],
      symbols: ["AAPL", "TSLA", "QQQ", "SPY"],
      timeframes: ["1m", "5m", "15m"],
      riskLevel: "conservative",
      autoRebalance: false,
      newsEnabled: true,
      backtestResults: {
        totalReturn: 19.1,
        sharpeRatio: 1.62,
        maxDrawdown: -8.9,
        winRate: 71.5
      }
    },
    {
      id: "4",
      name: "News Sentiment Reactor",
      type: "news-sentiment",
      status: "paused",
      strategy: "Real-time news sentiment analysis with social media correlation",
      assignedCapital: 100000,
      maxPositionSize: 20000,
      stopLoss: 1.0,
      takeProfitRatio: 2.5,
      maxDailyLoss: 1200,
      leverage: 5,
      indicators: ["Sentiment Score", "Social Volume", "News Impact"],
      symbols: ["BTCUSDT", "TSLA", "AAPL", "EURUSD"],
      timeframes: ["1m", "5m"],
      riskLevel: "aggressive",
      autoRebalance: true,
      newsEnabled: true,
      backtestResults: {
        totalReturn: 42.7,
        sharpeRatio: 1.95,
        maxDrawdown: -12.3,
        winRate: 65.8
      }
    }
  ];

  const [newAgentConfig, setNewAgentConfig] = useState<Partial<AgentConfig>>({
    name: "",
    type: "momentum",
    assignedCapital: 50000,
    maxPositionSize: 10000,
    stopLoss: 2.0,
    takeProfitRatio: 2.0,
    maxDailyLoss: 500,
    leverage: 1,
    riskLevel: "moderate",
    autoRebalance: true,
    newsEnabled: false
  });

  const handleAgentAction = (agentId: string, action: 'start' | 'pause' | 'stop') => {
    console.log(`${action} agent ${agentId}`);
    // In real implementation, this would call API
  };

  const handleDeleteAgent = (agentId: string) => {
    console.log(`Delete agent ${agentId}`);
    // In real implementation, this would call API
  };

  const handleCloneAgent = (agentId: string) => {
    const agent = agentConfigs.find(a => a.id === agentId);
    if (agent) {
      setNewAgentConfig({
        ...agent,
        name: `${agent.name} (Copy)`,
        id: undefined
      });
      setIsCreateModalOpen(true);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'paused': return <Pause className="h-4 w-4 text-yellow-400" />;
      case 'learning': return <Clock className="h-4 w-4 text-blue-400" />;
      case 'disabled': return <Square className="h-4 w-4 text-gray-400" />;
      default: return <AlertTriangle className="h-4 w-4 text-red-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'paused': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'learning': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'disabled': return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
      default: return 'bg-red-500/20 text-red-400 border-red-500/50';
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'conservative': return 'text-green-400';
      case 'moderate': return 'text-yellow-400';
      case 'aggressive': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Bot className="h-6 w-6 text-blue-400" />
            <h1 className="text-2xl font-bold">Trading Agents</h1>
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/50">
              {agentConfigs.filter(a => a.status === 'active').length} Active
            </Badge>
          </div>
          
          <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-1" />
                Create Agent
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Trading Agent</DialogTitle>
                <DialogDescription>
                  Configure a new autonomous trading agent with custom parameters
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4 max-h-96 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Agent Name</Label>
                    <Input
                      value={newAgentConfig.name || ""}
                      onChange={(e) => setNewAgentConfig(prev => ({ ...prev, name: e.target.value }))}
                      className="bg-slate-800 border-slate-700"
                      placeholder="Enter agent name"
                    />
                  </div>
                  
                  <div>
                    <Label>Strategy Type</Label>
                    <Select 
                      value={newAgentConfig.type} 
                      onValueChange={(value) => setNewAgentConfig(prev => ({ ...prev, type: value as any }))}
                    >
                      <SelectTrigger className="bg-slate-800 border-slate-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="momentum">Momentum</SelectItem>
                        <SelectItem value="mean-reversion">Mean Reversion</SelectItem>
                        <SelectItem value="arbitrage">Arbitrage</SelectItem>
                        <SelectItem value="news-sentiment">News Sentiment</SelectItem>
                        <SelectItem value="risk-management">Risk Management</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Assigned Capital ($)</Label>
                    <Input
                      type="number"
                      value={newAgentConfig.assignedCapital || 0}
                      onChange={(e) => setNewAgentConfig(prev => ({ ...prev, assignedCapital: Number(e.target.value) }))}
                      className="bg-slate-800 border-slate-700"
                    />
                  </div>
                  
                  <div>
                    <Label>Max Position Size ($)</Label>
                    <Input
                      type="number"
                      value={newAgentConfig.maxPositionSize || 0}
                      onChange={(e) => setNewAgentConfig(prev => ({ ...prev, maxPositionSize: Number(e.target.value) }))}
                      className="bg-slate-800 border-slate-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Stop Loss (%)</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={newAgentConfig.stopLoss || 0}
                      onChange={(e) => setNewAgentConfig(prev => ({ ...prev, stopLoss: Number(e.target.value) }))}
                      className="bg-slate-800 border-slate-700"
                    />
                  </div>
                  
                  <div>
                    <Label>Take Profit Ratio</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={newAgentConfig.takeProfitRatio || 0}
                      onChange={(e) => setNewAgentConfig(prev => ({ ...prev, takeProfitRatio: Number(e.target.value) }))}
                      className="bg-slate-800 border-slate-700"
                    />
                  </div>
                  
                  <div>
                    <Label>Max Daily Loss ($)</Label>
                    <Input
                      type="number"
                      value={newAgentConfig.maxDailyLoss || 0}
                      onChange={(e) => setNewAgentConfig(prev => ({ ...prev, maxDailyLoss: Number(e.target.value) }))}
                      className="bg-slate-800 border-slate-700"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Risk Level</Label>
                    <Select 
                      value={newAgentConfig.riskLevel} 
                      onValueChange={(value) => setNewAgentConfig(prev => ({ ...prev, riskLevel: value as any }))}
                    >
                      <SelectTrigger className="w-32 bg-slate-800 border-slate-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conservative">Conservative</SelectItem>
                        <SelectItem value="moderate">Moderate</SelectItem>
                        <SelectItem value="aggressive">Aggressive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Auto Rebalance</Label>
                    <Switch
                      checked={newAgentConfig.autoRebalance || false}
                      onCheckedChange={(checked) => setNewAgentConfig(prev => ({ ...prev, autoRebalance: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>News Integration</Label>
                    <Switch
                      checked={newAgentConfig.newsEnabled || false}
                      onCheckedChange={(checked) => setNewAgentConfig(prev => ({ ...prev, newsEnabled: checked }))}
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Create Agent
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Agent Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {agentConfigs.map((agent) => (
            <Card key={agent.id} className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center">
                    <Bot className="h-5 w-5 mr-2 text-blue-400" />
                    {agent.name}
                  </CardTitle>
                  <div className="flex items-center space-x-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleCloneAgent(agent.id)}
                      className="h-6 w-6 p-0"
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setSelectedAgent(agent.id);
                        setIsConfigModalOpen(true);
                      }}
                      className="h-6 w-6 p-0"
                    >
                      <Settings className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <Badge className={`${getStatusColor(agent.status)} text-xs border`}>
                    {getStatusIcon(agent.status)}
                    <span className="ml-1 capitalize">{agent.status}</span>
                  </Badge>
                  <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
                    {agent.type.replace('-', ' ')}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-400">{agent.strategy}</p>
                
                {/* Performance Metrics */}
                {agent.backtestResults && (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-slate-800/50 p-2 rounded">
                      <div className="text-slate-500">Total Return</div>
                      <div className="font-semibold text-green-400">
                        +{agent.backtestResults.totalReturn}%
                      </div>
                    </div>
                    <div className="bg-slate-800/50 p-2 rounded">
                      <div className="text-slate-500">Sharpe Ratio</div>
                      <div className="font-semibold text-white">
                        {agent.backtestResults.sharpeRatio}
                      </div>
                    </div>
                    <div className="bg-slate-800/50 p-2 rounded">
                      <div className="text-slate-500">Max Drawdown</div>
                      <div className="font-semibold text-red-400">
                        {agent.backtestResults.maxDrawdown}%
                      </div>
                    </div>
                    <div className="bg-slate-800/50 p-2 rounded">
                      <div className="text-slate-500">Win Rate</div>
                      <div className="font-semibold text-white">
                        {agent.backtestResults.winRate}%
                      </div>
                    </div>
                  </div>
                )}

                {/* Configuration Summary */}
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Capital:</span>
                    <span className="text-white">${agent.assignedCapital.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Risk Level:</span>
                    <span className={getRiskLevelColor(agent.riskLevel)}>
                      {agent.riskLevel}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Max Loss:</span>
                    <span className="text-red-400">${agent.maxDailyLoss}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Leverage:</span>
                    <span className="text-white">{agent.leverage}x</span>
                  </div>
                </div>

                {/* Symbols */}
                <div>
                  <div className="text-xs text-slate-500 mb-1">Trading Symbols:</div>
                  <div className="flex flex-wrap gap-1">
                    {agent.symbols.slice(0, 3).map(symbol => (
                      <Badge key={symbol} variant="outline" className="text-xs border-slate-600 text-slate-300">
                        {symbol}
                      </Badge>
                    ))}
                    {agent.symbols.length > 3 && (
                      <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
                        +{agent.symbols.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                  <div className="flex space-x-1">
                    {agent.status === 'active' ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleAgentAction(agent.id, 'pause')}
                        className="h-7 px-2 text-xs border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10"
                      >
                        <Pause className="h-3 w-3 mr-1" />
                        Pause
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleAgentAction(agent.id, 'start')}
                        className="h-7 px-2 text-xs border-green-500/50 text-green-400 hover:bg-green-500/10"
                      >
                        <Play className="h-3 w-3 mr-1" />
                        Start
                      </Button>
                    )}
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleAgentAction(agent.id, 'stop')}
                      className="h-7 px-2 text-xs border-red-500/50 text-red-400 hover:bg-red-500/10"
                    >
                      <Square className="h-3 w-3" />
                    </Button>
                  </div>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteAgent(agent.id)}
                    className="h-7 w-7 p-0 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Total Capital</div>
                  <div className="text-2xl font-bold text-white">
                    ${agentConfigs.reduce((sum, a) => sum + a.assignedCapital, 0).toLocaleString()}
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
                  <div className="text-sm text-slate-400">Avg Return</div>
                  <div className="text-2xl font-bold text-green-400">
                    +{(agentConfigs.reduce((sum, a) => sum + (a.backtestResults?.totalReturn || 0), 0) / agentConfigs.length).toFixed(1)}%
                  </div>
                </div>
                <TrendingUp className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Avg Sharpe</div>
                  <div className="text-2xl font-bold text-blue-400">
                    {(agentConfigs.reduce((sum, a) => sum + (a.backtestResults?.sharpeRatio || 0), 0) / agentConfigs.length).toFixed(2)}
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
                  <div className="text-sm text-slate-400">Risk Score</div>
                  <div className="text-2xl font-bold text-yellow-400">
                    {((agentConfigs.filter(a => a.riskLevel === 'aggressive').length * 3 + 
                       agentConfigs.filter(a => a.riskLevel === 'moderate').length * 2 + 
                       agentConfigs.filter(a => a.riskLevel === 'conservative').length * 1) / agentConfigs.length).toFixed(1)}
                  </div>
                </div>
                <Shield className="h-8 w-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}