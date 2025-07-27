import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Github, Search, FileText, Zap, Brain, GitBranch } from "lucide-react";
import type { RepositoryAnalysis } from "@shared/schema";

export default function Home() {
  const [location, navigate] = useLocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    repositoryPath: "/Agentic",
    description: "Advanced multi-agent AI framework implementing agentic design patterns"
  });

  // Fetch existing analyses
  const { data: analyses, isLoading } = useQuery({
    queryKey: ["/api/analyses"],
  });

  // Create new analysis mutation
  const createAnalysisMutation = useMutation({
    mutationFn: async (data: { repositoryPath: string; description: string }) => {
      const response = await apiRequest("POST", "/api/analyses", data);
      return response.json();
    },
    onSuccess: (newAnalysis: RepositoryAnalysis) => {
      queryClient.invalidateQueries({ queryKey: ["/api/analyses"] });
      toast({
        title: "Analysis Complete",
        description: "Repository analysis has been generated successfully.",
      });
      navigate(`/analysis/${newAnalysis.id}`);
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis Failed", 
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createAnalysisMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-github-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Github className="h-8 w-8 text-github-dark" />
            <h1 className="text-xl font-semibold text-github-dark">Agentic Repository Analyzer</h1>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              <Brain className="h-3 w-3 mr-1" />
              AI-Powered
            </Badge>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Analysis Form */}
          <div className="lg:col-span-2">
            <Card className="analysis-section">
              <CardHeader>
                <CardTitle className="flex items-center text-github-dark">
                  <Search className="h-5 w-5 mr-2 text-github-blue" />
                  Repository Analysis
                </CardTitle>
                <CardDescription>
                  Analyze your agentic AI repository structure and generate comprehensive documentation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="repositoryPath">Repository Path</Label>
                    <Input
                      id="repositoryPath"
                      value={formData.repositoryPath}
                      onChange={(e) => setFormData({ ...formData, repositoryPath: e.target.value })}
                      placeholder="/path/to/your/agentic/repository"
                      className="font-code"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="description">Project Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Brief description of your agentic AI project..."
                      rows={3}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-github-blue hover:bg-blue-700 text-white"
                    disabled={createAnalysisMutation.isPending}
                  >
                    {createAnalysisMutation.isPending ? (
                      <>
                        <Zap className="h-4 w-4 mr-2 animate-spin" />
                        Analyzing Repository...
                      </>
                    ) : (
                      <>
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Analysis
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Features Section */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center mb-2">
                    <GitBranch className="h-5 w-5 mr-2 text-blue-600" />
                    <h3 className="font-semibold text-blue-800">Architecture Analysis</h3>
                  </div>
                  <p className="text-sm text-blue-700">
                    Identifies agentic design patterns, component relationships, and architectural decisions
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center mb-2">
                    <Brain className="h-5 w-5 mr-2 text-green-600" />
                    <h3 className="font-semibold text-green-800">AI-Powered Insights</h3>
                  </div>
                  <p className="text-sm text-green-700">
                    Leverages deep understanding of agentic frameworks to provide actionable recommendations
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-purple-200">
                <CardContent className="p-4">
                  <div className="flex items-center mb-2">
                    <FileText className="h-5 w-5 mr-2 text-purple-600" />
                    <h3 className="font-semibold text-purple-800">Documentation Generation</h3>
                  </div>
                  <p className="text-sm text-purple-700">
                    Creates comprehensive markdown reports suitable for technical documentation
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-orange-50 border-orange-200">
                <CardContent className="p-4">
                  <div className="flex items-center mb-2">
                    <Zap className="h-5 w-5 mr-2 text-orange-600" />
                    <h3 className="font-semibold text-orange-800">Best Practices</h3>
                  </div>
                  <p className="text-sm text-orange-700">
                    Evaluates against industry standards and provides improvement recommendations
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Recent Analyses Sidebar */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-github-dark">Recent Analyses</CardTitle>
                <CardDescription>
                  Previously generated repository analyses
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="space-y-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-3 w-2/3" />
                      </div>
                    ))}
                  </div>
                ) : analyses && analyses.length > 0 ? (
                  <div className="space-y-3">
                    {analyses.slice(0, 5).map((analysis: RepositoryAnalysis) => (
                      <div 
                        key={analysis.id}
                        className="p-3 border border-github-border rounded-lg hover:bg-github-light cursor-pointer transition-colors"
                        onClick={() => navigate(`/analysis/${analysis.id}`)}
                      >
                        <h4 className="font-medium text-github-dark text-sm">{analysis.projectName}</h4>
                        <p className="text-xs text-github-gray mt-1">
                          {new Date(analysis.analysisDate).toLocaleDateString()}
                        </p>
                        <Badge variant="outline" className="mt-2 text-xs">
                          {analysis.projectType}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-github-gray text-center py-4">
                    No analyses yet. Create your first analysis above.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
