import { AlertCircle, AlertTriangle, Info, CheckCircle, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StatsCardsProps {
  stats: {
    totalErrors: number;
    criticalErrors: number;
    warnings: number;
    fixed: number;
    score: number;
    previousScore?: number;
  };
}

const StatsCards = ({ stats }: StatsCardsProps) => {
  const scoreDiff = stats.previousScore 
    ? stats.score - stats.previousScore 
    : 0;
  const scoreColor = stats.score >= 80 
    ? "text-success" 
    : stats.score >= 50 
    ? "text-warning" 
    : "text-destructive";

  const cards = [
    {
      title: "Health Score",
      value: stats.score,
      suffix: "/100",
      icon: scoreDiff >= 0 ? TrendingUp : TrendingDown,
      color: scoreColor,
      trend: scoreDiff !== 0 ? `${scoreDiff > 0 ? "+" : ""}${scoreDiff}` : null,
    },
    {
      title: "Critical",
      value: stats.criticalErrors,
      icon: AlertCircle,
      color: "text-destructive",
      bgGlow: stats.criticalErrors > 0 ? "shadow-[0_0_30px_hsl(var(--destructive)/0.2)]" : "",
    },
    {
      title: "Warnings",
      value: stats.warnings,
      icon: AlertTriangle,
      color: "text-warning",
    },
    {
      title: "Fixed",
      value: stats.fixed,
      icon: CheckCircle,
      color: "text-success",
      bgGlow: stats.fixed > 0 ? "shadow-[0_0_30px_hsl(var(--success)/0.2)]" : "",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <Card
          key={index}
          className={`border-border transition-all duration-300 hover:border-primary/30 ${card.bgGlow || ""}`}
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-normal text-muted-foreground flex items-center gap-2">
              <card.icon className={`w-4 h-4 ${card.color}`} />
              {card.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-1">
              <span className={`text-3xl font-bold font-mono ${card.color}`}>
                {card.value}
              </span>
              {card.suffix && (
                <span className="text-sm text-muted-foreground">{card.suffix}</span>
              )}
              {card.trend && (
                <span
                  className={`ml-2 text-sm ${
                    parseInt(card.trend) > 0 ? "text-success" : "text-destructive"
                  }`}
                >
                  {card.trend}
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;
