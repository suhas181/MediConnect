import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Users, 
  FileText, 
  Bell, 
  Settings, 
  LogOut, 
  Menu,
  X,
  Heart,
  Pill,
  Calendar,
  User
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface SidebarProps {
  userType: 'doctor' | 'patient';
  userName?: string;
  userRole?: string;
  activePage?: string;
}

const Sidebar = ({ 
  userType, 
  userName = "User", 
  userRole = userType === 'doctor' ? 'Doctor' : 'Patient',
  activePage = 'dashboard'
}: SidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = userType === 'doctor' 
    ? [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'patients', label: 'Patients', icon: Users },
        { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
        { id: 'appointments', label: 'Appointments', icon: Calendar },
        { id: 'notifications', label: 'Notifications', icon: Bell },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'medications', label: 'Medications', icon: Pill },
        { id: 'prescriptions', label: 'Prescriptions', icon: FileText },
        { id: 'doctors', label: 'My Doctors', icon: User },
        { id: 'appointments', label: 'Appointments', icon: Calendar },
      ];

  const handleNavigation = (page: string) => {
    if (userType === 'doctor') {
      switch(page) {
        case 'dashboard':
          navigate('/doctor');
          break;
        case 'patients':
          navigate('/doctor/patients');
          break;
        case 'prescriptions':
          navigate('/doctor/prescriptions');
          break;
        case 'appointments':
          navigate('/doctor/appointments');
          break;
        case 'notifications':
          navigate('/doctor/notifications');
          break;
        default:
          navigate('/doctor');
      }
    } else {
      switch(page) {
        case 'dashboard':
          navigate('/patient');
          break;
        case 'medications':
          navigate('/patient/medications');
          break;
        case 'prescriptions':
          navigate('/patient/prescriptions');
          break;
        case 'doctors':
          navigate('/patient/doctors');
          break;
        case 'appointments':
          navigate('/patient/appointments');
          break;
        default:
          navigate('/patient');
      }
    }
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden fixed top-4 left-4 z-50"
        onClick={() => setIsOpen(true)}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`fixed top-0 left-0 h-full bg-card border-r border-border z-50 w-64 flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static md:h-auto md:border-r md:border-b-0`}
        initial={false}
        animate={{ x: isOpen ? 0 : "-100%" }}
        exit={{ x: "-100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
      >
        {/* Close button for mobile */}
        <div className="p-4 border-b border-border md:hidden flex justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* User profile */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{userName}</h3>
              <p className="text-xs text-muted-foreground">{userRole}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2">
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <motion.li key={item.id}>
                <Button
                  variant={activePage === item.id ? "secondary" : "ghost"}
                  className="w-full justify-start gap-2"
                  onClick={() => handleNavigation(item.id)}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              </motion.li>
            ))}
          </ul>
        </nav>

        {/* Bottom section */}
        <div className="p-2 border-t border-border">
          <Button
            variant="ghost"
            className="w-full justify-start gap-2"
            onClick={() => navigate("/")}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </motion.aside>

      {/* Spacer for mobile */}
      <div className="md:hidden h-16" />
    </>
  );
};

export default Sidebar;