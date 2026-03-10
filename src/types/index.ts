export interface CareerPath {
  id: string;
  career_name: string;
  icon: string;
  description: string;
  required_skills: string[];
  roadmap: RoadmapMonth[];
}

export interface RoadmapMonth {
  month: number;
  title: string;
  topics: string[];
  description: string;
}

export interface StudyModule {
  id: string;
  career_name: string;
  month_number: number;
  topic_name: string;
  description: string;
  youtube_links: { title: string; url: string }[];
  leetcode_links: { title: string; url: string; difficulty: string }[];
  practice_resources: { title: string; url: string }[];
}

export interface DailyTask {
  id: string;
  topic: string;
  type: "dsa" | "leetcode" | "concept" | "practice";
  time_limit_minutes: number;
  completed: boolean;
  description: string;
}

export interface Internship {
  id: string;
  company_name: string;
  role: string;
  required_skills: string[];
  verified: boolean;
  application_link: string;
  match_percent?: number;
  logo?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  content: string;
  timestamp: Date;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
  selected_career: string;
  year_plan_progress: number;
  daily_streak: number;
  total_points: number;
  current_month: number;
  badges: string[];
}
