import { Briefcase, Code, GraduationCap, LayoutGrid, Mail, User } from "lucide-react";
import type { SectionId } from "@/content/types";

/** Section order, icons and Settings-style colours, shared by sidebar and tab bar. */
export const SECTIONS: { id: SectionId; icon: typeof User; color: string; tab: boolean }[] = [
  { id: "profile", icon: User, color: "#8E8E93", tab: true },
  { id: "experience", icon: Briefcase, color: "#007AFF", tab: true },
  { id: "projects", icon: LayoutGrid, color: "#FF2D55", tab: true },
  { id: "skills", icon: Code, color: "#AF52DE", tab: true },
  { id: "education", icon: GraduationCap, color: "#34C759", tab: false },
  { id: "contact", icon: Mail, color: "#FF9500", tab: true },
];
