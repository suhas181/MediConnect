import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Pill,
  FileText,
  Camera,
  Bell,
  Settings,
  LogOut,
  Heart,
  CheckCircle,
  Clock,
  Home,
  User,
  Calendar,
  Menu,
  X,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import DoctorCard from "@/components/DoctorCard";
import MedicationReminder from "@/components/MedicationReminder";
import ScoreCard from "@/components/ScoreCard";
import UploadPrescription from "@/components/UploadPrescription";
import { toast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import StatsCard from "@/components/StatsCard";
import RecentAppointments from "@/components/RecentAppointments";

const mockDoctor = {
  name: "Dr. Sarah Mitchell",
  specialty: "Cardiologist",
  rating: 4.9,
  hospital: "City Medical Center",
  phone: "+1 (555) 123-4567",
  nextAppointment: "Jan 20, 2026",
  image: "/placeholder-doctor.jpg",
  availability: ["Mon-Fri", "9AM-5PM"],
};

const mockMedications = [
  {
    id: 1,
    name: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    time: "Morning",
    status: "active",
  },
  {
    id: 2,
    name: "Metformin",
    dosage: "500mg",
    frequency: "Twice daily",
    time: "Morning & Evening",
    status: "active",
  },
];

const mockAppointments = [
  {
    id: 1,
    patientName: "Alex Johnson",
    date: "Jan 18, 2026",
    time: "10:00 AM",
    type: "Consultation",
    status: "confirmed" as const,
    duration: "30 min",
    notes: "Regular checkup for hypertension"
  },
  {
    id: 2,
    patientName: "Alex Johnson",
    date: "Jan 20, 2026",
    time: "02:30 PM",
    type: "Follow-up",
    status: "confirmed" as const,
    duration: "45 min",
    notes: "Post-surgery follow-up"
  },
  {
    id: 3,
    patientName: "Alex Johnson",
    date: "Dec 15, 2025",
    time: "11:00 AM",
    type: "Consultation",
    status: "completed" as const,
    duration: "30 min",
    notes: "Initial consultation for diabetes management"
  }
];

const PatientDashboard = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const statsData = [
    { title: "Active Medications", value: "4", icon: <Pill className="h-6 w-6" />, variant: "primary" as const },
    { title: "Upcoming Appointments", value: "2", icon: <Calendar className="h-6 w-6" />, variant: "success" as const },
    { title: "Active Prescriptions", value: "3", icon: <FileText className="h-6 w-6" />, variant: "warning" as const },
    { title: "Health Score", value: "85%", icon: <Heart className="h-6 w-6" />, variant: "success" as const },
  ];

  return (
    <Layout userType="patient" userName="Alex Johnson" userRole="Patient" activePage="dashboard">
      <div className="space-y-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, Alex</h1>
            <p className="text-muted-foreground mt-2">Here's your health summary for today.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </Button>
            <Button className="gap-2">
              <Calendar className="h-4 w-4" />
              Book Appointment
            </Button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {statsData.map((stat, index) => (
            <StatsCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              variant={stat.variant}
            />
          ))}
        </motion.div>

        {/* Health Score & Doctor Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Health Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ScoreCard 
              score={85} 
              trend="stable" 
              trendPercentage={0}
              label="Health Score"
            />
          </motion.div>

          {/* Current Doctor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2"
          >
            <Card variant="elevated">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Your Doctor</CardTitle>
                <Button variant="outline" size="sm" onClick={() => navigate('/patient/doctors')}>
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <DoctorCard
                  name={mockDoctor.name}
                  specialty={mockDoctor.specialty}
                  hospital={mockDoctor.hospital}
                  phone={mockDoctor.phone}
                  nextAppointment={mockDoctor.nextAppointment}
                  rating={mockDoctor.rating}
                  avatarUrl={mockDoctor.image}
                />
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Appointments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card variant="elevated">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Appointments</CardTitle>
                <Button variant="outline" size="sm" onClick={() => navigate('/patient/appointments')}>
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <RecentAppointments appointments={mockAppointments} />
              </CardContent>
            </Card>
          </motion.div>

          {/* Medication Reminders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card variant="elevated">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Medication Reminders</CardTitle>
                <Button variant="outline" size="sm" onClick={() => navigate('/patient/medications')}>
                  View All
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockMedications.slice(0, 2).map((med, index) => (
                  <MedicationReminder
                    key={med.id}
                    name={med.name}
                    dosage={med.dosage}
                    frequency={med.frequency}
                    time={med.time}
                    index={index}
                  />
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Upload Prescription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Upload Prescription</CardTitle>
            </CardHeader>
            <CardContent>
              <UploadPrescription />
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Layout>
  );
};

export default PatientDashboard;