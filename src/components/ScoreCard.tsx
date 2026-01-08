import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ScoreCardProps {
  score: number;
  trend: "up" | "down" | "stable";
  trendPercentage: number;
  label?: string;
}

const ScoreCard = ({
  score,
  trend,
  trendPercentage,
  label = "Health Score",
}: ScoreCardProps) => {
  const getScoreGradient = () => {
    if (score >= 80) return "from-success/20 to-success/5";
    if (score >= 50) return "from-warning/20 to-warning/5";
    return "from-destructive/20 to-destructive/5";
  };

  const getScoreColor = () => {
    if (score >= 80) return "text-success";
    if (score >= 50) return "text-warning";
    return "text-destructive";
  };

  const getTrendColor = () => {
    if (trend === "up") return "text-success bg-success/10";
    if (trend === "down") return "text-destructive bg-destructive/10";
    return "text-muted-foreground bg-muted";
  };

  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <Card variant="glass" className={`bg-gradient-to-br ${getScoreGradient()}`}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-muted-foreground">{label}</span>
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className={`flex items-center gap-1 px-2 py-1 rounded-full ${getTrendColor()}`}
            >
              <TrendIcon className="w-4 h-4" />
              <span className="text-sm font-semibold">{trendPercentage}%</span>
            </motion.div>
          </div>

          <div className="flex items-end gap-2">
            <motion.span
              className={`text-5xl font-bold ${getScoreColor()}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              {score}
            </motion.span>
            <span className="text-xl text-muted-foreground mb-2">/100</span>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-3 rounded-full bg-secondary overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${
                score >= 80 ? "bg-success" : score >= 50 ? "bg-warning" : "bg-destructive"
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            />
          </div>

          <p className="mt-3 text-sm text-muted-foreground">
            {score >= 80
              ? "Excellent! Keep up the great work!"
              : score >= 50
              ? "Good progress. Room for improvement."
              : "Needs attention. Please follow your plan."}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ScoreCard;
