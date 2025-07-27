import { Badge } from "@/components/ui/badge";
import { Code, Database, Cpu, Shield, Wrench } from "lucide-react";
import type { TechnologyStack } from "@shared/schema";

interface TechStackGridProps {
  stack: TechnologyStack[];
}

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'core language':
      return <Code className="h-5 w-5" />;
    case 'data & memory':
    case 'database':
      return <Database className="h-5 w-5" />;
    case 'ai frameworks':
    case 'llm integration':
      return <Cpu className="h-5 w-5" />;
    case 'security':
      return <Shield className="h-5 w-5" />;
    default:
      return <Wrench className="h-5 w-5" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category.toLowerCase()) {
    case 'core language':
      return 'bg-blue-100 text-blue-600';
    case 'ai frameworks':
    case 'llm integration':
      return 'bg-green-100 text-green-600';
    case 'data & memory':
      return 'bg-purple-100 text-purple-600';
    case 'development tools':
      return 'bg-orange-100 text-orange-600';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

export default function TechStackGrid({ stack }: TechStackGridProps) {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stack.slice(0, 4).map((category, index) => (
          <div key={index} className="text-center">
            <div className={`w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-3 ${getCategoryColor(category.category)}`}>
              {getCategoryIcon(category.category)}
            </div>
            <h3 className="font-semibold text-github-dark">{category.category}</h3>
            <p className="text-sm text-github-gray">
              {category.technologies[0]?.name || 'Various'}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-github-dark mb-4">Core Dependencies</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="space-y-2 text-sm font-code">
              {stack.flatMap(category => category.technologies).slice(0, 6).map((tech, index) => (
                <div key={index} className="flex justify-between">
                  <span className="text-github-dark">{tech.name}</span>
                  <span className="text-github-gray">{tech.version || 'latest'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="font-semibold text-github-dark mb-4">Technology Categories</h3>
          <div className="space-y-3">
            {stack.map((category, index) => (
              <div key={index} className="flex items-center justify-between border border-gray-200 rounded-lg p-3">
                <span className="text-github-dark">{category.category}</span>
                <Badge variant="outline">
                  {category.technologies.length} {category.technologies.length === 1 ? 'tool' : 'tools'}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
