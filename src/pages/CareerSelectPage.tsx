import { useAuth } from "@/contexts/AuthContext";
import AppLayout from "@/components/AppLayout";
import { careerPaths } from "@/data/mockData";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function CareerSelectPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="font-display text-2xl md:text-3xl font-bold">Choose Your Career Path</h1>
          <p className="text-muted-foreground mt-1">Select the path that aligns with your goals</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {careerPaths.map((career, i) => (
            <motion.button
              key={career.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => navigate("/roadmap")}
              className={`text-left p-5 rounded-xl border transition-all ${
                user.selected_career === career.career_name
                  ? "border-accent bg-accent/5 shadow-card-hover"
                  : "border-border bg-card shadow-card hover:shadow-card-hover"
              }`}
            >
              <span className="text-3xl">{career.icon}</span>
              <h3 className="font-display font-semibold mt-3">{career.career_name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{career.description}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {career.required_skills.slice(0, 3).map((s) => (
                  <span key={s} className="text-xs bg-secondary px-2 py-0.5 rounded-md">{s}</span>
                ))}
                {career.required_skills.length > 3 && (
                  <span className="text-xs text-muted-foreground">+{career.required_skills.length - 3}</span>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
