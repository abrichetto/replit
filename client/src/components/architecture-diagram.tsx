import { CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import type { ArchitecturePattern } from "@shared/schema";

interface ArchitectureDiagramProps {
  patterns: ArchitecturePattern[];
}

export default function ArchitectureDiagram({ patterns }: ArchitectureDiagramProps) {
  const getStatusIcon = (status: string, implemented: boolean) => {
    if (!implemented) return <XCircle className="h-4 w-4 text-red-500" />;
    if (status === 'complete') return <CheckCircle className="h-4 w-4 text-green-500" />;
    return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
  };

  const getStatusText = (status: string, implemented: boolean) => {
    if (!implemented) return "Missing";
    return status === 'complete' ? "Implemented" : "Partial";
  };

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold text-blue-800 mb-2">Foundation Tier</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Tool orchestration</li>
            <li>• Memory management</li>
            <li>• Data lifecycle</li>
            <li>• Security & auth</li>
          </ul>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-semibold text-green-800 mb-2">Workflow Tier</h3>
          <ul className="text-sm text-green-700 space-y-1">
            <li>• Agent coordination</li>
            <li>• Task execution</li>
            <li>• Process routing</li>
            <li>• Workflow management</li>
          </ul>
        </div>
        
        <div className="bg-purple-50 p-4 rounded-lg">
          <h3 className="font-semibold text-purple-800 mb-2">Autonomous Tier</h3>
          <ul className="text-sm text-purple-700 space-y-1">
            <li>• Goal-directed planning</li>
            <li>• Autonomous reasoning</li>
            <li>• Decision making</li>
            <li>• Self-optimization</li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="font-semibold text-github-dark mb-4">Agentic Design Patterns Identified</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {patterns.map((pattern, index) => (
            <div key={index} className="flex items-center space-x-3">
              {getStatusIcon(pattern.status, pattern.implemented)}
              <span className="text-sm text-github-dark">{pattern.name}</span>
              <span className="text-xs text-github-gray">
                ({getStatusText(pattern.status, pattern.implemented)})
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
