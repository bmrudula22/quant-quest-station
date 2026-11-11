import bank from "@/data/quizBank.json";

export interface RoadmapQuestion {
  id: number;
  question: string;
  options: Record<string, string>;
  correct_answer: string;
  explanation: string;
}

export interface RoadmapLevel {
  id: string;
  title: string;
  boss?: boolean;
  questions: RoadmapQuestion[];
}

export interface RoadmapWorld {
  id: string;
  name: string;
  topic: string;
  emoji: string;
  levels: RoadmapLevel[];
}

const all = (bank as { questions: (RoadmapQuestion & { topic: string; difficulty: string })[] }).questions;
const order = { Beginner: 0, Intermediate: 1, Advanced: 2 } as Record<string, number>;
const byTopic = (t: string) =>
  all.filter((q) => q.topic === t).sort((a, b) => (order[a.difficulty] ?? 1) - (order[b.difficulty] ?? 1));

function world(id: string, name: string, topic: string, emoji: string, titles: string[]): RoadmapWorld {
  const qs = byTopic(topic);
  return {
    id, name, topic, emoji,
    levels: titles.map((title, i) => ({
      id: `${id}-${i + 1}`,
      title,
      boss: i === titles.length - 1,
      questions: qs.slice(i * 3, i * 3 + 3),
    })),
  };
}

const summitPool = ["SQL", "Python", "Pandas", "Excel", "NumPy", "Data Visualization"].map((t) => byTopic(t).slice(-1)[0]).filter(Boolean);

export const worlds: RoadmapWorld[] = [
  world("excel", "Spreadsheet Sanctuary", "Excel", "📊", ["Tables & References", "SUMIFS & COUNTIFS", "XLOOKUP Magic", "Excel Boss Trial"]),
  world("sql", "Database Dungeon", "SQL", "🗄️", ["SELECT & WHERE", "GROUP BY", "Bridge of JOINs", "Window Functions Boss"]),
  world("python", "Python Prairie", "Python", "🐍", ["Lists & Dicts", "Loops & Logic", "Functions", "Algorithm Boss"]),
  world("pandas", "DataFrame Citadel", "Pandas", "🐼", ["Reading Files", "Cleaning Data", "GroupBy & Reshape", "Pipeline Boss"]),
  world("numpy", "Array Arena", "NumPy", "🔢", ["Arrays", "Broadcasting", "Matrix Boss"]),
  world("viz", "Viz Valley", "Data Visualization", "📈", ["Choosing Charts", "Heatmaps & Seaborn", "Storytelling Boss"]),
  {
    id: "summit", name: "Placement Summit", topic: "Mixed", emoji: "🏆",
    levels: [
      { id: "summit-1", title: "Mixed Warm-up", questions: summitPool.slice(0, 3) },
      { id: "summit-2", title: "Final Boss", boss: true, questions: summitPool.slice(3, 6) },
    ],
  },
];

export const allLevels = worlds.flatMap((w) => w.levels);

export function starsFor(correct: number) {
  return correct >= 3 ? 3 : correct;
}
