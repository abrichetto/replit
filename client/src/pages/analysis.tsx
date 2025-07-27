import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Github, Download, Share, ArrowLeft } from "lucide-react";
import AnalysisSidebar from "@/components/analysis-sidebar";
import AnalysisSection from "@/components/analysis-section";
import RepoTree from "@/components/repo-tree";
import ArchitectureDiagram from "@/components/architecture-diagram";
import TechStackGrid from "@/components/tech-stack-grid";
import RecommendationsPanel from "@/components/recommendations-panel";
import type { AnalysisReport } from "@shared/schema";

export default function Analysis() {
  const [match, params] = useRoute("/analysis/:id");
  const analysisId = params?.id;

  const { data: analysis, isLoading, error } = useQuery({
    queryKey: ["/api/analyses", analysisId],
    enabled: !!analysisId,
  });

  const handleExport = async () => {
    if (!analysisId) return;
    
    try {
      const response = await fetch(`/api/analyses/${analysisId}/export`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${analysis?.overview.projectName || 'analysis'}-report.md`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    // Toast notification would be shown here
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <Skeleton className="h-8 w-64" />
          </div>
        </header>
        <div className="max-w-7xl mx-auto flex">
          <div className="w-64 p-4">
            <Skeleton className="h-6 w-32 mb-4" />
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-8 w-full mb-2" />
            ))}
          </div>
          <div className="flex-1 p-6">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardContent className="pt-6 text-center">
            <h1 className="text-xl font-bold text-gray-900 mb-4">Analysis Not Found</h1>
            <p className="text-gray-600 mb-4">
              The requested analysis could not be found or failed to load.
            </p>
            <Button onClick={() => window.history.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const report = analysis as AnalysisReport;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Github className="h-6 w-6 text-github-dark" />
            <h1 className="text-xl font-semibold">Repository Analysis</h1>
            <span className="text-github-gray">/</span>
            <span className="font-code text-github-blue">{report.overview.projectName}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Button onClick={handleExport} className="bg-github-blue hover:bg-blue-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button onClick={handleShare} variant="outline">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar Navigation */}
        <AnalysisSidebar />

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Project Overview */}
          <AnalysisSection id="overview" title="Project Overview">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Badge className="bg-green-100 text-green-800">Active Development</Badge>
                <Badge className="bg-blue-100 text-blue-800">Agentic AI</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-github-light p-4 rounded-lg">
                <h3 className="font-semibold text-github-dark mb-2">Project Type</h3>
                <p className="text-github-gray text-sm">{report.overview.projectType}</p>
              </div>
              <div className="bg-github-light p-4 rounded-lg">
                <h3 className="font-semibold text-github-dark mb-2">Architecture Pattern</h3>
                <p className="text-github-gray text-sm">{report.overview.architecturePattern}</p>
              </div>
              <div className="bg-github-light p-4 rounded-lg">
                <h3 className="font-semibold text-github-dark mb-2">Maturity Level</h3>
                <p className="text-github-gray text-sm">{report.overview.maturityLevel}</p>
              </div>
            </div>

            <div className="prose max-w-none">
              <p className="text-github-gray mb-4">{report.overview.description}</p>
              
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                <div className="flex">
                  <div className="ml-3">
                    <p className="text-sm font-medium text-blue-800">Key Findings</p>
                    <div className="text-sm text-blue-700 mt-1">
                      <ul className="list-disc list-inside space-y-1">
                        {report.overview.findings.map((finding, index) => (
                          <li key={index}>{finding}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnalysisSection>

          {/* Repository Structure */}
          <AnalysisSection id="structure" title="Repository Structure">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RepoTree structure={report.structure} />
              <div>
                <h3 className="font-semibold text-github-dark mb-4">Structure Analysis</h3>
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-github-dark">Core Architecture</span>
                      <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                    </div>
                    <p className="text-sm text-github-gray">
                      Follows three-tier pattern with clear separation between cognition, execution, and data layers.
                    </p>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-github-dark">Modularity</span>
                      <Badge className="bg-green-100 text-green-800">Strong</Badge>
                    </div>
                    <p className="text-sm text-github-gray">
                      Well-organized modules with single responsibility principles applied throughout.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnalysisSection>

          {/* Architecture Analysis */}
          <AnalysisSection id="architecture" title="Architecture Analysis">
            <ArchitectureDiagram patterns={report.architecturePatterns} />
          </AnalysisSection>

          {/* Technology Stack */}
          <AnalysisSection id="tech-stack" title="Technology Stack Analysis">
            <TechStackGrid stack={report.technologyStack} />
          </AnalysisSection>

          {/* Recommendations */}
          <AnalysisSection id="recommendations" title="Recommendations for Improvement">
            <RecommendationsPanel recommendations={report.recommendations} />
          </AnalysisSection>

          {/* Summary */}
          <section className="mb-8">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
              <h2 className="text-2xl font-bold mb-4">Analysis Summary</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">{report.metrics.architectureQuality}%</div>
                  <div className="text-sm opacity-90">Architecture Quality</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">{report.metrics.coreComponents}</div>
                  <div className="text-sm opacity-90">Core Components</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">{report.metrics.priorityIssues}</div>
                  <div className="text-sm opacity-90">Priority Issues</div>
                </div>
              </div>
              <p className="mt-4 opacity-90">
                The {report.overview.projectName} demonstrates sophisticated understanding of agentic AI architecture 
                with excellent modular design. The project is well-positioned for scaling but requires attention 
                to security, monitoring, and evaluation patterns for production readiness.
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
