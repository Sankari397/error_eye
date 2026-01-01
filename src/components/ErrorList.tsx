import { AlertTriangle, AlertCircle, Info, CheckCircle, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface ErrorItem {
  id: string;
  type: "critical" | "warning" | "info";
  category: string;
  title: string;
  description: string;
  location?: string;
  suggestion: string;
  fixed?: boolean;
}

interface ErrorListProps {
  errors: ErrorItem[];
  onFix: (id: string) => void;
}

const severityConfig = {
  critical: {
    icon: AlertCircle,
    color: "text-destructive",
    bgColor: "bg-destructive/10",
    borderColor: "border-destructive/30",
    badgeVariant: "destructive" as const,
  },
  warning: {
    icon: AlertTriangle,
    color: "text-warning",
    bgColor: "bg-warning/10",
    borderColor: "border-warning/30",
    badgeVariant: "warning" as const,
  },
  info: {
    icon: Info,
    color: "text-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/30",
    badgeVariant: "default" as const,
  },
};

const ErrorList = ({ errors, onFix }: ErrorListProps) => {
  return (
    <Card className="border-border">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-warning" />
          Issues Found
          <Badge variant="outline" className="ml-auto">
            {errors.filter((e) => !e.fixed).length} active
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 max-h-[500px] overflow-y-auto">
        {errors.map((error) => {
          const config = severityConfig[error.type];
          const Icon = error.fixed ? CheckCircle : config.icon;

          return (
            <div
              key={error.id}
              className={`p-4 rounded-lg border transition-all duration-300 ${
                error.fixed
                  ? "bg-success/5 border-success/30 opacity-60"
                  : `${config.bgColor} ${config.borderColor}`
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 ${error.fixed ? "text-success" : config.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-semibold font-mono text-sm">
                      {error.title}
                    </span>
                    <Badge
                      variant={error.fixed ? "success" : config.badgeVariant}
                      className="text-xs"
                    >
                      {error.fixed ? "Fixed" : error.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {error.description}
                  </p>
                  {error.location && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground/70 mb-2">
                      <ExternalLink className="w-3 h-3" />
                      <code className="bg-secondary px-1.5 py-0.5 rounded">
                        {error.location}
                      </code>
                    </div>
                  )}
                  {!error.fixed && (
                    <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-border/50">
                      <p className="text-xs text-primary">
                        💡 {error.suggestion}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onFix(error.id)}
                        className="shrink-0"
                      >
                        Fix Issue
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default ErrorList;
