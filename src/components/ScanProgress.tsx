import { Eye, Globe, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ScanProgressProps {
  progress: number;
  stage: string;
  url: string;
}

const ScanProgress = ({ progress, stage, url }: ScanProgressProps) => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto border-primary/30 shadow-[0_0_60px_hsl(var(--primary)/0.15)]">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <div className="relative inline-flex mb-6">
                <div className="w-20 h-20 rounded-2xl bg-primary/20 border border-primary/50 flex items-center justify-center animate-pulse-glow">
                  <Eye className="w-10 h-10 text-primary" />
                </div>
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className="h-full bg-primary/20 animate-scan" />
                </div>
              </div>
              
              <h2 className="text-2xl font-bold font-mono mb-2">Scanning Website</h2>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <Globe className="w-4 h-4" />
                <span className="text-sm truncate max-w-[300px]">{url}</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{stage}</span>
                <span className="text-primary font-mono">{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
              
              <div className="grid grid-cols-3 gap-2 mt-6">
                {[
                  { label: "Structure", done: progress >= 33 },
                  { label: "Performance", done: progress >= 66 },
                  { label: "SEO", done: progress >= 100 },
                ].map((step, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-2 p-2 rounded-lg text-xs ${
                      step.done
                        ? "bg-success/10 text-success"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    <CheckCircle className={`w-3 h-3 ${step.done ? "opacity-100" : "opacity-30"}`} />
                    {step.label}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ScanProgress;
