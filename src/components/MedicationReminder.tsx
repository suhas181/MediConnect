import { motion } from "framer-motion";
import { Pill, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MedicationReminderProps {
  name: string;
  dosage: string;
  time: string;
  frequency: string;
  taken?: boolean;
  urgent?: boolean;
  index?: number;
  onTake?: () => void;
}

const MedicationReminder = ({
  name,
  dosage,
  time,
  frequency,
  taken = false,
  urgent = false,
  index = 0,
  onTake,
}: MedicationReminderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="w-full"
    >
      <Card 
        variant={taken ? "flat" : urgent ? "outline" : "glass"}
        className={`${taken ? "opacity-60" : ""} ${urgent ? "border-destructive/50 bg-destructive/5" : ""}`}
      >
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            {/* Icon */}
            <motion.div
              animate={urgent && !taken ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.5, repeat: urgent && !taken ? Infinity : 0 }}
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                taken 
                  ? "bg-success/10" 
                  : urgent 
                  ? "bg-destructive/10" 
                  : "bg-primary/10"
              }`}
            >
              <Pill className={`w-6 h-6 ${
                taken 
                  ? "text-success" 
                  : urgent 
                  ? "text-destructive" 
                  : "text-primary"
              }`} />
            </motion.div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-foreground truncate">{name}</h4>
                {urgent && !taken && (
                  <Badge variant="destructive" className="text-xs">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Urgent
                  </Badge>
                )}
                {taken && (
                  <Badge variant="success" className="text-xs">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Taken
                  </Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{dosage} • {frequency}</p>
              <div className="flex items-center gap-1 mt-1 text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span className="text-xs">{time}</span>
              </div>
            </div>

            {/* Action */}
            {!taken && (
              <Button
                variant={urgent ? "destructive" : "default"}
                size="sm"
                onClick={onTake}
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                Take
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default MedicationReminder;
