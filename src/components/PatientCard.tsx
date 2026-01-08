import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, AlertTriangle, Bell, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PatientCardProps {
  name: string;
  age: number;
  condition: string;
  score: number;
  trend: "up" | "down" | "stable";
  lastCheckup: string;
  nextCheckup: string;
  avatarUrl?: string;
  onWarn?: () => void;
  index?: number;
}

const PatientCard = ({
  name,
  age,
  condition,
  score,
  trend,
  lastCheckup,
  nextCheckup,
  avatarUrl,
  onWarn,
  index = 0,
}: PatientCardProps) => {
  const getScoreColor = () => {
    if (score >= 80) return "score-excellent";
    if (score >= 50) return "score-warning";
    return "score-danger";
  };

  const getTrendIcon = () => {
    if (trend === "up") return <TrendingUp className="w-5 h-5" />;
    if (trend === "down") return <TrendingDown className="w-5 h-5" />;
    return null;
  };

  const getTrendColor = () => {
    if (trend === "up") return "text-success";
    if (trend === "down") return "text-destructive";
    return "text-muted-foreground";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="w-full"
    >
      <Card variant="glass" className="overflow-hidden group">
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden border-2 border-primary/20">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-6 h-6 text-primary" />
                )}
              </div>
              {score < 50 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center"
                >
                  <AlertTriangle className="w-3 h-3 text-destructive-foreground" />
                </motion.div>
              )}
            </motion.div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-foreground truncate">{name}</h3>
                <div className={`flex items-center gap-1 ${getTrendColor()}`}>
                  {getTrendIcon()}
                  <span className="text-sm font-semibold">
                    {trend === "up" ? "+" : trend === "down" ? "-" : ""}
                    {Math.abs(Math.floor(Math.random() * 10 + 1))}%
                  </span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{age} years • {condition}</p>
              
              <div className="flex items-center gap-2 mt-3">
                <Badge variant={score >= 80 ? "success" : score >= 50 ? "warning" : "destructive"}>
                  Score: {score}
                </Badge>
                <Badge variant="glass" className="text-xs">
                  Next: {nextCheckup}
                </Badge>
              </div>
            </div>

            {/* Score Circle */}
            <motion.div
              className="relative w-16 h-16 flex-shrink-0"
              initial={{ rotate: -90 }}
              animate={{ rotate: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
            >
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="text-secondary"
                />
                <motion.circle
                  cx="32"
                  cy="32"
                  r="28"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 176" }}
                  animate={{ strokeDasharray: `${(score / 100) * 176} 176` }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(174 72% 40%)" />
                    <stop offset="100%" stopColor="hsl(262 60% 55%)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold">{score}</span>
              </div>
            </motion.div>
          </div>

          {/* Warning Action */}
          {score < 50 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 pt-4 border-t border-border/50"
            >
              <Button
                variant="destructive"
                size="sm"
                className="w-full gap-2"
                onClick={onWarn}
              >
                <Bell className="w-4 h-4" />
                Send Warning Alert
              </Button>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PatientCard;
