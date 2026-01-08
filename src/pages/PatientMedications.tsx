import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Pill,
  Search,
  Plus,
  Heart,
  CheckCircle,
  Clock,
  Calendar,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import MedicationReminder from "@/components/MedicationReminder";
import Layout from "@/components/Layout";

const mockMedications = [
  {
    id: 1,
    name: "Lisinopril",
    dosage: "10mg",
    time: "8:00 AM",
    frequency: "Once daily",
    taken: true,
    urgent: false,
  },
  {
    id: 2,
    name: "Metformin",
    dosage: "500mg",
    time: "12:00 PM",
    frequency: "Twice daily",
    taken: false,
    urgent: true,
  },
  {
    id: 3,
    name: "Amlodipine",
    dosage: "5mg",
    time: "6:00 PM",
    frequency: "Once daily",
    taken: false,
    urgent: false,
  },
  {
    id: 4,
    name: "Omeprazole",
    dosage: "20mg",
    time: "9:00 PM",
    frequency: "Once daily",
    taken: false,
    urgent: false,
  },
  {
    id: 5,
    name: "Atorvastatin",
    dosage: "40mg",
    time: "10:00 PM",
    frequency: "Once daily",
    taken: true,
    urgent: false,
  },
];

const PatientMedications = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [medications, setMedications] = useState(mockMedications);
  const navigate = useNavigate();

  const filteredMedications = mockMedications.filter((med) =>
    med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    med.dosage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const takenCount = medications.filter((m) => m.taken).length;
  const totalCount = medications.length;
  const adherenceScore = Math.round((takenCount / totalCount) * 100);

  const handleTakeMedication = (id: number) => {
    setMedications((prev) =>
      prev.map((m) => (m.id === id ? { ...m, taken: true, urgent: false } : m))
    );
  };

  return (
    <Layout userType="patient" userName="John Doe" userRole="Patient" activePage="medications">
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-2xl font-bold text-foreground">
          My Medications
        </h2>
        <p className="text-muted-foreground">
          Manage and track your medication schedule
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4 mb-8"
      >
        <Card variant="glass">
          <CardContent className="p-4 text-center">
            <div className="w-10 h-10 mx-auto rounded-xl bg-success/10 flex items-center justify-center mb-2">
              <CheckCircle className="w-5 h-5 text-success" />
            </div>
            <p className="text-2xl font-bold text-foreground">{takenCount}</p>
            <p className="text-xs text-muted-foreground">Taken Today</p>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="p-4 text-center">
            <div className="w-10 h-10 mx-auto rounded-xl bg-warning/10 flex items-center justify-center mb-2">
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <p className="text-2xl font-bold text-foreground">
              {totalCount - takenCount}
            </p>
            <p className="text-xs text-muted-foreground">Remaining</p>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="p-4 text-center">
            <div className="w-10 h-10 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-2">
              <Pill className="w-5 h-5 text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground">{totalCount}</p>
            <p className="text-xs text-muted-foreground">Total Meds</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-4 mb-6"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search medications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Medication
        </Button>
      </motion.div>

      {/* Medication List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-3"
      >
        {filteredMedications.map((med, index) => (
          <MedicationReminder
            key={med.id}
            {...med}
            index={index}
            onTake={() => handleTakeMedication(med.id)}
          />
        ))}
      </motion.div>
    </Layout>
  );
};

export default PatientMedications;