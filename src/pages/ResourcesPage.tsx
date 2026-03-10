import AppLayout from "@/components/AppLayout";
import { mockStudyModules } from "@/data/mockData";
import { motion } from "framer-motion";
import { BookOpen, ExternalLink, Play, Code } from "lucide-react";

const difficultyColors: Record<string, string> = {
  Easy: "bg-success/10 text-success",
  Medium: "bg-warning/10 text-warning",
  Hard: "bg-destructive/10 text-destructive",
};

export default function ResourcesPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-accent" /> Resource Library
          </h1>
          <p className="text-muted-foreground text-sm mt-1">Curated learning resources — no searching required</p>
        </div>

        {mockStudyModules.map((mod, i) => (
          <motion.div
            key={mod.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-xl border border-border shadow-card overflow-hidden"
          >
            <div className="p-5 border-b border-border">
              <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-full">Month {mod.month_number}</span>
              <h2 className="font-display font-semibold text-lg mt-2">{mod.topic_name}</h2>
              <p className="text-sm text-muted-foreground">{mod.description}</p>
            </div>

            <div className="p-5 space-y-5">
              {/* YouTube */}
              <div>
                <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
                  <Play className="h-4 w-4 text-destructive" /> Video Tutorials
                </h3>
                <div className="space-y-2">
                  {mod.youtube_links.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors group">
                      <div className="flex h-8 w-8 items-center justify-center rounded bg-destructive/10 shrink-0">
                        <Play className="h-4 w-4 text-destructive" />
                      </div>
                      <span className="text-sm font-medium flex-1">{link.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-accent" />
                    </a>
                  ))}
                </div>
              </div>

              {/* LeetCode */}
              <div>
                <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
                  <Code className="h-4 w-4 text-warning" /> LeetCode Problems
                </h3>
                <div className="space-y-2">
                  {mod.leetcode_links.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors group">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyColors[link.difficulty]}`}>
                        {link.difficulty}
                      </span>
                      <span className="text-sm font-medium flex-1">{link.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-accent" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Practice */}
              <div>
                <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
                  <BookOpen className="h-4 w-4 text-success" /> Practice Resources
                </h3>
                <div className="space-y-2">
                  {mod.practice_resources.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors group">
                      <span className="text-sm font-medium flex-1">{link.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-accent" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </AppLayout>
  );
}
