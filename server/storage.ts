import { type RepositoryAnalysis, type AnalysisReport, type InsertRepositoryAnalysis } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAnalysis(id: string): Promise<AnalysisReport | undefined>;
  createAnalysis(analysis: InsertRepositoryAnalysis): Promise<RepositoryAnalysis>;
  listAnalyses(): Promise<RepositoryAnalysis[]>;
  deleteAnalysis(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private analyses: Map<string, AnalysisReport>;

  constructor() {
    this.analyses = new Map();
  }

  async getAnalysis(id: string): Promise<AnalysisReport | undefined> {
    return this.analyses.get(id);
  }

  async createAnalysis(insertAnalysis: InsertRepositoryAnalysis): Promise<RepositoryAnalysis> {
    const id = randomUUID();
    const analysis: RepositoryAnalysis = { 
      ...insertAnalysis, 
      id,
      analysisDate: new Date().toISOString()
    };
    
    // Create a complete analysis report with mock data structure
    const fullReport: AnalysisReport = {
      overview: analysis,
      structure: {
        name: "Agentic",
        type: "directory",
        path: "/Agentic",
        children: []
      },
      components: [],
      architecturePatterns: [],
      technologyStack: [],
      recommendations: [],
      metrics: {
        architectureQuality: 85,
        coreComponents: 12,
        priorityIssues: 6
      }
    };
    
    this.analyses.set(id, fullReport);
    return analysis;
  }

  async listAnalyses(): Promise<RepositoryAnalysis[]> {
    return Array.from(this.analyses.values()).map(report => report.overview);
  }

  async deleteAnalysis(id: string): Promise<boolean> {
    return this.analyses.delete(id);
  }
}

export const storage = new MemStorage();
