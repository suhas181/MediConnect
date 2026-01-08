import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  User,
  Search,
  Phone,
  Mail,
  Heart,
  Stethoscope,
  Star,
  Building,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import DoctorCard from "@/components/DoctorCard";
import Layout from "@/components/Layout";

const mockDoctors = [
  {
    name: "Dr. Sarah Mitchell",
    specialty: "Internal Medicine",
    hospital: "City General Hospital",
    phone: "+1 (555) 123-4567",
    nextAppointment: "Jan 15, 2026 at 10:00 AM",
    rating: 4.9,
  },
  {
    name: "Dr. Michael Chen",
    specialty: "Cardiology",
    hospital: "Regional Medical Center",
    phone: "+1 (555) 234-5678",
    nextAppointment: "Jan 20, 2026 at 2:30 PM",
    rating: 4.8,
  },
  {
    name: "Dr. Emily Rodriguez",
    specialty: "Endocrinology",
    hospital: "Metropolitan Health Clinic",
    phone: "+1 (555) 345-6789",
    nextAppointment: "Available Now",
    rating: 4.7,
  },
  {
    name: "Dr. Robert Williams",
    specialty: "Pulmonology",
    hospital: "Lung Care Institute",
    phone: "+1 (555) 456-7890",
    nextAppointment: "Jan 18, 2026 at 11:00 AM",
    rating: 4.9,
  },
];

const PatientDoctors = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filteredDoctors = mockDoctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layout userType="patient" userName="John Doe" userRole="Patient" activePage="doctors">
      {/* Page Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-2xl font-bold text-foreground">
          My Doctors
        </h2>
        <p className="text-muted-foreground">
          View and contact your healthcare providers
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
            placeholder="Search doctors..."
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
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
      >
        <Card variant="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{filteredDoctors.length}</p>
                <p className="text-xs text-muted-foreground">Total Doctors</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {filteredDoctors.filter(d => d.specialty.includes('Medicine')).length}
                </p>
                <p className="text-xs text-muted-foreground">Primary Care</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {filteredDoctors.length > 0 
                    ? (filteredDoctors.reduce((sum, d) => sum + d.rating, 0) / filteredDoctors.length).toFixed(1)
                    : 0
                  }
                </p>
                <p className="text-xs text-muted-foreground">Avg Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="glass">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Building className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {[...new Set(filteredDoctors.map(d => d.hospital.split(' ')[0]))].length}
                </p>
                <p className="text-xs text-muted-foreground">Health Systems</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Doctor List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        {filteredDoctors.map((doctor, index) => (
          <Card key={index} variant="glass" className="overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden border-2 border-primary/20">
                  <User className="w-6 h-6 text-primary" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-foreground truncate">{doctor.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-warning fill-warning" />
                      <span className="text-sm font-semibold">{doctor.rating}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                  <p className="text-sm text-muted-foreground">{doctor.hospital}</p>
                  
                  <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                    <Phone className="w-3 h-3" />
                    <span className="text-sm">{doctor.phone}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-1 text-muted-foreground">
                    <span className="text-xs">Next appointment: {doctor.nextAppointment}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2">
                  <Button variant="ghost" size="sm">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Mail className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </Layout>
  );
};

export default PatientDoctors;