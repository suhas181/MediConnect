import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, AlertTriangle, Bell, User, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface PatientCardProps {
  name: string;
  age: number;
  condition: string;
  score: number;
  trend: "up" | "down" | "stable";
  lastCheckup: string;
  nextCheckup: string;
  avatarUrl?: string;
  onWarn?: (patientName: string) => void;
  index?: number;
  alertSent?: boolean;
  onAlertSent?: (patientName: string) => void;
  patientId?: number;
}

const SmartPatientCard = ({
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
  alertSent = false,
  onAlertSent,
  patientId
}: PatientCardProps) => {
  const [localAlertSent, setLocalAlertSent] = useState(alertSent);
  const navigate = useNavigate();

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

  const handleWarnClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click navigation
    if (onWarn) {
      onWarn(name);
    }
    if (onAlertSent) {
      onAlertSent(name);
    }
    setLocalAlertSent(true);
  };

  const handleClick = () => {
    if (patientId) {
      navigate(`/doctor/patients/${patientId}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="w-full cursor-pointer"
      onClick={handleClick}
    >
      <Card 
        variant={score < 50 ? "elevated" : "glass"} 
        className={`overflow-hidden group ${score < 50 ? "border-destructive/50 shadow-lg shadow-destructive/10 hover:shadow-xl" : "hover:shadow-md"} transition-shadow`}
      >
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${
                score >= 80 
                  ? "from-success/20 to-emerald-500/20 border-success/20" 
                  : score >= 50 
                    ? "from-warning/20 to-amber-500/20 border-warning/20" 
                    : "from-destructive/20 to-red-500/20 border-destructive/20"
              } flex items-center justify-center overflow-hidden border-2`}>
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
                  stroke={
                    score >= 80 
                      ? "url(#successGradient)" 
                      : score >= 50 
                        ? "url(#warningGradient)" 
                        : "url(#dangerGradient)"
                  }
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "0 176" }}
                  animate={{ strokeDasharray: `${(score / 100) * 176} 176` }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                />
                <defs>
                  <linearGradient id="successGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(142 76% 36%)" />
                    <stop offset="100%" stopColor="hsl(174 72% 40%)" />
                  </linearGradient>
                  <linearGradient id="warningGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(45 100% 51%)" />
                    <stop offset="100%" stopColor="hsl(262 60% 55%)" />
                  </linearGradient>
                  <linearGradient id="dangerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(0 100% 50%)" />
                    <stop offset="100%" stopColor="hsl(330 100% 50%)" />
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
              onClick={(e) => e.stopPropagation()} // Prevent card click when clicking button
            >
              {localAlertSent ? (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2 cursor-default"
                  disabled
                >
                  <CheckCircle className="w-4 h-4 text-success" />
                  Alert Sent
                </Button>
              ) : (
                <Button
                  variant="destructive"
                  size="sm"
                  className="w-full gap-2"
                  onClick={handleWarnClick}
                >
                  <Bell className="w-4 h-4" />
                  Send Warning Alert
                </Button>
              )}
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default SmartPatientCard;