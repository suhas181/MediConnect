import { motion } from "framer-motion";
import { FileText, Calendar, Download, Eye, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PrescriptionCardProps {
  id: string;
  patientName: string;
  date: string;
  medications: string[];
  status: "active" | "completed" | "expired" | "pending";
  index?: number;
  onView?: () => void;
}

const PrescriptionCard = ({
  id,
  patientName,
  date,
  medications,
  status,
  index = 0,
  onView,
}: PrescriptionCardProps) => {
  const getStatusBadge = () => {
    switch (status) {
      case "active":
        return <Badge variant="success">Active</Badge>;
      case "completed":
        return <Badge variant="secondary">Completed</Badge>;
      case "expired":
        return <Badge variant="destructive">Expired</Badge>;
      case "pending":
        return <Badge variant="warning">Pending</Badge>;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -2 }}
      className="w-full"
    >
      <Card variant="glass">
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-primary" />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-semibold text-foreground">Rx #{id}</h4>
                {getStatusBadge()}
              </div>
              
              <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                <User className="w-3 h-3" />
                <span className="text-sm">{patientName}</span>
              </div>
              
              <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                <Calendar className="w-3 h-3" />
                <span className="text-sm">{date}</span>
              </div>

              {/* Medications Preview */}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {medications.slice(0, 3).map((med, i) => (
                  <Badge key={i} variant="glass" className="text-xs">
                    {med}
                  </Badge>
                ))}
                {medications.length > 3 && (
                  <Badge variant="glass" className="text-xs">
                    +{medications.length - 3} more
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 mt-4 pt-4 border-t border-border/50">
            <Button variant="ghost" size="sm" className="flex-1" onClick={onView}>
              <Eye className="w-4 h-4 mr-1" />
              View
            </Button>
            <Button variant="ghost" size="sm" className="flex-1">
              <Download className="w-4 h-4 mr-1" />
              Download
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PrescriptionCard;