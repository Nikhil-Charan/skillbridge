import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { careerPaths, mockInternships } from "@/data/mockData";
import { motion } from "framer-motion";
import { Shield, Plus, Users, BookOpen, Briefcase, BarChart3 } from "lucide-react";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<"careers" | "internships" | "analytics">("careers");

  const tabs = [
    { id: "careers" as const, label: "Career Paths", icon: BookOpen },
    { id: "internships" as const, label: "Internships", icon: Briefcase },
    { id: "analytics" as const, label: "Analytics", icon: BarChart3 },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Shield className="h-6 w-6 text-accent" /> Admin Panel
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Manage career paths, resources, and internships</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-secondary rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium flex-1 transition-colors ${
                activeTab === tab.id ? "bg-card shadow-card text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {activeTab === "careers" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold">Career Paths ({careerPaths.length})</h2>
              <button className="flex items-center gap-1 text-sm font-semibold bg-accent text-accent-foreground px-3 py-2 rounded-lg">
                <Plus className="h-4 w-4" /> Add Career
              </button>
            </div>
            {careerPaths.map((career) => (
              <div key={career.id} className="bg-card rounded-xl border border-border p-4 shadow-card">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{career.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-semibold">{career.career_name}</h3>
                    <p className="text-sm text-muted-foreground">{career.roadmap.length} months • {career.required_skills.length} skills</p>
                  </div>
                  <button className="text-xs text-accent font-semibold">Edit</button>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === "internships" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold">Internships ({mockInternships.length})</h2>
              <button className="flex items-center gap-1 text-sm font-semibold bg-accent text-accent-foreground px-3 py-2 rounded-lg">
                <Plus className="h-4 w-4" /> Add Internship
              </button>
            </div>
            {mockInternships.map((intern) => (
              <div key={intern.id} className="bg-card rounded-xl border border-border p-4 shadow-card">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{intern.company_name}</h3>
                    <p className="text-sm text-muted-foreground">{intern.role}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${intern.verified ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>
                      {intern.verified ? "Verified" : "Pending"}
                    </span>
                    <button className="text-xs text-accent font-semibold">Edit</button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === "analytics" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Total Users", value: "1,247", icon: Users },
                { label: "Active Today", value: "342", icon: BarChart3 },
                { label: "Avg. Streak", value: "4.2 days", icon: BookOpen },
                { label: "Applications", value: "89", icon: Briefcase },
              ].map((stat) => (
                <div key={stat.label} className="bg-card rounded-xl border border-border p-4 shadow-card">
                  <stat.icon className="h-5 w-5 text-accent mb-2" />
                  <p className="font-display text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
