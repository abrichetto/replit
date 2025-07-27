import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTraderSchema, insertBrokerageSchema, insertNewsArticleSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Dashboard Metrics
  app.get("/api/dashboard/metrics", async (req, res) => {
    try {
      const metrics = await storage.getDashboardMetrics();
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dashboard metrics" });
    }
  });

  // Traders
  app.get("/api/traders", async (req, res) => {
    try {
      const traders = await storage.listTraders();
      res.json(traders);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch traders" });
    }
  });

  app.get("/api/traders/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const trader = await storage.getTrader(id);
      
      if (!trader) {
        return res.status(404).json({ error: "Trader not found" });
      }
      
      res.json(trader);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch trader" });
    }
  });

  app.post("/api/traders", async (req, res) => {
    try {
      const validatedData = insertTraderSchema.parse(req.body);
      const trader = await storage.createTrader(validatedData);
      res.status(201).json(trader);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: "Failed to create trader" });
      }
    }
  });

  app.put("/api/traders/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const trader = await storage.updateTrader(id, updates);
      
      if (!trader) {
        return res.status(404).json({ error: "Trader not found" });
      }
      
      res.json(trader);
    } catch (error) {
      res.status(500).json({ error: "Failed to update trader" });
    }
  });

  app.delete("/api/traders/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteTrader(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Trader not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete trader" });
    }
  });

  // Brokerages
  app.get("/api/brokerages", async (req, res) => {
    try {
      const brokerages = await storage.listBrokerages();
      res.json(brokerages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch brokerages" });
    }
  });

  app.post("/api/brokerages", async (req, res) => {
    try {
      const validatedData = insertBrokerageSchema.parse(req.body);
      const brokerage = await storage.createBrokerage(validatedData);
      res.status(201).json(brokerage);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: "Failed to create brokerage" });
      }
    }
  });

  // Market Data
  app.get("/api/stocks", async (req, res) => {
    try {
      const stocks = await storage.listStockData();
      res.json(stocks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stock data" });
    }
  });

  app.get("/api/stocks/:symbol", async (req, res) => {
    try {
      const { symbol } = req.params;
      const stock = await storage.getStockData(symbol);
      
      if (!stock) {
        return res.status(404).json({ error: "Stock not found" });
      }
      
      res.json(stock);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stock data" });
    }
  });

  // News
  app.get("/api/news", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const news = await storage.listNews(limit);
      res.json(news);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch news" });
    }
  });

  app.get("/api/news/symbol/:symbol", async (req, res) => {
    try {
      const { symbol } = req.params;
      const news = await storage.getNewsBySymbol(symbol);
      res.json(news);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch news for symbol" });
    }
  });

  app.post("/api/news", async (req, res) => {
    try {
      const validatedData = insertNewsArticleSchema.parse(req.body);
      const article = await storage.createNewsArticle(validatedData);
      res.status(201).json(article);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: "Failed to create news article" });
      }
    }
  });

  // Charts
  app.get("/api/charts/:symbol/:timeframe", async (req, res) => {
    try {
      const { symbol, timeframe } = req.params;
      const chartData = await storage.getChartData(symbol, timeframe);
      
      if (!chartData) {
        return res.status(404).json({ error: "Chart data not found" });
      }
      
      res.json(chartData);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch chart data" });
    }
  });

  // Portfolios
  app.get("/api/portfolios/:traderId", async (req, res) => {
    try {
      const { traderId } = req.params;
      const portfolio = await storage.getPortfolio(traderId);
      
      if (!portfolio) {
        return res.status(404).json({ error: "Portfolio not found" });
      }
      
      res.json(portfolio);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch portfolio" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
