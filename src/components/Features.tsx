import { Eye, Zap, Shield, BarChart3, RefreshCw, Code } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Eye,
    title: "Deep Error Detection",
    description: "AI-powered scanning identifies broken links, missing images, and structural issues across your entire website.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "Get detailed insights into load times, resource optimization, and Core Web Vitals metrics.",
  },
  {
    icon: Shield,
    title: "Security Audit",
    description: "Identify vulnerabilities, mixed content warnings, and security header issues before they become problems.",
  },
  {
    icon: Code,
    title: "Code Quality",
    description: "Detect deprecated APIs, accessibility issues, and HTML/CSS validation errors.",
  },
  {
    icon: Zap,
    title: "One-Click Fixes",
    description: "Get actionable suggestions and apply automated fixes for common issues instantly.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Monitoring",
    description: "Set up scheduled scans to catch new issues before your users do.",
  },
];

const Features = () => {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,hsl(280_70%_60%/0.05)_0%,transparent_50%)]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-mono mb-4">
            <span className="text-gradient">Powerful</span> Features
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Everything you need to keep your website error-free and performing at its best.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_40px_hsl(var(--primary)/0.1)]"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 group-hover:shadow-[0_0_20px_hsl(var(--primary)/0.3)] transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold font-mono mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
