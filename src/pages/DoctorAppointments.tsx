import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Search,
  Plus,
  Filter,
  Clock,
  User,
  Stethoscope,
  Heart,
  Phone,
  Video,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import AppointmentCard from "@/components/AppointmentCard";

const mockAppointments = [
  {
    id: 1,
    patientName: "Sarah Johnson",
    doctorName: "Dr. Sarah Mitchell",
    date: "Jan 15, 2026",
    time: "10:00 AM",
    type: "Consultation",
    status: "confirmed" as const,
    duration: "30 min",
    notes: "Follow-up for hypertension management"
  },
  {
    id: 2,
    patientName: "Michael Chen",
    doctorName: "Dr. Sarah Mitchell",
    date: "Jan 15, 2026",
    time: "11:30 AM",
    type: "Follow-up",
    status: "upcoming" as const,
    duration: "20 min",
    notes: "Post-surgery follow-up"
  },
  {
    id: 3,
    patientName: "Emma Rodriguez",
    doctorName: "Dr. Sarah Mitchell",
    date: "Jan 16, 2026",
    time: "02:00 PM",
    type: "Consultation",
    status: "upcoming" as const,
    duration: "45 min",
    notes: "Initial consultation for diabetes management"
  },
  {
    id: 4,
    patientName: "David Thompson",
    doctorName: "Dr. Sarah Mitchell",
    date: "Jan 14, 2026",
    time: "09:00 AM",
    type: "Check-up",
    status: "completed" as const,
    duration: "15 min",
    notes: "Annual physical examination"
  },
  {
    id: 5,
    patientName: "Lisa Anderson",
    doctorName: "Dr. Sarah Mitchell",
    date: "Jan 12, 2026",
    time: "03:30 PM",
    type: "Consultation",
    status: "completed" as const,
    duration: "30 min",
    notes: "Consultation for joint pain"
  },
  {
    id: 6,
    patientName: "Robert Wilson",
    doctorName: "Dr. Sarah Mitchell",
    date: "Jan 10, 2026",
    time: "01:00 PM",
    type: "Emergency",
    status: "cancelled" as const,
    duration: "60 min",
    notes: "Emergency consultation"
  }
];

const DoctorAppointments = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "upcoming" | "completed" | "cancelled">("all");

  const filteredAppointments = mockAppointments.filter(appointment => {
    const matchesSearch = 
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctorName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.type.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === "all" || 
      (filterStatus === "upcoming" && (appointment.status === "upcoming" || appointment.status === "confirmed")) ||
      (filterStatus === "completed" && appointment.status === "completed") ||
      (filterStatus === "cancelled" && appointment.status === "cancelled");
    
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: mockAppointments.length,
    upcoming: mockAppointments.filter(a => a.status === "upcoming" || a.status === "confirmed").length,
    completed: mockAppointments.filter(a => a.status === "completed").length,
    cancelled: mockAppointments.filter(a => a.status === "cancelled").length
  };

  const handleCall = (id: number) => {
    console.log(`Calling appointment ${id}`);
  };

  const handleVideo = (id: number) => {
    console.log(`Starting video call for appointment ${id}`);
  };

  return (
    <Layout userType="doctor" userName="Dr. Sarah Mitchell" userRole="Cardiologist" activePage="appointments">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">Appointments</h1>
            <p className="text-muted-foreground mt-2">Manage your upcoming and past appointments</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Schedule Appointment
          </Button>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col lg:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search appointments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
          
          <div className="flex gap-2">
            {(["all", "upcoming", "completed", "cancelled"] as const).map((status) => (
              <Button
                key={status}
                variant={filterStatus === status ? "secondary" : "outline"}
                onClick={() => setFilterStatus(status)}
                className="capitalize"
              >
                {status.charAt(0).toUpperCase() + status.slice(1)} ({statusCounts[status]})
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Appointments Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((appointment, index) => (
              <motion.div
                key={appointment.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <AppointmentCard
                  id={appointment.id}
                  patientName={appointment.patientName}
                  doctorName={appointment.doctorName}
                  date={appointment.date}
                  time={appointment.time}
                  type={appointment.type}
                  status={appointment.status}
                  duration={appointment.duration}
                  notes={appointment.notes}
                  onCall={() => handleCall(appointment.id)}
                  onVideo={() => handleVideo(appointment.id)}
                />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <Calendar className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No appointments found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </motion.div>
      </div>
    </Layout>
  );
};

export default DoctorAppointments;