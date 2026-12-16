import {
  FolderCog,
  Workflow,
  Globe,
  Database,
  Cpu,
  ShieldCheck,
  Zap,
  Clapperboard,
  type LucideIcon,
} from "lucide-react";
import { coreScripts } from "./scriptsCore";
import { moreScripts } from "./scriptsMore";
import type { PyScript, ScriptCategory } from "./types";

export const scripts: PyScript[] = [...coreScripts, ...moreScripts];

export const categoryMeta: Record<
  ScriptCategory,
  { label: string; icon: LucideIcon; blurb: string; hue: string }
> = {
  files: { label: "Files & Folders", icon: FolderCog, blurb: "Organise, rename, back up and clean.", hue: "#f59e0b" },
  automation: { label: "Automation", icon: Workflow, blurb: "Let Python do the repetitive work.", hue: "#8b5cf6" },
  web: { label: "Web & APIs", icon: Globe, blurb: "Scrape, monitor and call APIs.", hue: "#06b6d4" },
  data: { label: "Data & Text", icon: Database, blurb: "Clean, merge and analyse data.", hue: "#10b981" },
  system: { label: "System", icon: Cpu, blurb: "Monitor and understand your machine.", hue: "#64748b" },
  security: { label: "Security", icon: ShieldCheck, blurb: "Defensive and ethical-testing tools.", hue: "#ef4444" },
  productivity: { label: "Productivity", icon: Zap, blurb: "Small tools for focus and money.", hue: "#eab308" },
  media: { label: "Media & Docs", icon: Clapperboard, blurb: "Images, PDFs, QR and downloads.", hue: "#ec4899" },
};

export const scriptCategories = Object.keys(categoryMeta) as ScriptCategory[];
