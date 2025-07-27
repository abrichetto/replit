import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Shield, BookOpen, TestTube, Rocket, BarChart } from "lucide-react";
import type { Recommendation } from "@shared/schema";

interface RecommendationsPanelProps {
  recommendations: Recommendation[];
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'architecture':
      return <AlertTriangle className="h-5 w-5" />;
    case 'security':
      return <Shield className="h-5 w-5" />;
    case 'documentation':
      return <BookOpen className="h-5 w-5" />;
    case 'quality':
    case 'testing':
      return <TestTube className="h-5 w-5" />;
    case 'performance':
      return <Rocket className="h-5 w-5" />;
    case 'operations':
      return <BarChart className="h-5 w-5" />;
    default:
      return <AlertTriangle className="h-5 w-5" />;
  }
};

export default function RecommendationsPanel({ recommendations }: RecommendationsPanelProps) {
  const highPriority = recommendations.filter(r => r.priority === 'high');
  const mediumPriority = recommendations.filter(r => r.priority === 'medium');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div>
        <h3 className="font-semibold text-github-dark mb-4">High Priority</h3>
        <div className="space-y-3">
          {highPriority.map((rec) => (
            <div key={rec.id} className={`border rounded-lg p-4 ${getPriorityColor(rec.priority)}`}>
              <h4 className="font-medium mb-2 flex items-center">
                {getCategoryIcon(rec.category)}
                <span className="ml-2">{rec.title}</span>
              </h4>
              <p className="text-sm mb-2">{rec.description}</p>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  Impact: {rec.impact}
                </Badge>
                <span className="text-xs opacity-75">{rec.effort}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="font-semibold text-github-dark mb-4">Medium Priority</h3>
        <div className="space-y-3">
          {mediumPriority.map((rec) => (
            <div key={rec.id} className={`border rounded-lg p-4 ${getPriorityColor(rec.priority)}`}>
              <h4 className="font-medium mb-2 flex items-center">
                {getCategoryIcon(rec.category)}
                <span className="ml-2">{rec.title}</span>
              </h4>
              <p className="text-sm mb-2">{rec.description}</p>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  Impact: {rec.impact}
                </Badge>
                <span className="text-xs opacity-75">{rec.effort}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2 mt-6 bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
        <h4 className="font-medium text-blue-800 mb-2">Next Steps</h4>
        <ol className="text-sm text-blue-700 space-y-1 list-decimal list-inside">
          <li>Implement evaluator-optimizer pattern for self-improving agents</li>
          <li>Add comprehensive security and authentication layer</li>
          <li>Set up monitoring and observability infrastructure</li>
          <li>Create detailed documentation and architectural diagrams</li>
          <li>Expand testing coverage and CI/CD pipeline</li>
        </ol>
      </div>
    </div>
  );
}
