import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Search,
  Download,
  Eye,
  Heart,
  Calendar,
  Clock,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PrescriptionCard from "@/components/PrescriptionCard";
import UploadPrescription from "@/components/UploadPrescription";
import { toast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";

const mockPrescriptions = [
  {
    id: "RX-001",
    patientName: "John Doe",
    date: "Dec 20, 2025",
    medications: ["Lisinopril 10mg", "Amlodipine 5mg", "Aspirin 81mg"],
    status: "active" as const,
  },
  {
    id: "RX-002",
    patientName: "John Doe",
    date: "Nov 15, 2025",
    medications: ["Metformin 500mg", "Glipizide 5mg"],
    status: "active" as const,
  },
  {
    id: "RX-003",
    patientName: "John Doe",
    date: "Oct 10, 2025",
    medications: ["Albuterol Inhaler", "Fluticasone 250mcg"],
    status: "completed" as const,
  },
  {
    id: "RX-004",
    patientName: "John Doe",
    date: "Sep 5, 2025",
    medications: ["Warfarin 5mg", "Atorvastatin 20mg"],
    status: "completed" as const,
  },
  {
    id: "RX-005",
    patientName: "John Doe",
    date: "Aug 20, 2025",
    medications: ["Sertraline 50mg", "B12 Vitamin 1000mcg"],
    status: "expired" as const,
  },
];

const PatientPrescriptions = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filteredPrescriptions = mockPrescriptions.filter((p) =>
    p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.medications.some(med => med.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <Layout userType="patient" userName="John Doe" userRole="Patient" activePage="medications">
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-2xl font-bold text-foreground">
          My Prescriptions
        </h2>
        <p className="text-muted-foreground">
          View and manage your prescriptions
        </p>
      </motion.div>

      {/* Upload Prescription */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <UploadPrescription
          onUpload={() => {
            toast({
              title: "Prescription Uploaded!",
              description:
                "We've scanned your prescription and added the medications.",
            });
          }}
        />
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
            placeholder="Search prescriptions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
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
                <Clock className="w-5 h-5 text-success" />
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
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {filteredPrescriptions.filter(p => p.status === 'completed').length}
                </p>
                <p className="text-xs text-muted-foreground">Filled</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-destructive-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {filteredPrescriptions.filter(p => p.status === 'expired').length}
                </p>
                <p className="text-xs text-muted-foreground">Expired</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Prescription List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filteredPrescriptions.map((prescription, index) => (
          <PrescriptionCard key={prescription.id} {...prescription} index={index} />
        ))}
      </motion.div>
    </Layout>
  );
};

export default PatientPrescriptions;