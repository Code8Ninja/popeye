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
  /** How to install it. */
  install?: string;
  /** A real, runnable example. */
  usage?: string;
  /** The traps that catch people out. */
  pitfalls?: string[];
}

export interface Tip {
  id: string;
  title: string;
  category: string;
  body: string;
  code: string;
  /** In-house explanation of anything in the snippet that points outside the page. */
  notes?: string[];
}

export interface AwesomeList {
  name: string;
  url: string;
  description: string;
  group: string;
  /** What is actually inside the collection. */
  contents?: string;
  /** How to get the most out of it. */
  howto?: string;
}

export interface LearnResource {
  name: string;
  url: string;
  description: string;
  type: "Practice" | "Course" | "Book" | "Reference" | "Community" | "Cheat sheet";
  level: Difficulty;
  free: boolean;
  /** What you will actually be able to do afterwards. */
  outcome?: string;
  /** A hands-on task to try it. */
  exercise?: string;
  /** What to do when you get stuck. */
  stuck?: string;
  /** Extra in-house background so the page stands alone. */
  notes?: string[];
}
