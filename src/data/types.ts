export type ScriptCategory =
  | "files"
  | "automation"
  | "web"
  | "data"
  | "system"
  | "security"
  | "productivity"
  | "media";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface PyScript {
  id: string;
  title: string;
  category: ScriptCategory;
  difficulty: Difficulty;
  description: string;
  tags: string[];
  /** pip packages required (empty = standard library only) */
  deps: string[];
  usage: string;
  code: string;
  /** flagged for authorised / ethical use only */
  ethical?: boolean;
}

export interface Tool {
  name: string;
  url: string;
  description: string;
  category: string;
  tags: string[];
  lang?: string;
  free: boolean;
  featured?: boolean;
}

export interface Tip {
  id: string;
  title: string;
  category: string;
  body: string;
  code: string;
}

export interface AwesomeList {
  name: string;
  url: string;
  description: string;
  group: string;
}

export interface LearnResource {
  name: string;
  url: string;
  description: string;
  type: "Practice" | "Course" | "Book" | "Reference" | "Community" | "Cheat sheet";
  level: Difficulty;
  free: boolean;
}
