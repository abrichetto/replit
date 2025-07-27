import { Folder, File } from "lucide-react";
import type { DirectoryStructure } from "@shared/schema";

interface RepoTreeProps {
  structure: DirectoryStructure;
}

function TreeItem({ item, level = 0 }: { item: DirectoryStructure; level?: number }) {
  const indent = level * 16;
  
  return (
    <div>
      <div 
        className="flex items-center py-1 text-sm"
        style={{ paddingLeft: `${indent}px` }}
      >
        {item.type === 'directory' ? (
          <Folder className="h-4 w-4 mr-2 text-github-blue" />
        ) : (
          <File className="h-4 w-4 mr-2 text-github-gray" />
        )}
        <span className={`${item.type === 'directory' ? 'font-medium text-github-dark' : 'text-github-gray'}`}>
          {item.name}
        </span>
        {item.size && (
          <span className="ml-auto text-xs text-github-gray">
            {(item.size / 1024).toFixed(1)}KB
          </span>
        )}
      </div>
      {item.children && item.children.map((child, index) => (
        <TreeItem key={index} item={child} level={level + 1} />
      ))}
    </div>
  );
}

export default function RepoTree({ structure }: RepoTreeProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <h3 className="font-semibold text-github-dark mb-4 flex items-center">
        <Folder className="h-4 w-4 mr-2 text-github-blue" />
        Directory Tree
      </h3>
      <div className="font-code text-sm directory-tree">
        <TreeItem item={structure} />
      </div>
    </div>
  );
}
