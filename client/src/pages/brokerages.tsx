        import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Building, 
  Plus,
  Settings,
  CheckCircle,
  AlertTriangle,
  Clock,
  Wifi,
  WifiOff,
  Key,
  Shield,
  DollarSign,
  Activity,
  RefreshCw,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Link
} from "lucide-react";
import type { Brokerage } from "@shared/schema";

interface BrokerageConnection {
  id: string;
  name: string;
  type: 'institutional' | 'retail' | 'crypto' | 'forex';
  status: 'connected' | 'disconnected' | 'error' | 'pending';
  apiEndpoint: string;
  hasApiKey: boolean;
  hasSecrets: boolean;
  lastSync: string;
  features: string[];
  commissionRate: number;
  marginRate: number;
  supportedAssets: string[];
  connectionHealth: number;
  latency: number;
  rateLimit: {
    requests: number;
    window: string;
    remaining: number;
  };
  credentials: {
    apiKey?: string;
    secretKey?: string;
    passphrase?: string;
    sandbox: boolean;
  };
}

interface NewBrokerageConfig {
  name: string;
  type: string;
  apiEndpoint: string;
  apiKey: string;
  secretKey: string;
  passphrase?: string;
  sandbox: boolean;
}

export default function Brokerages() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedConnection, setSelectedConnection] = useState<string | null>(null);
  const [showSecrets, setShowSecrets] = useState(false);
  const [isTestingConnection, setIsTestingConnection] = useState<string | null>(null);

  const queryClient = useQueryClient();

  // Mock comprehensive brokerage connections
  const brokerageConnections: BrokerageConnection[] = [
    {
      id: "1",
      name: "Interactive Brokers",
      type: "institutional",
      status: "connected",
      apiEndpoint: "https://api.ibkr.com/v1/",
      hasApiKey: true,
      hasSecrets: true,
      lastSync: new Date(Date.now() - 120000).toISOString(),
      features: ["Stocks", "Options", "Futures", "Forex", "Bonds"],
      commissionRate: 0.005,
      marginRate: 1.5,
      supportedAssets: ["US Stocks", "Options", "Futures", "Forex"],
      connectionHealth: 98,
      latency: 45,
      rateLimit: {
        requests: 100,
        window: "1m",
        remaining: 87
      },
      credentials: {
        apiKey: "IB_API_****8901",
        secretKey: "IB_SECRET_****5678",
        sandbox: false
      }
    },
    {
      id: "2",
      name: "Binance",
      type: "crypto",
      status: "connected",
      apiEndpoint: "https://api.binance.com/api/v3/",
      hasApiKey: true,
      hasSecrets: true,
      lastSync: new Date(Date.now() - 30000).toISOString(),
      features: ["Spot Trading", "Perpetual Futures", "Options", "Margin"],
      commissionRate: 0.001,
      marginRate: 0.02,
      supportedAssets: ["Crypto Spot", "Crypto Futures"],
      connectionHealth: 95,
      latency: 180,
      rateLimit: {
        requests: 1200,
        window: "1m",
        remaining: 1156
      },
      credentials: {
        apiKey: "BINANCE_****7890",
        secretKey: "BINANCE_****4567",
        sandbox: false
      }
    },
    {
      id: "3",
      name: "OANDA",
      type: "forex",
      status: "connected",
      apiEndpoint: "https://api-fxtrade.oanda.com/v3/",
      hasApiKey: true,
      hasSecrets: true,
      lastSync: new Date(Date.now() - 180000).toISOString(),
      features: ["Major Pairs", "Minor Pairs", "Exotics", "CFDs"],
      commissionRate: 0,
      marginRate: 0.033,
      supportedAssets: ["Forex", "CFDs", "Commodities"],
      connectionHealth: 92,
      latency: 125,
      rateLimit: {
        requests: 100,
        window: "1s",
        remaining: 73
      },
      credentials: {
        apiKey: "OANDA_****2345",
        secretKey: "OANDA_****9012",
        sandbox: false
      }
    },
    {
      id: "4",
      name: "TastyTrade",
      type: "retail",
      status: "error",
      apiEndpoint: "https://api.tastytrade.com/",
      hasApiKey: true,
      hasSecrets: false,
      lastSync: new Date(Date.now() - 900000).toISOString(),
      features: ["Stocks", "Options", "Futures"],
      commissionRate: 0,
      marginRate: 6.75,
      supportedAssets: ["US Stocks", "Options"],
      connectionHealth: 0,
      latency: 0,
      rateLimit: {
        requests: 120,
        window: "1m",
        remaining: 0
      },
      credentials: {
        apiKey: "TASTY_****6789",
        sandbox: true
      }
    },
    {
      id: "5",
      name: "Charles Schwab",
      type: "retail",
      status: "pending",
      apiEndpoint: "https://api.schwabapi.com/v1/",
      hasApiKey: false,
      hasSecrets: false,
      lastSync: new Date(Date.now() - 3600000).toISOString(),
      features: ["Stocks", "ETFs", "Mutual Funds", "Options"],
      commissionRate: 0,
      marginRate: 8.5,
      supportedAssets: ["US Stocks", "ETFs"],
      connectionHealth: 0,
      latency: 0,
      rateLimit: {
        requests: 120,
        window: "1m",
        remaining: 120
      },
      credentials: {
        sandbox: true
      }
    }
  ];

  const [newBrokerage, setNewBrokerage] = useState<NewBrokerageConfig>({
    name: "",
    type: "retail",
    apiEndpoint: "",
    apiKey: "",
    secretKey: "",
    passphrase: "",
    sandbox: true
  });

  const handleTestConnection = async (connectionId: string) => {
    setIsTestingConnection(connectionId);
    // Simulate connection test
    setTimeout(() => {
      setIsTestingConnection(null);
      console.log(`Tested connection for ${connectionId}`);
    }, 2000);
  };

  const handleAddBrokerage = () => {
    console.log("Adding new brokerage:", newBrokerage);
    // In real implementation, this would call API
    setIsAddModalOpen(false);
    setNewBrokerage({
      name: "",
      type: "retail",
      apiEndpoint: "",
      apiKey: "",
      secretKey: "",
      passphrase: "",
      sandbox: true
    });
  };

  const handleDeleteConnection = (connectionId: string) => {
    console.log(`Delete connection ${connectionId}`);
    // In real implementation, this would call API
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected': return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'error': return <AlertTriangle className="h-4 w-4 text-red-400" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-400" />;
      case 'disconnected': return <WifiOff className="h-4 w-4 text-gray-400" />;
      default: return <AlertTriangle className="h-4 w-4 text-red-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'error': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'disconnected': return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
      default: return 'bg-red-500/20 text-red-400 border-red-500/50';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'institutional': return 'bg-purple-500/20 text-purple-400 border-purple-500/50';
      case 'crypto': return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
      case 'forex': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'retail': return 'bg-green-500/20 text-green-400 border-green-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getHealthColor = (health: number) => {
    if (health >= 95) return 'text-green-400';
    if (health >= 80) return 'text-yellow-400';
    return 'text-red-400';
  };

  const maskSecret = (secret: string) => {
    if (!secret || !showSecrets) return "••••••••";
    return secret;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Building className="h-6 w-6 text-blue-400" />
            <h1 className="text-2xl font-bold">Brokerage Connections</h1>
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/50">
              {brokerageConnections.filter(b => b.status === 'connected').length} Active
            </Badge>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSecrets(!showSecrets)}
              className="border-slate-700"
            >
              {showSecrets ? <EyeOff className="h-4 w-4 mr-1" /> : <Eye className="h-4 w-4 mr-1" />}
              {showSecrets ? 'Hide' : 'Show'} Secrets
            </Button>
            
            <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-1" />
                  Add Connection
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Brokerage Connection</DialogTitle>
                  <DialogDescription>
                    Configure API credentials and connection settings for a new brokerage
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Brokerage Name</Label>
                      <Input
                        value={newBrokerage.name}
                        onChange={(e) => setNewBrokerage(prev => ({ ...prev, name: e.target.value }))}
                        className="bg-slate-800 border-slate-700"
                        placeholder="e.g. TD Ameritrade"
                      />
                    </div>
                    
                    <div>
                      <Label>Brokerage Type</Label>
                      <Select 
                        value={newBrokerage.type} 
                        onValueChange={(value) => setNewBrokerage(prev => ({ ...prev, type: value }))}
                      >
                        <SelectTrigger className="bg-slate-800 border-slate-700">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="retail">Retail</SelectItem>
                          <SelectItem value="institutional">Institutional</SelectItem>
                          <SelectItem value="crypto">Crypto</SelectItem>
                          <SelectItem value="forex">Forex</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label>API Endpoint URL</Label>
                    <Input
                      value={newBrokerage.apiEndpoint}
                      onChange={(e) => setNewBrokerage(prev => ({ ...prev, apiEndpoint: e.target.value }))}
                      className="bg-slate-800 border-slate-700"
                      placeholder="https://api.broker.com/v1/"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>API Key</Label>
                      <Input
                        type="password"
                        value={newBrokerage.apiKey}
                        onChange={(e) => setNewBrokerage(prev => ({ ...prev, apiKey: e.target.value }))}
                        className="bg-slate-800 border-slate-700"
                        placeholder="Your API key"
                      />
                    </div>
                    
                    <div>
                      <Label>Secret Key</Label>
                      <Input
                        type="password"
                        value={newBrokerage.secretKey}
                        onChange={(e) => setNewBrokerage(prev => ({ ...prev, secretKey: e.target.value }))}
                        className="bg-slate-800 border-slate-700"
                        placeholder="Your secret key"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Passphrase (Optional)</Label>
                    <Input
                      type="password"
                      value={newBrokerage.passphrase}
                      onChange={(e) => setNewBrokerage(prev => ({ ...prev, passphrase: e.target.value }))}
                      className="bg-slate-800 border-slate-700"
                      placeholder="Passphrase if required"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="sandbox"
                      checked={newBrokerage.sandbox}
                      onChange={(e) => setNewBrokerage(prev => ({ ...prev, sandbox: e.target.checked }))}
                      className="rounded bg-slate-800 border-slate-700"
                    />
                    <Label htmlFor="sandbox">Use Sandbox/Test Environment</Label>
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
                      Cancel
                    </Button>
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={handleAddBrokerage}
                    >
                      Add Connection
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Connection Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Total Connections</div>
                  <div className="text-2xl font-bold text-white">
                    {brokerageConnections.length}
                  </div>
                </div>
                <Building className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Active</div>
                  <div className="text-2xl font-bold text-green-400">
                    {brokerageConnections.filter(b => b.status === 'connected').length}
                  </div>
                </div>
                <CheckCircle className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Avg Health</div>
                  <div className="text-2xl font-bold text-green-400">
                    {(brokerageConnections.reduce((sum, b) => sum + b.connectionHealth, 0) / brokerageConnections.length).toFixed(0)}%
                  </div>
                </div>
                <Activity className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Avg Latency</div>
                  <div className="text-2xl font-bold text-yellow-400">
                    {(brokerageConnections.reduce((sum, b) => sum + b.latency, 0) / brokerageConnections.length).toFixed(0)}ms
                  </div>
                </div>
                <Wifi className="h-8 w-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Connection Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {brokerageConnections.map((connection) => (
            <Card key={connection.id} className="bg-slate-900/50 border-slate-800">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center">
                    <Building className="h-5 w-5 mr-2 text-blue-400" />
                    {connection.name}
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${getStatusColor(connection.status)} text-xs border`}>
                      {getStatusIcon(connection.status)}
                      <span className="ml-1 capitalize">{connection.status}</span>
                    </Badge>
                    <Badge className={`${getTypeColor(connection.type)} text-xs border`}>
                      {connection.type.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Connection Details */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-400">API Endpoint:</span>
                    <div className="text-white text-xs font-mono break-all">{connection.apiEndpoint}</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Last Sync:</span>
                    <div className="text-white text-xs">
                      {new Date(connection.lastSync).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Health & Performance */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-800/50 p-2 rounded text-center">
                    <div className="text-xs text-slate-400">Health</div>
                    <div className={`text-sm font-bold ${getHealthColor(connection.connectionHealth)}`}>
                      {connection.connectionHealth}%
                    </div>
                  </div>
                  <div className="bg-slate-800/50 p-2 rounded text-center">
                    <div className="text-xs text-slate-400">Latency</div>
                    <div className="text-sm font-bold text-yellow-400">
                      {connection.latency}ms
                    </div>
                  </div>
                  <div className="bg-slate-800/50 p-2 rounded text-center">
                    <div className="text-xs text-slate-400">Rate Limit</div>
                    <div className="text-sm font-bold text-blue-400">
                      {connection.rateLimit.remaining}/{connection.rateLimit.requests}
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <div className="text-xs text-slate-400 mb-2">Supported Features:</div>
                  <div className="flex flex-wrap gap-1">
                    {connection.features.slice(0, 4).map(feature => (
                      <Badge key={feature} variant="outline" className="text-xs border-slate-600 text-slate-300">
                        {feature}
                      </Badge>
                    ))}
                    {connection.features.length > 4 && (
                      <Badge variant="outline" className="text-xs border-slate-600 text-slate-300">
                        +{connection.features.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Credentials */}
                <div className="border-t border-slate-800 pt-3">
                  <div className="text-xs text-slate-400 mb-2">API Credentials:</div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">API Key:</span>
                      <span className="text-white font-mono">
                        {maskSecret(connection.credentials.apiKey || "")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Secret:</span>
                      <span className="text-white font-mono">
                        {maskSecret(connection.credentials.secretKey || "")}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Environment:</span>
                      <Badge className={`text-xs ${connection.credentials.sandbox ? 'bg-yellow-500/20 text-yellow-400' : 'bg-green-500/20 text-green-400'}`}>
                        {connection.credentials.sandbox ? 'Sandbox' : 'Live'}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleTestConnection(connection.id)}
                      disabled={isTestingConnection === connection.id}
                      className="h-7 px-2 text-xs border-blue-500/50 text-blue-400 hover:bg-blue-500/10"
                    >
                      {isTestingConnection === connection.id ? (
                        <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                      ) : (
                        <Link className="h-3 w-3 mr-1" />
                      )}
                      Test
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 px-2 text-xs border-slate-700 text-slate-300"
                    >
                      <Settings className="h-3 w-3 mr-1" />
                      Config
                    </Button>
                  </div>
                  
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteConnection(connection.id)}
                    className="h-7 w-7 p-0 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Popular Brokerages */}
        <Card className="bg-slate-900/50 border-slate-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <Plus className="h-5 w-5 mr-2 text-green-400" />
              Popular Brokerages
            </CardTitle>
            <CardDescription>
              Quick setup for commonly used brokerages
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { name: "TD Ameritrade", type: "retail", icon: "📈" },
                { name: "E*TRADE", type: "retail", icon: "💰" },
                { name: "Fidelity", type: "retail", icon: "🏛️" },
                { name: "Coinbase Pro", type: "crypto", icon: "₿" },
                { name: "Kraken", type: "crypto", icon: "🐙" },
                { name: "IG Markets", type: "forex", icon: "🌍" }
              ].map((broker) => (
                <Card key={broker.name} className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-colors cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl mb-2">{broker.icon}</div>
                    <div className="text-sm font-semibold text-white">{broker.name}</div>
                    <div className="text-xs text-slate-400 capitalize">{broker.type}</div>
                    <Button 
                      size="sm" 
                      className="mt-2 w-full bg-blue-600 hover:bg-blue-700"
                      onClick={() => {
                        setNewBrokerage(prev => ({
                          ...prev,
                          name: broker.name,
                          type: broker.type
                        }));
                        setIsAddModalOpen(true);
                      }}
                    >
                      Connect
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}