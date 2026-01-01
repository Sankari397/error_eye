import { useState, useEffect } from "react";
import { Globe, Calendar, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Hero from "@/components/Hero";
import ScanProgress from "@/components/ScanProgress";
import StatsCards from "@/components/StatsCards";
import ErrorList, { ErrorItem } from "@/components/ErrorList";
import AnalyticsCharts from "@/components/AnalyticsCharts";
import Features from "@/components/Features";

// Mock data for demonstration
const mockErrors: ErrorItem[] = [
  {
    id: "1",
    type: "critical",
    category: "Broken Link",
    title: "404 Not Found",
    description: "The link to '/old-page' returns a 404 error and may frustrate users.",
    location: "/about",
    suggestion: "Update or remove the broken link",
  },
  {
    id: "2",
    type: "critical",
    category: "Security",
    title: "Mixed Content Warning",
    description: "HTTP resource loaded on HTTPS page, which may cause security warnings.",
    location: "/assets/image.jpg",
    suggestion: "Update resource URL to use HTTPS",
  },
  {
    id: "3",
    type: "warning",
    category: "SEO",
    title: "Missing Alt Text",
    description: "12 images are missing alt attributes, affecting accessibility and SEO.",
    location: "Multiple pages",
    suggestion: "Add descriptive alt text to all images",
  },
  {
    id: "4",
    type: "warning",
    category: "Performance",
    title: "Large Image Files",
    description: "5 images exceed 500KB and may slow down page load times.",
    location: "/gallery",
    suggestion: "Compress images or use modern formats like WebP",
  },
  {
    id: "5",
    type: "info",
    category: "Best Practice",
    title: "Missing Meta Description",
    description: "3 pages don't have meta descriptions, which may affect search appearance.",
    location: "/blog, /contact, /pricing",
    suggestion: "Add unique meta descriptions to each page",
  },
];

const mockCategoryData = [
  { name: "Security", value: 2, color: "hsl(0, 72%, 55%)" },
  { name: "SEO", value: 3, color: "hsl(35, 90%, 55%)" },
  { name: "Performance", value: 2, color: "hsl(175, 80%, 50%)" },
  { name: "Accessibility", value: 4, color: "hsl(280, 70%, 60%)" },
];

const mockPageData = [
  { page: "/home", errors: 3 },
  { page: "/about", errors: 5 },
  { page: "/gallery", errors: 4 },
  { page: "/contact", errors: 2 },
  { page: "/blog", errors: 6 },
];

const Index = () => {
  const { toast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStage, setScanStage] = useState("");
  const [analyzedUrl, setAnalyzedUrl] = useState("");
  const [errors, setErrors] = useState<ErrorItem[]>(mockErrors);

  const stats = {
    totalErrors: errors.length,
    criticalErrors: errors.filter((e) => e.type === "critical" && !e.fixed).length,
    warnings: errors.filter((e) => e.type === "warning" && !e.fixed).length,
    fixed: errors.filter((e) => e.fixed).length,
    score: Math.max(0, 100 - errors.filter((e) => !e.fixed).length * 8),
    previousScore: 65,
  };

  const handleAnalyze = async (url: string) => {
    setAnalyzedUrl(url);
    setIsAnalyzing(true);
    setShowResults(false);
    setScanProgress(0);
    setErrors(mockErrors.map((e) => ({ ...e, fixed: false })));

    // Simulate scanning progress
    const stages = [
      "Connecting to website...",
      "Analyzing page structure...",
      "Checking links and resources...",
      "Auditing performance metrics...",
      "Running SEO analysis...",
      "Generating report...",
    ];

    for (let i = 0; i <= 100; i += 5) {
      await new Promise((resolve) => setTimeout(resolve, 100));
      setScanProgress(i);
      setScanStage(stages[Math.min(Math.floor(i / 20), stages.length - 1)]);
    }

    setIsAnalyzing(false);
    setShowResults(true);
    toast({
      title: "Scan Complete",
      description: `Found ${mockErrors.length} issues on ${url}`,
    });
  };

  const handleFix = (id: string) => {
    setErrors((prev) =>
      prev.map((e) => (e.id === id ? { ...e, fixed: true } : e))
    );
    toast({
      title: "Issue Fixed",
      description: "The issue has been marked as resolved.",
    });
  };

  const handleRescan = () => {
    if (analyzedUrl) {
      handleAnalyze(analyzedUrl);
    }
  };

  return (
    <main className="min-h-screen">
      {!isAnalyzing && !showResults && (
        <>
          <Hero onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
          <Features />
        </>
      )}

      {isAnalyzing && (
        <ScanProgress
          progress={scanProgress}
          stage={scanStage}
          url={analyzedUrl}
        />
      )}

      {showResults && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold font-mono mb-2">
                  Analysis Results
                </h1>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    <span className="truncate max-w-[300px]">{analyzedUrl}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleRescan}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Rescan
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setShowResults(false);
                    setAnalyzedUrl("");
                  }}
                >
                  New Scan
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="mb-8">
              <StatsCards stats={stats} />
            </div>

            {/* Charts and Errors */}
            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              <ErrorList errors={errors} onFix={handleFix} />
              <div className="space-y-6">
                <AnalyticsCharts
                  errorsByCategory={mockCategoryData}
                  errorsByPage={mockPageData}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 ErrorEye. AI-Powered Website Error Detection.</p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
