import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Check,
  CheckCircle,
  Calendar,
  AlertTriangle,
  Info,
  Filter,
  Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";

interface Notification {
  id: number;
  title: string;
  description: string;
  timestamp: string;
  type: "info" | "warning" | "urgent" | "appointment";
  read: boolean;
}

const PatientNotifications = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: "Appointment Reminder",
      description: "You have an appointment with Dr. Sarah Mitchell today at 2:00 PM",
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
      description: "Dr. Johnson requests an immediate follow-up for your case",
      timestamp: "1 day ago",
      type: "urgent",
      read: false
    },
    {
      id: 6,
      title: "New Message from Doctor",
      description: "Dr. Mitchell has sent you a new message regarding your treatment",
      timestamp: "2 days ago",
      type: "info",
      read: false
    },
    {
      id: 7,
      title: "Prescription Ready",
      description: "Your prescription refill is ready for pickup at the pharmacy",
      timestamp: "3 days ago",
      type: "appointment",
      read: true
    }
  ]);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [searchTerm, setSearchTerm] = useState("");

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

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = 
      notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notification.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = 
      filter === "all" || 
      (filter === "read" && notification.read) || 
      (filter === "unread" && !notification.read);
    
    return matchesSearch && matchesFilter;
  });

  // Get notification icon based on type
  const getIcon = (type: string) => {
    switch (type) {
      case "urgent":
        return <AlertTriangle className="w-5 h-5 text-destructive" />;
      case "appointment":
        return <Calendar className="w-5 h-5 text-primary" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      default:
        return <Info className="w-5 h-5 text-primary" />;
    }
  };

  // Get notification badge based on type
  const getBadge = (type: string) => {
    switch (type) {
      case "urgent":
        return <Badge variant="destructive">Urgent</Badge>;
      case "appointment":
        return <Badge variant="success">Appointment</Badge>;
      case "warning":
        return <Badge variant="warning">Warning</Badge>;
      default:
        return <Badge variant="secondary">Info</Badge>;
    }
  };

  return (
    <Layout userType="patient" userName="Alex Johnson" userRole="Patient" activePage="notifications">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground mt-2">Manage your notifications and alerts</p>
          </div>
          <Button onClick={markAllAsRead} disabled={notifications.filter(n => !n.read).length === 0}>
            Mark all as read
          </Button>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col lg:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
          
          <div className="flex gap-2">
            {(["all", "unread", "read"] as const).map((status) => (
              <Button
                key={status}
                variant={filter === status ? "secondary" : "outline"}
                onClick={() => setFilter(status)}
                className="capitalize"
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Notifications List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {filteredNotifications.length > 0 ? (
            <div className="space-y-4">
              {filteredNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className={`p-5 rounded-xl border transition-colors ${
                    notification.read 
                      ? 'bg-card border-border' 
                      : 'bg-muted/50 border-primary/20 shadow-sm'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5">
                      {getIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className={`font-semibold ${
                          notification.read 
                            ? 'text-foreground' 
                            : 'text-foreground'
                        }`}>
                          {notification.title}
                        </h3>
                        {getBadge(notification.type)}
                      </div>
                      <p className={`mt-2 ${
                        notification.read 
                          ? 'text-muted-foreground' 
                          : 'text-foreground'
                      }`}>
                        {notification.description}
                      </p>
                      <p className="text-sm text-muted-foreground mt-3">
                        {notification.timestamp}
                      </p>
                    </div>
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => markAsRead(notification.id)}
                        className="h-8 w-8 flex-shrink-0"
                      >
                        <Check className="w-4 h-4" />
                        <span className="sr-only">Mark as read</span>
                      </Button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <Bell className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No notifications</h3>
                <p className="text-muted-foreground">You have no notifications matching your filters</p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </Layout>
  );
};

export default PatientNotifications;