import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Home, Map, BookOpen, Target, MessageCircle, Briefcase, Shield, LogOut, Menu, X, Flame } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: Home },
  { to: "/roadmap", label: "Roadmap", icon: Map },
  { to: "/daily-tasks", label: "Daily Tasks", icon: Target },
  { to: "/resources", label: "Resources", icon: BookOpen },
  { to: "/internships", label: "Internships", icon: Briefcase },
  { to: "/chat", label: "AI Chat", icon: MessageCircle },
];

export default function AppNavbar() {
  const { user, logout, isAdmin } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 flex-col bg-primary text-primary-foreground z-50">
        <div className="p-6">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground font-display font-bold text-sm">SB</div>
            <div>
              <h1 className="font-display font-bold text-lg leading-tight">SkillBridge</h1>
              <p className="text-xs opacity-70">From Classroom to Career</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-sidebar-accent/50"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
          {isAdmin && (
            <Link
              to="/admin"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === "/admin" ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-sidebar-accent/50"
              }`}
            >
              <Shield className="h-4 w-4" />
              Admin Panel
            </Link>
          )}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          {user && (
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-bold">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{user.name}</p>
                <div className="flex items-center gap-1 text-xs opacity-70">
                  <Flame className="h-3 w-3 text-streak" />
                  {user.daily_streak} day streak
                </div>
              </div>
            </div>
          )}
          <button onClick={logout} className="flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors w-full">
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-14 bg-primary text-primary-foreground flex items-center justify-between px-4 z-50">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-accent-foreground font-display font-bold text-xs">SB</div>
          <span className="font-display font-bold">SkillBridge</span>
        </Link>
        <div className="flex items-center gap-3">
          {user && (
            <div className="flex items-center gap-1 text-xs bg-sidebar-accent px-2 py-1 rounded-full">
              <Flame className="h-3 w-3 text-streak" />
              {user.daily_streak}
            </div>
          )}
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="md:hidden fixed inset-0 top-14 bg-primary text-primary-foreground z-40 p-4"
          >
            <nav className="space-y-1">
              {navItems.map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium ${
                      active ? "bg-sidebar-accent" : "opacity-70"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                );
              })}
              {isAdmin && (
                <Link to="/admin" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium opacity-70">
                  <Shield className="h-5 w-5" />
                  Admin Panel
                </Link>
              )}
            </nav>
            <button onClick={() => { logout(); setMobileOpen(false); }} className="flex items-center gap-2 mt-8 px-4 text-primary-foreground/60">
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
