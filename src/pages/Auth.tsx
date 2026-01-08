import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Stethoscope, User, Heart, ArrowRight, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type UserRole = "doctor" | "patient" | null;

const Auth = () => {
  const [role, setRole] = useState<UserRole>(null);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate based on role
    if (role === "doctor") {
      navigate("/doctor");
    } else {
      navigate("/patient");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo and Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart className="w-10 h-10 text-primary-foreground" />
          </motion.div>
          <h1 className="text-3xl font-bold gradient-text">MediConnect</h1>
          <p className="text-muted-foreground mt-2">
            Your health, beautifully connected
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!role ? (
            // Role Selection
            <motion.div
              key="role-select"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <Card variant="glass" className="overflow-hidden">
                <CardContent className="p-8">
                  <h2 className="text-xl font-bold text-center mb-6">
                    How would you like to continue?
                  </h2>

                  <div className="space-y-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setRole("doctor")}
                      className="w-full p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 flex items-center gap-4 group"
                    >
                      <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                        <Stethoscope className="w-7 h-7 text-primary" />
                      </div>
                      <div className="text-left flex-1">
                        <h3 className="font-bold text-foreground">I'm a Doctor</h3>
                        <p className="text-sm text-muted-foreground">
                          Manage patients & prescriptions
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setRole("patient")}
                      className="w-full p-6 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border-2 border-accent/20 hover:border-accent/50 transition-all duration-300 flex items-center gap-4 group"
                    >
                      <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
                        <User className="w-7 h-7 text-accent" />
                      </div>
                      <div className="text-left flex-1">
                        <h3 className="font-bold text-foreground">I'm a Patient</h3>
                        <p className="text-sm text-muted-foreground">
                          Track meds & stay healthy
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            // Login/Signup Form
            <motion.div
              key="auth-form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <Card variant="glass" className="overflow-hidden">
                <CardContent className="p-8">
                  {/* Back button */}
                  <button
                    onClick={() => setRole(null)}
                    className="text-sm text-muted-foreground hover:text-foreground mb-4 flex items-center gap-1"
                  >
                    ← Back to role selection
                  </button>

                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        role === "doctor"
                          ? "bg-primary/20"
                          : "bg-accent/20"
                      }`}
                    >
                      {role === "doctor" ? (
                        <Stethoscope className="w-6 h-6 text-primary" />
                      ) : (
                        <User className="w-6 h-6 text-accent" />
                      )}
                    </div>
                    <div>
                      <h2 className="font-bold text-xl">
                        {isLogin ? "Welcome back" : "Create account"}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {role === "doctor" ? "Doctor Portal" : "Patient Portal"}
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                      >
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={
                            role === "doctor" ? "Dr. John Smith" : "John Smith"
                          }
                          className="mt-1.5"
                        />
                      </motion.div>
                    )}

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5"
                      />
                    </div>

                    <div>
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="mt-1.5"
                      />
                    </div>

                    <Button
                      type="submit"
                      variant={role === "doctor" ? "default" : "hero"}
                      className="w-full"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      {isLogin ? "Sign In" : "Get Started"}
                    </Button>
                  </form>

                  <p className="text-center text-sm text-muted-foreground mt-6">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                    <button
                      type="button"
                      onClick={() => setIsLogin(!isLogin)}
                      className="text-primary font-semibold hover:underline"
                    >
                      {isLogin ? "Sign up" : "Sign in"}
                    </button>
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Auth;
