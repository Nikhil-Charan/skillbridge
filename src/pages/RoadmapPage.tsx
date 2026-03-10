import { useAuth } from "@/contexts/AuthContext";
import AppLayout from "@/components/AppLayout";
import { careerPaths } from "@/data/mockData";
import { motion } from "framer-motion";
import { Check, Lock } from "lucide-react";

export default function RoadmapPage() {
  const { user } = useAuth();
  if (!user) return null;

  const career = careerPaths.find((c) => c.career_name === user.selected_career) || careerPaths[0];

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold">{career.icon} {career.career_name} Roadmap</h1>
          <p className="text-muted-foreground text-sm mt-1">Your 12-month structured plan to become internship-ready</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 md:left-6 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-4">
            {career.roadmap.map((month, i) => {
              const isCompleted = month.month < user.current_month;
              const isCurrent = month.month === user.current_month;
              const isLocked = month.month > user.current_month;

              return (
                <motion.div
                  key={month.month}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="relative pl-12 md:pl-14"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-3 md:left-4 top-5 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                    isCompleted ? "bg-success border-success" : isCurrent ? "bg-accent border-accent animate-pulse-glow" : "bg-secondary border-border"
                  }`}>
                    {isCompleted ? <Check className="h-3 w-3 text-success-foreground" /> : isLocked ? <Lock className="h-2.5 w-2.5 text-muted-foreground" /> : null}
                  </div>

                  <div className={`rounded-xl border p-4 md:p-5 ${
                    isCurrent ? "border-accent bg-accent/5 shadow-card" : isCompleted ? "border-success/30 bg-success/5" : "border-border bg-card opacity-60"
                  }`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        isCurrent ? "bg-accent text-accent-foreground" : isCompleted ? "bg-success text-success-foreground" : "bg-secondary text-muted-foreground"
                      }`}>
                        Month {month.month}
                      </span>
                      {isCurrent && <span className="text-xs text-accent font-semibold">← You are here</span>}
                    </div>
                    <h3 className="font-display font-semibold mt-2">{month.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{month.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {month.topics.map((topic) => (
                        <span key={topic} className="text-xs bg-secondary px-2 py-1 rounded-md">{topic}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
