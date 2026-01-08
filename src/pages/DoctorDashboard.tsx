import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Users,
  FileText,
  Bell,
  Settings,
  LogOut,
  Search,
  Plus,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Heart,
  Calendar,
  Home,
  Menu,
  X,
  Pill
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SmartPatientCard from "@/components/SmartPatientCard";
import PrescriptionCard from "@/components/PrescriptionCard";
import { toast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import StatsCard from "@/components/StatsCard";
import RecentAppointments from "@/components/RecentAppointments";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter
} from "@/components/ui/modal";
import PatientForm from "@/components/PatientForm";

const mockPatients = [
  {
    id: 1,
    name: "Sarah Johnson",
    age: 45,
    condition: "Hypertension",
    score: 85,
    trend: "stable" as const,
    lastCheckup: "2024-01-15",
    nextCheckup: "2024-02-15",
    status: "Active",
    riskLevel: "Low",
    alertSent: false
  },
  {
    id: 2,
    name: "Michael Chen",
    age: 32,
    condition: "Diabetes",
    score: 45,
    trend: "down" as const,
    lastCheckup: "2024-01-10",
    nextCheckup: "2024-02-10",
    status: "Active",
    riskLevel: "Medium",
    alertSent: false
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    age: 28,
    condition: "Asthma",
    score: 78,
    trend: "up" as const,
    lastCheckup: "2024-01-12",
    nextCheckup: "2024-02-12",
    status: "Stable",
    riskLevel: "Low",
    alertSent: false
  },
  {
    id: 4,
    name: "James Wilson",
    age: 52,
    condition: "Heart Disease",
    score: 35,
    trend: "down" as const,
    lastCheckup: "2024-01-08",
    nextCheckup: "2024-02-08",
    status: "Critical",
    riskLevel: "High",
    alertSent: false
  },
  {
    id: 5,
    name: "Lisa Anderson",
    age: 41,
    condition: "Thyroid Disorder",
    score: 32,
    trend: "down" as const,
    lastCheckup: "2024-01-11",
    nextCheckup: "2024-02-11",
    status: "Monitoring",
    riskLevel: "High",
    alertSent: false
  }
];

const mockPrescriptions = [
  {
    id: "1",
    patientName: "Sarah Johnson",
    date: "2024-01-15",
    medications: ["Lisinopril 10mg", "Aspirin 81mg"],
    status: "active" as const,
  },
  {
    id: "2",
    patientName: "Michael Chen",
    date: "2024-01-10",
    medications: ["Metformin 500mg", "Vitamin D"],
    status: "active" as const,
  },
];

const mockAppointments = [
  {
    id: 1,
    patientName: "John Smith",
    date: "Jan 15, 2026",
    time: "10:00 AM",
    type: "Consultation",
    status: "confirmed" as const,
    duration: "30 min",
    notes: "Regular checkup for hypertension"
  },
  {
    id: 2,
    patientName: "Emily Davis",
    date: "Jan 15, 2026",
    time: "11:30 AM",
    type: "Follow-up",
    status: "pending" as const,
    duration: "20 min",
    notes: "Post-surgery follow-up"
  },
  {
    id: 3,
    patientName: "Robert Wilson",
    date: "Jan 16, 2026",
    time: "02:00 PM",
    type: "Consultation",
    status: "confirmed" as const,
    duration: "45 min",
    notes: "Initial consultation for diabetes management"
  },
  {
    id: 4,
    patientName: "Lisa Anderson",
    date: "Jan 16, 2026",
    time: "03:30 PM",
    type: "Check-up",
    status: "cancelled" as const,
    duration: "15 min",
    notes: "Annual physical examination"
  },
  {
    id: 5,
    patientName: "David Thompson",
    date: "Jan 17, 2026",
    time: "09:00 AM",
    type: "Consultation",
    status: "confirmed" as const,
    duration: "30 min",
    notes: "Consultation for joint pain"
  }
];

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [patients, setPatients] = useState(mockPatients);
  const [statsData, setStatsData] = useState([
    { title: "Total Patients", value: "128", icon: <Users className="h-6 w-6" />, variant: "primary" as const },
    { title: "Today's Appointments", value: "8", icon: <Calendar className="h-6 w-6" />, variant: "success" as const },
    { title: "Active Prescriptions", value: "42", icon: <Pill className="h-6 w-6" />, variant: "warning" as const },
    { title: "Pending Tasks", value: "5", icon: <AlertTriangle className="h-6 w-6" />, variant: "destructive" as const },
  ]);

  // Calculate dynamic stats based on patient data
  const calculateStats = () => {
    const totalPatients = patients.length;
    const criticalPatients = patients.filter(p => p.score < 50).length;
    const monitoringPatients = patients.filter(p => p.score >= 50 && p.score < 70).length;
    const stablePatients = patients.filter(p => p.score >= 70).length;
    
    return [
      { title: "Total Patients", value: totalPatients.toString(), icon: <Users className="h-6 w-6" />, variant: "primary" as const },
      { title: "Critical Patients", value: criticalPatients.toString(), icon: <AlertTriangle className="h-6 w-6" />, variant: "destructive" as const },
      { title: "Monitoring", value: monitoringPatients.toString(), icon: <Heart className="h-6 w-6" />, variant: "warning" as const },
      { title: "Stable", value: stablePatients.toString(), icon: <TrendingUp className="h-6 w-6" />, variant: "success" as const },
    ];
  };

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddPatient = () => {
    setIsModalOpen(true);
  };

  const handleFormSubmit = (data: any) => {
    const newPatient = {
      id: Math.max(...patients.map(p => p.id), 0) + 1, // Ensure unique ID
      name: data.name,
      age: data.age,
      condition: data.condition,
      score: data.riskScore,
      trend: "stable" as const,
      lastCheckup: new Date().toISOString().split('T')[0],
      nextCheckup: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 30 days from now
      status: data.riskScore >= 70 ? "Stable" : data.riskScore >= 50 ? "Monitoring" : "Critical",
      riskLevel: data.riskScore >= 70 ? "Low" : data.riskScore >= 50 ? "Medium" : "High",
      alertSent: false
    };

    setPatients(prev => [...prev, newPatient]);
    
    // Update stats after adding patient
    setStatsData(calculateStats());
    
    toast({
      title: "Patient Added",
      description: `${data.name} has been added to your patient list.`,
      variant: "success"
    });
    
    setIsModalOpen(false);
  };

  const handleFormCancel = () => {
    setIsModalOpen(false);
  };

  const handleSendWarningAlert = (patientName: string) => {
    toast({
      title: "Warning Alert Sent",
      description: `A warning alert has been sent for ${patientName}.`,
      variant: "success",
      duration: 5000
    });
  };

  const handleAlertSent = (patientName: string) => {
    setPatients(prev => 
      prev.map(patient => 
        patient.name === patientName ? { ...patient, alertSent: true } : patient
      )
    );
  };

  // Use calculated stats instead of hardcoded values
  const calculatedStats = calculateStats();

  return (
    <Layout userType="doctor" userName="Dr. Sarah Mitchell" userRole="Cardiologist" activePage="dashboard">
      <div className="space-y-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, Dr. Mitchell</h1>
            <p className="text-muted-foreground mt-2">Here's what's happening with your practice today.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </Button>
            <Button className="gap-2" onClick={handleAddPatient}>
              <Plus className="h-4 w-4" />
              New Patient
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
          {calculatedStats.map((stat, index) => (
            <StatsCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              variant={stat.variant}
            />
          ))}
        </motion.div>

        {/* Recent Activity Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Patients */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card variant="elevated">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Patients</CardTitle>
                <Button variant="outline" size="sm" onClick={() => navigate('/doctor/patients')}>
                  View All
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredPatients.slice(0, 3).map((patient, index) => (
                  <SmartPatientCard
                    key={patient.id}
                    name={patient.name}
                    age={patient.age}
                    condition={patient.condition}
                    score={patient.score}
                    trend={patient.trend}
                    lastCheckup={patient.lastCheckup}
                    nextCheckup={patient.nextCheckup}
                    index={index}
                    alertSent={patient.alertSent}
                    onWarn={handleSendWarningAlert}
                    onAlertSent={handleAlertSent}
                    patientId={patient.id}
                  />
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Appointments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card variant="elevated">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Appointments</CardTitle>
                <Button variant="outline" size="sm" onClick={() => navigate('/doctor/appointments')}>
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                <RecentAppointments appointments={mockAppointments} />
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Prescriptions Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card variant="elevated">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Prescriptions</CardTitle>
              <Button variant="outline" size="sm" onClick={() => navigate('/doctor/prescriptions')}>
                View All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockPrescriptions.map((prescription, index) => (
                  <PrescriptionCard
                    key={prescription.id}
                    id={prescription.id}
                    patientName={prescription.patientName}
                    date={prescription.date}
                    medications={prescription.medications}
                    status={prescription.status}
                    index={index}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Patient Form Modal */}
      <Modal open={isModalOpen} onOpenChange={setIsModalOpen}>
        <ModalContent>
          <ModalHeader>
            <ModalTitle>Add New Patient</ModalTitle>
            <ModalDescription>
              Enter the patient's information to add them to your practice
            </ModalDescription>
          </ModalHeader>
          <PatientForm onSubmit={handleFormSubmit} onCancel={handleFormCancel} />
        </ModalContent>
      </Modal>
    </Layout>
  );
};

export default DoctorDashboard;