import type { Topic } from "@/lib/types";
import { pythonTabs } from "./python-tabs";

export const pythonTopic: Topic = {
  id: "python",
  title: "Python",
  short: "Programming for analysts",
  description: "Python fundamentals every data analyst needs: data structures, control flow, files and APIs.",
  icon: "Code2",
  difficulty: "beginner",
  estMinutes: 140,
  color: "from-amber-500 to-yellow-500",
  useCases: [
    "Automating weekly Excel report generation",
    "Pulling data from a REST API and saving as CSV",
    "Cleaning messy customer records before loading to a warehouse",
  ],
  tabs: pythonTabs,
  interview: [
    {
      id: "p1",
      question: "What's the difference between a list and a tuple?",
      answer: "Lists are mutable and use []; tuples are immutable and use (). Tuples are slightly faster and hashable, so they can be dict keys.",
      difficulty: "beginner",
    },
    {
      id: "p2",
      question: "How is a dict different from a set?",
      answer: "Both use a hash table; dicts store key-value pairs, sets store unique values only. Both have O(1) average lookup.",
      difficulty: "beginner",
    },
    {
      id: "p3",
      question: "Explain *args and **kwargs.",
      answer: "*args collects positional args into a tuple; **kwargs collects keyword args into a dict. Used to write flexible function signatures and to forward arguments.",
      difficulty: "intermediate",
    },
    {
      id: "p4",
      question: "What is a list comprehension and when would you use one?",
      answer: "A concise expression to build a list from an iterable: [x*x for x in nums if x > 0]. Use it for short transforms; fall back to a loop when logic gets complex.",
      difficulty: "beginner",
    },
    {
      id: "p5",
      question: "What does the with statement do?",
      answer: "It opens a context manager that guarantees cleanup (e.g. closing a file) even when exceptions occur. Equivalent to try/finally.",
      difficulty: "intermediate",
    },
  ],
};
