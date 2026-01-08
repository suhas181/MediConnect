import { useState } from "react";
import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SmartPatientCard from "@/components/SmartPatientCard";
import Layout from "@/components/Layout";

const mockPatients = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    age: 42,
    condition: "Cardiology",
    score: 95,
    trend: "stable" as const,
    lastCheckup: "2024-01-15",
    nextCheckup: "2024-02-15",
    status: "Active",
    riskLevel: "Low",
    alertSent: false
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    age: 38,
    condition: "Endocrinology",
    score: 88,
    trend: "up" as const,
    lastCheckup: "2024-01-10",
    nextCheckup: "2024-02-10",
    status: "Active",
    riskLevel: "Low",
    alertSent: false
  },
  {
    id: 3,
    name: "Dr. Emma Rodriguez",
    age: 35,
    condition: "Pulmonology",
    score: 92,
    trend: "stable" as const,
    lastCheckup: "2024-01-12",
    nextCheckup: "2024-02-12",
    status: "Stable",
    riskLevel: "Low",
    alertSent: false
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    age: 50,
    condition: "Cardiology",
    score: 85,
    trend: "up" as const,
    lastCheckup: "2024-01-08",
    nextCheckup: "2024-02-08",
    status: "Active",
    riskLevel: "Low",
    alertSent: false
  },
  {
    id: 5,
    name: "Dr. Lisa Anderson",
    age: 47,
    condition: "Neurology",
    score: 90,
    trend: "stable" as const,
    lastCheckup: "2024-01-11",
    nextCheckup: "2024-02-11",
    status: "Active",
    riskLevel: "Low",
    alertSent: false
  }
];

const PatientPatients = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [patients, setPatients] = useState(mockPatients);

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout userType="patient" userName="John Smith" userRole="Patient" activePage="patients">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Doctors</h1>
            <p className="text-muted-foreground mt-2">Connect with your healthcare providers</p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Doctor
          </Button>
        </div>

        {/* Search */}
        <Card variant="elevated">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search doctors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Doctor List */}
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
            />
          ))}
        </div>

        {filteredPatients.length === 0 && (
          <Card variant="elevated">
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No doctors found matching your criteria.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default PatientPatients;