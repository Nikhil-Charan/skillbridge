import { useAuth } from "@/contexts/AuthContext";
import AppLayout from "@/components/AppLayout";
import { motion } from "framer-motion";
import { Flame, Trophy, Target, TrendingUp, BookOpen, MessageCircle, Briefcase, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { mockDailyTasks } from "@/data/mockData";
import { Progress } from "@/components/ui/progress";

export default function Dashboard() {
  const { user } = useAuth();
  if (!user) return null;

  const completedToday = mockDailyTasks.filter((t) => t.completed).length;
  const totalToday = mockDailyTasks.length;
  const readinessScore = Math.round(user.year_plan_progress * 0.8 + user.daily_streak * 2);

  const statCards = [
    { label: "Day Streak", value: user.daily_streak, icon: Flame, color: "text-streak" },
    { label: "Total Points", value: user.total_points.toLocaleString(), icon: Trophy, color: "text-accent" },
    { label: "Readiness Score", value: `${Math.min(readinessScore, 100)}%`, icon: TrendingUp, color: "text-success" },
    { label: "Tasks Today", value: `${completedToday}/${totalToday}`, icon: Target, color: "text-warning" },
  ];

  const quickActions = [
    { to: "/roadmap", label: "View Roadmap", icon: BookOpen, desc: "Continue your 12-month plan" },
    { to: "/daily-tasks", label: "Daily Tasks", icon: Target, desc: "Complete today's study plan" },
    { to: "/chat", label: "AI Chat", icon: MessageCircle, desc: "Ask coding doubts" },
    { to: "/internships", label: "Internships", icon: Briefcase, desc: "Find matching opportunities" },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Greeting */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-2xl md:text-3xl font-bold">Welcome back, {user.name.split(" ")[0]}! 👋</h1>
          <p className="text-muted-foreground mt-1">
            You're on track with <span className="text-accent font-semibold">{user.selected_career}</span> • Month {user.current_month} of 12
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {statCards.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-xl border border-border p-4 shadow-card"
            >
              <div className="flex items-center justify-between mb-2">
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </div>
              <p className="font-display text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Year Progress */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-xl border border-border p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold">Year Progress</h2>
            <span className="text-sm font-semibold text-accent">{user.year_plan_progress}%</span>
          </div>
          <Progress value={user.year_plan_progress} className="h-2.5 mb-2" />
          <p className="text-xs text-muted-foreground">Month {user.current_month}/12 • {user.selected_career}</p>
        </motion.div>

        {/* Badges */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="bg-card rounded-xl border border-border p-5 shadow-card">
          <h2 className="font-display font-semibold mb-3">Your Badges</h2>
          <div className="flex flex-wrap gap-2">
            {user.badges.map((badge) => (
              <span key={badge} className="text-sm bg-secondary px-3 py-1.5 rounded-full font-medium">{badge}</span>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickActions.map((a, i) => (
            <motion.div key={a.to} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}>
              <Link
                to={a.to}
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card shadow-card hover:shadow-card-hover transition-shadow group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 shrink-0">
                  <a.icon className="h-5 w-5 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm">{a.label}</p>
                  <p className="text-xs text-muted-foreground">{a.desc}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
