import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Search,
  Plus,
  Heart,
  Download,
  Eye,
  Send,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PrescriptionCard from "@/components/PrescriptionCard";
import Layout from "@/components/Layout";

const mockPrescriptions = [
  {
    id: "RX-2025-001",
    patientName: "Sarah Johnson",
    date: "Dec 15, 2025",
    medications: ["Lisinopril 10mg", "Amlodipine 5mg", "Aspirin 81mg"],
    status: "active" as const,
  },
  {
    id: "RX-2025-002",
    patientName: "Michael Chen",
    date: "Dec 20, 2025",
    medications: ["Metformin 500mg", "Glipizide 5mg"],
    status: "active" as const,
  },
  {
    id: "RX-2025-003",
    patientName: "Emily Davis",
    date: "Dec 18, 2025",
    medications: ["Albuterol Inhaler", "Fluticasone 250mcg"],
    status: "active" as const,
  },
  {
    id: "RX-2025-004",
    patientName: "Robert Wilson",
    date: "Dec 22, 2025",
    medications: ["Warfarin 5mg", "Atorvastatin 20mg"],
    status: "pending" as const,
  },
  {
    id: "RX-2025-005",
    patientName: "Lisa Anderson",
    date: "Dec 10, 2025",
    medications: ["Sertraline 50mg", "B12 Vitamin 1000mcg"],
    status: "completed" as const,
  },
];

const DoctorPrescriptions = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filteredPrescriptions = mockPrescriptions.filter((p) =>
    p.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout userType="doctor" userName="Dr. Smith" userRole="Cardiologist" activePage="medications">
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-2xl font-bold text-foreground">
          Prescriptions
        </h2>
        <p className="text-muted-foreground">
          Manage and review prescriptions for your patients
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4 mb-6"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search prescriptions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Prescription
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <Card variant="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{filteredPrescriptions.length}</p>
                <p className="text-xs text-muted-foreground">Total</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                <Send className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {filteredPrescriptions.filter(p => p.status === 'active').length}
                </p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
                <Eye className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {filteredPrescriptions.filter(p => p.status === 'pending').length}
                </p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Download className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {filteredPrescriptions.filter(p => p.status === 'completed').length}
                </p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Prescription List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filteredPrescriptions.map((prescription, index) => (
          <PrescriptionCard key={prescription.id} {...prescription} index={index} />
        ))}
      </motion.div>
    </Layout>
  );
};

export default DoctorPrescriptions;