import type { Topic, TopicId } from "@/lib/types";
import { sqlTopic } from "./topics/sql";
import { pythonTopic } from "./topics/python";
import { pandasTopic } from "./topics/pandas";
import { excelTopic } from "./topics/excel";

const stub = (
  id: TopicId,
  title: string,
  short: string,
  description: string,
  icon: string,
  difficulty: Topic["difficulty"],
  color: string,
  estMinutes: number,
): Topic => ({
  id,
  title,
  short,
  description,
  icon,
  difficulty,
  estMinutes,
  color,
  comingSoon: true,
  tabs: [
    {
      id: "basics",
      label: "Coming soon",
      sections: [
        {
          id: "soon",
          title: "We're cooking up this module",
          type: "callout",
          variant: "info",
          body: `In-depth ${title} content is on the roadmap. In the meantime, head to SQL, Python, Pandas or Excel for full cheat sheets.`,
        },
      ],
    },
  ],
  interview: [],
  useCases: [],
});

export const topics: Topic[] = [
  sqlTopic,
  pythonTopic,
  pandasTopic,
  excelTopic,
  stub("numpy", "NumPy", "Numerical Python", "Arrays, broadcasting and vectorized math.", "Sigma", "intermediate", "from-sky-500 to-blue-600", 45),
  stub("statistics", "Statistics", "The math of analysis", "Descriptive stats, distributions, hypothesis testing.", "BarChart3", "intermediate", "from-violet-500 to-purple-600", 80),
  stub("viz", "Data Visualization", "Charts that tell stories", "Matplotlib, Seaborn, Plotly chart types.", "LineChart", "beginner", "from-pink-500 to-rose-500", 60),
  stub("powerbi", "Power BI", "BI dashboards", "Modeling, DAX, visuals and publishing.", "PieChart", "intermediate", "from-yellow-500 to-amber-600", 75),
  stub("cleaning", "Data Cleaning", "Tame messy data", "Nulls, duplicates, types, outliers, regex.", "Brush", "beginner", "from-cyan-500 to-teal-500", 50),
  stub("eda", "EDA", "Exploratory Data Analysis", "Shape, distribution, correlations, business insight.", "Search", "intermediate", "from-indigo-500 to-blue-600", 60),
  stub("ml", "ML Basics", "Machine learning intro", "Regression, classification, clustering, train/test split.", "Brain", "advanced", "from-fuchsia-500 to-pink-600", 90),
  stub("git", "Git & GitHub", "Version control", "Branches, commits, pull requests, collaboration.", "GitBranch", "beginner", "from-orange-500 to-red-500", 40),
  stub("warehouse", "Data Warehousing", "ETL & modeling", "Star/Snowflake schemas, fact & dimension tables.", "Boxes", "advanced", "from-stone-500 to-zinc-700", 60),
];

export const topicMap: Record<string, Topic> = Object.fromEntries(topics.map((t) => [t.id, t]));

export const getTopic = (id: string): Topic | undefined => topicMap[id];
