import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  User, 
  Calendar, 
  AlertTriangle, 
  Bell, 
  Heart, 
  Stethoscope, 
  Phone, 
  Mail, 
  MapPin, 
  CalendarCheck, 
  TrendingUp, 
  TrendingDown,
  ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import AppointmentCard from "@/components/AppointmentCard";

interface PatientDetails {
  id: number;
  name: string;
  age: number;
  gender: string;
  condition: string;
  score: number;
  trend: "up" | "down" | "stable";
  lastCheckup: string;
  nextCheckup: string;
  status: string;
  riskLevel: string;
  contact: string;
  address: string;
  emergencyContact: string;
  medicalHistory: string;
  allergies: string[];
  medications: string[];
  alertSent: boolean;
}

interface Appointment {
  id: number;
  patientName: string;
  date: string;
  time: string;
  type: string;
  status: "upcoming" | "completed" | "cancelled" | "confirmed";
  duration: string;
  notes: string;
}

interface Alert {
  id: number;
  title: string;
  description: string;
  date: string;
  type: "warning" | "critical" | "info";
  read: boolean;
}

const mockPatient: PatientDetails = {
  id: 1,
  name: "Sarah Johnson",
  age: 45,
  gender: "Female",
  condition: "Hypertension",
  score: 85,
  trend: "stable",
  lastCheckup: "2024-01-15",
  nextCheckup: "2024-02-15",
  status: "Active",
  riskLevel: "Low",
  contact: "+1 (555) 123-4567",
  address: "123 Main St, New York, NY 10001",
  emergencyContact: "Michael Johnson - +1 (555) 987-6543",
  medicalHistory: "Hypertension, mild diabetes",
  allergies: ["Penicillin", "Peanuts"],
  medications: ["Lisinopril 10mg", "Aspirin 81mg"],
  alertSent: false
};

const mockAppointments: Appointment[] = [
  {
    id: 1,
    patientName: "Sarah Johnson",
    date: "Jan 15, 2026",
    time: "10:00 AM",
    type: "Consultation",
    status: "completed" as const,
    duration: "30 min",
    notes: "Regular checkup for hypertension"
  },
  {
    id: 2,
    patientName: "Sarah Johnson",
    date: "Feb 15, 2026",
    time: "11:30 AM",
    type: "Follow-up",
    status: "confirmed" as const,
    duration: "20 min",
    notes: "Post-surgery follow-up"
  },
  {
    id: 3,
    patientName: "Sarah Johnson",
    date: "Mar 10, 2026",
    time: "02:00 PM",
    type: "Check-up",
    status: "upcoming" as const,
    duration: "45 min",
    notes: "Annual physical examination"
  }
];

const mockAlerts: Alert[] = [
  {
    id: 1,
    title: "Medication Refill Required",
    description: "Patient needs to refill Lisinopril prescription",
    date: "2024-01-10",
    type: "info",
    read: true
  },
  {
    id: 2,
    title: "Appointment Missed",
    description: "Patient missed scheduled appointment on Jan 5",
    date: "2024-01-06",
    type: "warning",
    read: false
  },
  {
    id: 3,
    title: "Critical Lab Results",
    description: "Lab results show concerning blood pressure levels",
    date: "2024-01-05",
    type: "critical",
    read: false
  }
];

const PatientDetailsPage = () => {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState<PatientDetails>(mockPatient);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [loading, setLoading] = useState(false);

  const handleSendAlert = () => {
    toast({
      title: "Alert Sent",
      description: `A warning alert has been sent for ${patient.name}.`,
      variant: "success",
      duration: 5000
    });
    
    setPatient(prev => ({ ...prev, alertSent: true }));
  };

  const handleMarkAsRead = (alertId: number) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId ? { ...alert, read: true } : alert
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setAlerts(prev => 
      prev.map(alert => 
        ({ ...alert, read: true })
      )
    );
  };

  const getScoreColor = () => {
    if (patient.score >= 80) return "text-success";
    if (patient.score >= 50) return "text-warning";
    return "text-destructive";
  };

  const getScoreBg = () => {
    if (patient.score >= 80) return "bg-success/10";
    if (patient.score >= 50) return "bg-warning/10";
    return "bg-destructive/10";
  };

  const getTrendIcon = () => {
    if (patient.trend === "up") return <TrendingUp className="w-5 h-5 text-success" />;
    if (patient.trend === "down") return <TrendingDown className="w-5 h-5 text-destructive" />;
    return <TrendingUp className="w-5 h-5 text-muted-foreground" />;
  };

  const getAlertBadge = (type: string) => {
    switch (type) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>;
      case "warning":
        return <Badge variant="warning">Warning</Badge>;
      default:
        return <Badge variant="secondary">Info</Badge>;
    }
  };

  return (
    <Layout userType="doctor" userName="Dr. Sarah Mitchell" userRole="Cardiologist" activePage="patients">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate('/doctor/patients')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-3xl font-bold text-foreground">Patient Details</h1>
        </div>

        {/* Patient Info Card */}
        <Card variant="elevated">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Avatar and Basic Info */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden border-2 border-primary/20">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{patient.name}</h2>
                  <p className="text-muted-foreground">{patient.age} years • {patient.gender}</p>
                  <p className="text-muted-foreground">{patient.condition}</p>
                </div>
              </div>

              {/* Score and Status */}
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className={`${getScoreBg()} rounded-lg p-4 flex flex-col items-center justify-center`}>
                  <span className="text-sm text-muted-foreground">Risk Score</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-2xl font-bold ${getScoreColor()}`}>{patient.score}</span>
                    {getTrendIcon()}
                  </div>
                </div>
                <div className="bg-secondary/10 rounded-lg p-4 flex flex-col items-center justify-center">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge variant={patient.score >= 80 ? "success" : patient.score >= 50 ? "warning" : "destructive"} className="mt-1">
                    {patient.status}
                  </Badge>
                </div>
                <div className="bg-secondary/10 rounded-lg p-4 flex flex-col items-center justify-center">
                  <span className="text-sm text-muted-foreground">Risk Level</span>
                  <Badge variant={patient.riskLevel === "High" ? "destructive" : patient.riskLevel === "Medium" ? "warning" : "success"} className="mt-1">
                    {patient.riskLevel}
                  </Badge>
                </div>
                <div className="bg-secondary/10 rounded-lg p-4 flex flex-col items-center justify-center">
                  <span className="text-sm text-muted-foreground">Last Checkup</span>
                  <span className="text-sm font-medium mt-1">{patient.lastCheckup}</span>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Phone:</span>
                <span>{patient.contact}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Address:</span>
                <span className="truncate">{patient.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Emergency:</span>
                <span className="truncate">{patient.emergencyContact}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Medical Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Medical Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-medium text-foreground">Medical History</h3>
                <p className="text-muted-foreground text-sm mt-1">{patient.medicalHistory}</p>
              </div>
              <div>
                <h3 className="font-medium text-foreground">Allergies</h3>
                <div className="flex flex-wrap gap-2 mt-1">
                  {patient.allergies.map((allergy, index) => (
                    <Badge key={index} variant="destructive">{allergy}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-medium text-foreground">Current Medications</h3>
                <div className="flex flex-wrap gap-2 mt-1">
                  {patient.medications.map((medication, index) => (
                    <Badge key={index} variant="outline">{medication}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full gap-2" onClick={() => navigate(`/doctor/appointments?patient=${patient.id}`)}>
                <CalendarCheck className="w-4 h-4" />
                Schedule Appointment
              </Button>
              <Button 
                variant={patient.score < 50 ? "destructive" : "outline"} 
                className="w-full gap-2"
                onClick={handleSendAlert}
                disabled={patient.alertSent}
              >
                <Bell className="w-4 h-4" />
                {patient.alertSent ? "Alert Sent" : "Send Warning Alert"}
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <Stethoscope className="w-4 h-4" />
                Add Note
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Appointments and Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Appointments */}
          <Card variant="elevated">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Appointments
              </CardTitle>
              <Button variant="outline" size="sm" onClick={() => navigate('/doctor/appointments')}>
                View All
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockAppointments.slice(0, 3).map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  id={appointment.id}
                  patientName={appointment.patientName}
                  date={appointment.date}
                  time={appointment.time}
                  type={appointment.type}
                  status={appointment.status}
                  duration={appointment.duration}
                  notes={appointment.notes}
                />
              ))}
            </CardContent>
          </Card>

          {/* Alerts */}
          <Card variant="elevated">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Alerts
                {alerts.filter(a => !a.read).length > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {alerts.filter(a => !a.read).length} Unread
                  </Badge>
                )}
              </CardTitle>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleMarkAllAsRead}
                disabled={alerts.every(a => a.read)}
              >
                Mark All Read
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {alerts.length > 0 ? (
                alerts.map((alert) => (
                  <div 
                    key={alert.id} 
                    className={`p-4 rounded-lg border-l-4 ${
                      alert.type === "critical" ? "border-destructive bg-destructive/5" :
                      alert.type === "warning" ? "border-warning bg-warning/5" : 
                      "border-primary bg-primary/5"
                    } ${!alert.read ? "ring-1 ring-border/50" : ""}`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          {getAlertBadge(alert.type)}
                          {!alert.read && <Badge variant="destructive">New</Badge>}
                        </div>
                        <h3 className="font-semibold mt-2">{alert.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{alert.date}</span>
                    </div>
                    {!alert.read && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="mt-3 h-8 text-xs"
                        onClick={() => handleMarkAsRead(alert.id)}
                      >
                        Mark as Read
                      </Button>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground text-center py-4">No alerts available</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default PatientDetailsPage;