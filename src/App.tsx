import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import NotFound from "./pages/NotFound";
import DoctorPatients from "./pages/DoctorPatients";
import DoctorPrescriptions from "./pages/DoctorPrescriptions";
import DoctorAppointments from "./pages/DoctorAppointments";
import PatientMedications from "./pages/PatientMedications";
import PatientPrescriptions from "./pages/PatientPrescriptions";
import PatientDoctors from "./pages/PatientDoctors";
import PatientAppointments from "./pages/PatientAppointments";
import DoctorNotifications from "./pages/DoctorNotifications";
import Appointments from "./pages/Appointments";
import PatientNotifications from "./pages/PatientNotifications";
import PatientPatients from "./pages/PatientPatients";
import PatientDetailsPage from "./pages/PatientDetails";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <TooltipProvider>
          <div className="min-h-screen bg-gradient-to-br from-background to-muted">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/doctor" element={<DoctorDashboard />} />
              <Route path="/doctor/patients" element={<DoctorPatients />} />
              <Route path="/doctor/patients/:patientId" element={<PatientDetailsPage />} />
              <Route path="/doctor/prescriptions" element={<DoctorPrescriptions />} />
              <Route path="/doctor/appointments" element={<DoctorAppointments />} />
              <Route path="/doctor/notifications" element={<DoctorNotifications />} />
              <Route path="/patient" element={<PatientDashboard />} />
              <Route path="/patient/medications" element={<PatientMedications />} />
              <Route path="/patient/prescriptions" element={<PatientPrescriptions />} />
              <Route path="/patient/doctors" element={<PatientDoctors />} />
              <Route path="/patient/appointments" element={<PatientAppointments />} />
              <Route path="/patient/notifications" element={<PatientNotifications />} />
              <Route path="/patient/patients" element={<PatientPatients />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
          <Toaster />
          <Sonner />
        </TooltipProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;