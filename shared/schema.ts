import { z } from "zod";

// Repository Analysis Types
export const repositoryAnalysisSchema = z.object({
  id: z.string(),
  repositoryPath: z.string(),
  projectName: z.string(),
  analysisDate: z.string(),
  projectType: z.string(),
  architecturePattern: z.string(),
  maturityLevel: z.string(),
  description: z.string(),
  findings: z.array(z.string()),
  recommendations: z.array(z.string()),
});

export const directoryStructureSchema: z.ZodType<DirectoryStructure> = z.object({
  name: z.string(),
  type: z.enum(['file', 'directory']),
  path: z.string(),
  size: z.number().optional(),
  children: z.array(z.lazy(() => directoryStructureSchema)).optional(),
});

export const componentAnalysisSchema = z.object({
  name: z.string(),
  type: z.string(),
  purpose: z.string(),
  dependencies: z.array(z.string()),
  relationships: z.array(z.string()),
  complexity: z.enum(['low', 'medium', 'high']),
});

export const architecturePatternSchema = z.object({
  name: z.string(),
  implemented: z.boolean(),
  status: z.enum(['complete', 'partial', 'missing']),
  description: z.string(),
});

export const technologyStackSchema = z.object({
  category: z.string(),
  technologies: z.array(z.object({
    name: z.string(),
    version: z.string().optional(),
    purpose: z.string(),
  })),
});

export const recommendationSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  priority: z.enum(['high', 'medium', 'low']),
  impact: z.enum(['high', 'medium', 'low']),
  category: z.string(),
  effort: z.string(),
});

export const analysisReportSchema = z.object({
  overview: repositoryAnalysisSchema,
  structure: directoryStructureSchema,
  components: z.array(componentAnalysisSchema),
  architecturePatterns: z.array(architecturePatternSchema),
  technologyStack: z.array(technologyStackSchema),
  recommendations: z.array(recommendationSchema),
  metrics: z.object({
    architectureQuality: z.number(),
    coreComponents: z.number(),
    priorityIssues: z.number(),
  }),
});

export type RepositoryAnalysis = z.infer<typeof repositoryAnalysisSchema>;
export type DirectoryStructure = z.infer<typeof directoryStructureSchema>;
export type ComponentAnalysis = z.infer<typeof componentAnalysisSchema>;
export type ArchitecturePattern = z.infer<typeof architecturePatternSchema>;
export type TechnologyStack = z.infer<typeof technologyStackSchema>;
export type Recommendation = z.infer<typeof recommendationSchema>;
export type AnalysisReport = z.infer<typeof analysisReportSchema>;

export const insertRepositoryAnalysisSchema = repositoryAnalysisSchema.omit({
  id: true,
  analysisDate: true,
});

export type InsertRepositoryAnalysis = z.infer<typeof insertRepositoryAnalysisSchema>;
