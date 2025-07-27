import { Card, CardContent } from "@/components/ui/card";

interface AnalysisSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export default function AnalysisSection({ id, title, children }: AnalysisSectionProps) {
  return (
    <section id={id} className="mb-8">
      <Card className="analysis-section">
        <CardContent className="p-6">
          <h2 className="text-2xl font-bold text-github-dark mb-6">{title}</h2>
          {children}
        </CardContent>
      </Card>
    </section>
  );
}
