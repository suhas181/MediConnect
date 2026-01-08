import { motion } from "framer-motion";
import { Star, Calendar, MapPin, Phone, Stethoscope } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface DoctorCardProps {
  name: string;
  specialty: string;
  hospital: string;
  phone: string;
  nextAppointment: string;
  rating: number;
  avatarUrl?: string;
}

const DoctorCard = ({
  name,
  specialty,
  hospital,
  phone,
  nextAppointment,
  rating,
  avatarUrl,
}: DoctorCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="w-full"
    >
      <Card variant="glass" className="overflow-hidden">
        {/* Header with gradient */}
        <div className="h-24 bg-gradient-to-r from-primary to-accent relative overflow-hidden">
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2) 0%, transparent 50%)",
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <CardContent className="pt-0 relative">
          {/* Avatar */}
          <motion.div
            className="absolute -top-10 left-6"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-20 h-20 rounded-2xl bg-card border-4 border-card flex items-center justify-center overflow-hidden shadow-lg">
              {avatarUrl ? (
                <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
              ) : (
                <Stethoscope className="w-8 h-8 text-primary" />
              )}
            </div>
          </motion.div>

          <div className="pt-12 space-y-4">
            {/* Name and Rating */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-xl text-foreground">{name}</h3>
                <p className="text-primary font-medium">{specialty}</p>
              </div>
              <div className="flex items-center gap-1 bg-warning/10 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 text-warning fill-warning" />
                <span className="font-bold text-warning">{rating}</span>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm">{hospital}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-sm">{phone}</span>
              </div>
            </div>

            {/* Next Appointment */}
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Next Appointment</p>
                  <p className="font-semibold text-foreground">{nextAppointment}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button variant="default" className="flex-1">
                <Phone className="w-4 h-4 mr-2" />
                Call
              </Button>
              <Button variant="outline" className="flex-1">
                <Calendar className="w-4 h-4 mr-2" />
                Reschedule
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default DoctorCard;
