import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { mockDailyTasks } from "@/data/mockData";
import { DailyTask } from "@/types";
import { motion } from "framer-motion";
import { Check, Clock, Flame, Target } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const typeColors: Record<string, string> = {
  dsa: "bg-accent/10 text-accent",
  leetcode: "bg-warning/10 text-warning",
  concept: "bg-success/10 text-success",
  practice: "bg-primary/10 text-primary",
};

const typeLabels: Record<string, string> = {
  dsa: "DSA",
  leetcode: "LeetCode",
  concept: "Concept",
  practice: "Practice",
};

export default function DailyTasksPage() {
  const [tasks, setTasks] = useState<DailyTask[]>(mockDailyTasks);

  const completed = tasks.filter((t) => t.completed).length;
  const progress = Math.round((completed / tasks.length) * 100);

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Target className="h-6 w-6 text-accent" /> Today's Study Plan
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Complete all tasks to maintain your streak</p>
        </div>

        {/* Progress summary */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl border border-border p-5 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-streak" />
              <span className="font-semibold">{completed}/{tasks.length} Completed</span>
            </div>
            <span className="text-sm font-semibold text-accent">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2.5" />
          {progress === 100 && (
            <p className="text-sm text-success font-semibold mt-2">🎉 All tasks completed! Streak +1</p>
          )}
        </motion.div>

        {/* Tasks */}
        <div className="space-y-3">
          {tasks.map((task, i) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => toggleTask(task.id)}
              className={`rounded-xl border p-4 cursor-pointer transition-all ${
                task.completed
                  ? "border-success/30 bg-success/5"
                  : "border-border bg-card shadow-card hover:shadow-card-hover"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 mt-0.5 transition-colors ${
                  task.completed ? "bg-success border-success" : "border-border"
                }`}>
                  {task.completed && <Check className="h-3.5 w-3.5 text-success-foreground" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeColors[task.type]}`}>
                      {typeLabels[task.type]}
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {task.time_limit_minutes}min
                    </span>
                  </div>
                  <p className={`font-medium text-sm ${task.completed ? "line-through text-muted-foreground" : ""}`}>{task.topic}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{task.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
