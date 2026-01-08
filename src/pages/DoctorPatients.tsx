import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SmartPatientCard from "@/components/SmartPatientCard";
import { toast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";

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
  },
  {
    id: 6,
    name: "Robert Kim",
    age: 38,
    condition: "Migraine",
    score: 67,
    trend: "stable" as const,
    lastCheckup: "2024-01-05",
    nextCheckup: "2024-02-05",
    status: "Stable",
    riskLevel: "Low",
    alertSent: false
  },
  {
    id: 7,
    name: "Jennifer Lopez",
    age: 55,
    condition: "Arthritis",
    score: 58,
    trend: "up" as const,
    lastCheckup: "2024-01-03",
    nextCheckup: "2024-02-03",
    status: "Improving",
    riskLevel: "Medium",
    alertSent: false
  },
  {
    id: 8,
    name: "David Brown",
    age: 49,
    condition: "Depression",
    score: 72,
    trend: "up" as const,
    lastCheckup: "2024-01-07",
    nextCheckup: "2024-02-07",
    status: "Improving",
    riskLevel: "Low",
    alertSent: false
  }
];

const DoctorPatients = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "critical" | "monitoring" | "improving" | "active">("all");
  const [patients, setPatients] = useState(mockPatients);

  const filteredPatients = patients
    .filter(patient => {
      const matchesSearch = 
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.condition.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesFilter = true;
      if (filterStatus !== "all") {
        if (filterStatus === "critical") {
          matchesFilter = patient.score < 50;
        } else if (filterStatus === "monitoring") {
          matchesFilter = patient.riskLevel === "High";
        } else if (filterStatus === "improving") {
          matchesFilter = patient.trend === "up";
        } else if (filterStatus === "active") {
          matchesFilter = patient.status === "Active";
        }
      }
      
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => b.score - a.score);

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

  const handleAddPatient = () => {
    // In a real app, this would open a modal, but for now we'll just show a toast
    toast({
      title: "Add Patient",
      description: "Add patient functionality would open here.",
      variant: "default"
    });
  };

  return (
    <Layout userType="doctor" userName="Dr. Sarah Mitchell" userRole="Cardiologist" activePage="patients">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Patients</h1>
            <p className="text-muted-foreground mt-2">Manage your patient list and monitor their health status</p>
          </div>
          <Button className="gap-2" onClick={handleAddPatient}>
            <Plus className="h-4 w-4" />
            New Patient
          </Button>
        </div>

        {/* Search and Filters */}
        <Card variant="elevated">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filterStatus === "all" ? "default" : "outline"}
                  onClick={() => setFilterStatus("all")}
                >
                  All
                </Button>
                <Button
                  variant={filterStatus === "critical" ? "default" : "outline"}
                  onClick={() => setFilterStatus("critical")}
                >
                  Critical
                </Button>
                <Button
                  variant={filterStatus === "monitoring" ? "default" : "outline"}
                  onClick={() => setFilterStatus("monitoring")}
                >
                  Monitoring
                </Button>
                <Button
                  variant={filterStatus === "improving" ? "default" : "outline"}
                  onClick={() => setFilterStatus("improving")}
                >
                  Improving
                </Button>
                <Button
                  variant={filterStatus === "active" ? "default" : "outline"}
                  onClick={() => setFilterStatus("active")}
                >
                  Active
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Patient List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPatients.map((patient, index) => (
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
        </div>

        {filteredPatients.length === 0 && (
          <Card variant="elevated">
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No patients found matching your criteria.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default DoctorPatients;