import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { RepositoryAnalyzer } from "./services/repository-analyzer";
import { MarkdownGenerator } from "./services/markdown-generator";
import { insertRepositoryAnalysisSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const analyzer = new RepositoryAnalyzer();
  const markdownGenerator = new MarkdownGenerator();

  // Get all analyses
  app.get("/api/analyses", async (req, res) => {
    try {
      const analyses = await storage.listAnalyses();
      res.json(analyses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analyses" });
    }
  });

  // Get specific analysis
  app.get("/api/analyses/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const analysis = await storage.getAnalysis(id);
      
      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }
      
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analysis" });
    }
  });

  // Create new analysis
  app.post("/api/analyses", async (req, res) => {
    try {
      const validatedData = insertRepositoryAnalysisSchema.parse(req.body);
      
      // Perform repository analysis
      const fullReport = await analyzer.analyzeRepository(validatedData.repositoryPath);
      
      // Store the analysis
      const analysis = await storage.createAnalysis({
        ...validatedData,
        projectName: fullReport.overview.projectName,
        projectType: fullReport.overview.projectType,
        architecturePattern: fullReport.overview.architecturePattern,
        maturityLevel: fullReport.overview.maturityLevel,
        description: fullReport.overview.description,
        findings: fullReport.overview.findings,
        recommendations: fullReport.recommendations.map(r => r.title)
      });

      res.status(201).json(analysis);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ error: error.message });
      } else {
        res.status(500).json({ error: "Failed to create analysis" });
      }
    }
  });

  // Export analysis as markdown
  app.get("/api/analyses/:id/export", async (req, res) => {
    try {
      const { id } = req.params;
      const analysis = await storage.getAnalysis(id);
      
      if (!analysis) {
        return res.status(404).json({ error: "Analysis not found" });
      }
      
      const markdown = markdownGenerator.generateReport(analysis);
      
      res.setHeader('Content-Type', 'text/markdown');
      res.setHeader('Content-Disposition', `attachment; filename="${analysis.overview.projectName}-analysis.md"`);
      res.send(markdown);
    } catch (error) {
      res.status(500).json({ error: "Failed to export analysis" });
    }
  });

  // Delete analysis
  app.delete("/api/analyses/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteAnalysis(id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Analysis not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete analysis" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
