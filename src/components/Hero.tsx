import { useState } from "react";
import { Eye, Search, Zap, Shield, BarChart3, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeroProps {
  onAnalyze: (url: string) => void;
  isAnalyzing: boolean;
}

const Hero = ({ onAnalyze, isAnalyzing }: HeroProps) => {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAnalyze(url.trim());
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(175_80%_50%/0.08)_0%,transparent_50%)]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,hsl(175_80%_50%/0.05)_0%,transparent_70%)]" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* Logo and title */}
        <div className="animate-fade-in flex flex-col items-center mb-8">
          <div className="relative mb-6">
            <div className="w-24 h-24 rounded-2xl bg-primary/20 border border-primary/50 flex items-center justify-center shadow-[0_0_60px_hsl(var(--primary)/0.4)] animate-pulse-glow">
              <Eye className="w-12 h-12 text-primary" />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-destructive flex items-center justify-center text-xs font-bold shadow-[0_0_20px_hsl(var(--destructive)/0.5)]">
              !
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-mono mb-4">
            <span className="text-gradient">Error</span>
            <span className="text-foreground">Eye</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-2">
            Detect. Analyze. Correct.
          </p>
          <p className="text-base md:text-lg text-muted-foreground/70 max-w-xl">
            AI-powered website error detection and analytics platform
          </p>
        </div>

        {/* URL Input */}
        <form 
          onSubmit={handleSubmit} 
          className="animate-fade-in max-w-2xl mx-auto mb-12"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="relative flex gap-2 p-2 rounded-xl bg-card border border-border shadow-lg">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="url"
                placeholder="Enter website URL to analyze..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="pl-12 border-0 bg-transparent h-14 text-lg"
              />
            </div>
            <Button
              type="submit"
              variant="glow"
              size="xl"
              disabled={isAnalyzing || !url.trim()}
              className="min-w-[160px]"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5" />
                  Analyze
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Feature pills */}
        <div 
          className="animate-fade-in flex flex-wrap justify-center gap-4"
          style={{ animationDelay: "0.4s" }}
        >
          {[
            { icon: Shield, label: "Security Scan" },
            { icon: BarChart3, label: "Performance Analytics" },
            { icon: CheckCircle, label: "SEO Audit" },
          ].map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border text-sm text-muted-foreground"
            >
              <feature.icon className="w-4 h-4 text-primary" />
              {feature.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
