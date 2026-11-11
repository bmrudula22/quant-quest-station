import type { Topic } from "@/lib/types";
import { sqlTopic } from "./topics/sql";
import { pythonTopic } from "./topics/python";
import { pandasTopic } from "./topics/pandas";
import { excelTopic } from "./topics/excel";
import { numpyTopic } from "./topics/numpy";
import { vizTopic } from "./topics/viz";
import { gitTopic } from "./topics/git";

export const topics: Topic[] = [
  sqlTopic,
  pythonTopic,
  pandasTopic,
  excelTopic,
  numpyTopic,
  vizTopic,
  gitTopic,
];

export const topicMap: Record<string, Topic> = Object.fromEntries(topics.map((t) => [t.id, t]));

export const getTopic = (id: string): Topic | undefined => topicMap[id];
