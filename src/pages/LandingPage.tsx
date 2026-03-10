import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Target, Briefcase, MessageCircle, Flame, Trophy } from "lucide-react";

export default function LandingPage() {
  const { login, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");

  if (isLoggedIn) {
    navigate("/dashboard");
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }
    const success = login(email, password);
    if (success) navigate("/dashboard");
    else setError("Invalid credentials");
  };

  const features = [
    { icon: BookOpen, title: "12-Month Roadmap", desc: "Structured career preparation plan" },
    { icon: Target, title: "Daily Study Plan", desc: "DSA, LeetCode, and concept learning" },
    { icon: Flame, title: "Streak System", desc: "Stay motivated with daily streaks" },
    { icon: Trophy, title: "Gamification", desc: "Earn badges and climb leaderboards" },
    { icon: MessageCircle, title: "AI Doubt Solver", desc: "Get instant help with coding doubts" },
    { icon: Briefcase, title: "Internship Matching", desc: "Find roles that match your skills" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-gradient-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <nav className="flex items-center justify-between mb-12 md:mb-20">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground font-display font-bold text-sm">SB</div>
              <span className="font-display font-bold text-lg">SkillBridge AI</span>
            </div>
          </nav>

          <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center pb-12 md:pb-24">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-3">From Classroom to Career</p>
              <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                Become Internship Ready in <span className="text-accent">12 Months</span>
              </h1>
              <p className="text-primary-foreground/80 text-base md:text-lg mb-8 max-w-lg">
                A structured, gamified platform that guides college students step-by-step from fundamentals to landing their dream internship.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Software Dev", "Data Science", "AI/ML", "Cybersecurity", "UI/UX"].map((tag) => (
                  <span key={tag} className="text-xs bg-sidebar-accent/50 px-3 py-1.5 rounded-full font-medium">{tag}</span>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <div className="bg-card text-card-foreground rounded-2xl p-6 md:p-8 shadow-elevated">
                <h2 className="font-display font-bold text-xl mb-1">{isLogin ? "Welcome Back" : "Get Started"}</h2>
                <p className="text-muted-foreground text-sm mb-6">{isLogin ? "Sign in to continue your journey" : "Create your account to start learning"}</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="you@university.edu"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                      placeholder="••••••••"
                    />
                  </div>
                  {error && <p className="text-destructive text-sm">{error}</p>}
                  <button
                    type="submit"
                    className="w-full bg-gradient-primary text-primary-foreground py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    {isLogin ? "Sign In" : "Create Account"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                <p className="text-center text-sm text-muted-foreground mt-4">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                  <button onClick={() => setIsLogin(!isLogin)} className="text-accent font-semibold hover:underline">
                    {isLogin ? "Sign Up" : "Sign In"}
                  </button>
                </p>
                <p className="text-center text-xs text-muted-foreground mt-2">
                  Use <span className="font-mono text-accent">admin@skillbridge.ai</span> for admin access
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-3">Everything You Need to Succeed</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">One platform to guide your entire internship preparation journey</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 mb-4">
                <f.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-display font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
