import { useState, useEffect } from "react";

const sections = [
  { id: "overview", label: "Project Overview" },
  { id: "structure", label: "Repository Structure" },
  { id: "architecture", label: "Architecture Analysis" },
  { id: "components", label: "Component Mapping" },
  { id: "tech-stack", label: "Technology Stack" },
  { id: "patterns", label: "Design Patterns" },
  { id: "recommendations", label: "Recommendations" },
];

export default function AnalysisSidebar() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(section => 
        document.getElementById(section.id)
      ).filter(Boolean);

      const currentSection = sectionElements.find(element => {
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 overflow-y-auto">
      <div className="p-4">
        <h2 className="text-sm font-semibold text-github-gray uppercase tracking-wide mb-4">
          Analysis Sections
        </h2>
        <ul className="space-y-2">
          {sections.map(section => (
            <li key={section.id}>
              <button
                onClick={() => scrollToSection(section.id)}
                className={`block w-full text-left px-3 py-2 text-sm rounded-md font-medium transition-colors ${
                  activeSection === section.id
                    ? "text-github-blue bg-blue-50"
                    : "text-github-dark hover:bg-gray-50"
                }`}
              >
                {section.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
