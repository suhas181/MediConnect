import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  Home, 
  Users, 
  Calendar, 
  Pill, 
  User, 
  Menu, 
  X, 
  HeartPulse, 
  Bell,
  Settings,
  LogOut,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import NotificationsDropdown from "@/components/NotificationsDropdown";

interface LayoutProps {
  children: React.ReactNode;
  userType: 'doctor' | 'patient';
  userName?: string;
  userRole?: string;
  activePage?: string;
}

interface Notification {
  id: number;
  title: string;
  description: string;
  timestamp: string;
  type: "info" | "warning" | "urgent" | "appointment";
  read: boolean;
}

const Layout = ({ 
  children, 
  userType, 
  userName = "User", 
  userRole = userType === 'doctor' ? 'Doctor' : 'Patient',
  activePage = 'dashboard'
}: LayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: "Appointment Reminder",
      description: "You have an appointment with John Smith today at 2:00 PM",
      timestamp: "10 mins ago",
      type: "appointment",
      read: false
    },
    {
      id: 2,
      title: "Lab Results Ready",
      description: "Your lab results from yesterday are now available",
      timestamp: "1 hour ago",
      type: "info",
      read: false
    },
    {
      id: 3,
      title: "Medication Refill Needed",
      description: "Your prescription for Lisinopril is ready for refill",
      timestamp: "2 hours ago",
      type: "warning",
      read: true
    },
    {
      id: 4,
      title: "System Maintenance",
      description: "Scheduled maintenance on Sunday from 2-4 AM",
      timestamp: "1 day ago",
      type: "info",
      read: true
    },
    {
      id: 5,
      title: "Urgent: Follow-up Required",
      description: "Dr. Johnson requests an immediate follow-up for patient case #12345",
      timestamp: "1 day ago",
      type: "urgent",
      read: false
    }
  ]);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = userType === 'doctor' 
    ? [
        { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/doctor' },
        { id: 'patients', label: 'Patients', icon: Users, path: '/doctor/patients' },
        { id: 'appointments', label: 'Appointments', icon: Calendar, path: '/doctor/appointments' },
        { id: 'prescriptions', label: 'Prescriptions', icon: Pill, path: '/doctor/prescriptions' },
        { id: 'notifications', label: 'Notifications', icon: Bell, path: '/doctor/notifications' },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/patient' },
        { id: 'doctors', label: 'Doctors', icon: Users, path: '/patient/doctors' },
        { id: 'appointments', label: 'Appointments', icon: Calendar, path: '/patient/appointments' },
        { id: 'medications', label: 'Medications', icon: Pill, path: '/patient/medications' },
        { id: 'prescriptions', label: 'Prescriptions', icon: FileText, path: '/patient/prescriptions' },
        { id: 'notifications', label: 'Notifications', icon: Bell, path: '/patient/notifications' },
      ];

  // Sync active page with current route
  useEffect(() => {
    const currentPath = location.pathname;
    const activeItem = menuItems.find(item => 
      currentPath.includes(item.id) || currentPath === item.path
    );
    if (activeItem) {
      // We don't need to set active page as a state since we're using props
    }
  }, [location.pathname, menuItems]);

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsSidebarOpen(false);
  };

  const isActive = (id: string) => {
    const currentPath = location.pathname;
    return currentPath.includes(id) || 
           (id === 'dashboard' && (currentPath === '/doctor' || currentPath === '/patient'));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
  };

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-background to-muted overflow-hidden">
      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 z-50 h-full w-64 bg-card/90 backdrop-blur-xl border-r border-border shadow-2xl md:static md:translate-x-0"
          >
            <div className="flex h-full flex-col">
              {/* Logo/Header */}
              <div className="flex items-center gap-3 p-5 border-b border-border">
                <div className="p-2.5 rounded-xl bg-gradient-primary text-primary-foreground">
                  <HeartPulse className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">MediConnect</h1>
                  <p className="text-xs text-muted-foreground">Healthcare Platform</p>
                </div>
              </div>

              {/* User Info */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{userName}</p>
                    <p className="text-xs text-muted-foreground">{userRole}</p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="flex-1 overflow-y-auto p-2">
                <ul className="space-y-1">
                  {menuItems.map((item) => (
                    <li key={item.id}>
                      <Button
                        variant={isActive(item.id) ? "secondary" : "ghost"}
                        className={`w-full justify-start gap-3 rounded-lg ${isActive(item.id) ? 'shadow-sm' : ''}`}
                        onClick={() => handleNavigation(item.path)}
                      >
                        <item.icon className="h-5 w-5" />
                        <span>{item.label}</span>
                      </Button>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Bottom Actions */}
              <div className="p-4 border-t border-border">
                <Button variant="outline" className="w-full gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                </Button>
                <Button variant="outline" className="w-full gap-2 mt-2 text-destructive hover:text-destructive">
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="border-b border-border bg-card/80 backdrop-blur-lg sticky top-0 z-40">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="hidden md:flex items-center gap-2">
                <div className="p-2.5 rounded-xl bg-gradient-primary text-primary-foreground">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <h1 className="text-lg font-bold text-foreground">MediConnect</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <NotificationsDropdown 
                notifications={notifications} 
                onMarkAllAsRead={markAllAsRead}
                onMarkAsRead={markAsRead}
              />
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-primary text-primary-foreground flex items-center justify-center">
                  <User className="h-4 w-4" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-foreground">{userName}</p>
                  <p className="text-xs text-muted-foreground">{userRole}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-muted/10 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile menu button (when sidebar is closed) */}
      {!isSidebarOpen && (
        <Button
          variant="outline"
          size="icon"
          className="fixed bottom-4 right-4 z-50 md:hidden rounded-full shadow-lg bg-gradient-primary text-primary-foreground hover:bg-primary/90"
          onClick={() => setIsSidebarOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </Button>
      )}
    </div>
  );
};

export default Layout;