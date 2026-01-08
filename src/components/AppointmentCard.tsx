import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, Stethoscope, Phone, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AppointmentCardProps {
  id: number;
  patientName: string;
  doctorName?: string;
  date: string;
  time: string;
  type: string;
  status: "upcoming" | "completed" | "cancelled" | "confirmed";
  duration: string;
  notes: string;
  onCall?: () => void;
  onVideo?: () => void;
  className?: string;
}

const AppointmentCard = ({
  id,
  patientName,
  doctorName,
  date,
  time,
  type,
  status,
  duration,
  notes,
  onCall,
  onVideo,
  className
}: AppointmentCardProps) => {
  const getStatusBadge = () => {
    switch (status) {
      case "upcoming":
        return <Badge variant="success">Upcoming</Badge>;
      case "completed":
        return <Badge variant="secondary">Completed</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      case "confirmed":
        return <Badge variant="success">Confirmed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <Card variant="glass" className={className}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground truncate max-w-[160px]">{patientName}</h3>
              {doctorName && (
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Stethoscope className="w-3 h-3" />
                  {doctorName}
                </p>
              )}
              <div className="flex items-center gap-1.5 mt-1 text-sm text-muted-foreground">
                <Clock className="w-3 h-3" />
                <span>{date} at {time}</span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5 text-sm text-muted-foreground">
                <span className="capitalize">{type}</span> • {duration}
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            {getStatusBadge()}
            {status === "upcoming" && (
              <div className="flex gap-2 mt-2">
                <Button variant="outline" size="icon" onClick={onCall}>
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={onVideo}>
                  <Video className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{notes}</p>
      </CardContent>
    </Card>
  );
};

export default AppointmentCard;