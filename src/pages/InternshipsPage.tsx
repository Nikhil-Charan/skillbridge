import AppLayout from "@/components/AppLayout";
import { mockInternships } from "@/data/mockData";
import { motion } from "framer-motion";
import { Briefcase, ExternalLink, CheckCircle, TrendingUp } from "lucide-react";
import { useState } from "react";

export default function InternshipsPage() {
  const [showVerifiedOnly, setShowVerifiedOnly] = useState(true);

  const filtered = showVerifiedOnly ? mockInternships.filter((i) => i.verified) : mockInternships;

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold flex items-center gap-2">
              <Briefcase className="h-6 w-6 text-accent" /> Internship Matching
            </h1>
            <p className="text-muted-foreground text-sm mt-1">Opportunities matched to your skills</p>
          </div>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={showVerifiedOnly} onChange={(e) => setShowVerifiedOnly(e.target.checked)} className="rounded" />
            Verified only
          </label>
        </div>

        <div className="space-y-3">
          {filtered.sort((a, b) => (b.match_percent || 0) - (a.match_percent || 0)).map((intern, i) => (
            <motion.div
              key={intern.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card rounded-xl border border-border p-5 shadow-card hover:shadow-card-hover transition-shadow"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display font-semibold">{intern.company_name}</h3>
                    {intern.verified && <CheckCircle className="h-4 w-4 text-success" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{intern.role}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {intern.required_skills.map((skill) => (
                      <span key={skill} className="text-xs bg-secondary px-2 py-1 rounded-md">{skill}</span>
                    ))}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  {intern.match_percent && (
                    <div className="flex items-center gap-1 mb-2">
                      <TrendingUp className={`h-4 w-4 ${intern.match_percent >= 80 ? "text-success" : intern.match_percent >= 60 ? "text-warning" : "text-muted-foreground"}`} />
                      <span className={`font-display font-bold text-lg ${intern.match_percent >= 80 ? "text-success" : intern.match_percent >= 60 ? "text-warning" : "text-muted-foreground"}`}>
                        {intern.match_percent}%
                      </span>
                    </div>
                  )}
                  <a
                    href={intern.application_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold bg-accent text-accent-foreground px-3 py-1.5 rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Apply <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
