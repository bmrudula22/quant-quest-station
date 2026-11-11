import { gitTabs } from "./git-tabs";
import type { Topic } from "@/lib/types";

export const gitTopic: Topic = {
  id: "git",
  title: "Git & GitHub",
  short: "Version control for analysts",
  description: "Save history, branches, pull requests and safe undo — collaborate on analysis like a pro team.",
  icon: "GitBranch",
  difficulty: "beginner",
  estMinutes: 90,
  color: "from-orange-500 to-red-600",
  useCases: [
    "Versioning SQL queries and notebooks instead of v1/v2/final files",
    "Getting your analysis reviewed through a Pull Request",
    "Sharing a portfolio project on GitHub for placements",
  ],
  tabs: gitTabs,
  interview: [
    { id: "g1", question: "What is the difference between Git and GitHub?", answer: "Git is the version-control tool that runs on your computer and records snapshots (commits). GitHub is a cloud hosting service for Git repositories that adds collaboration: pull requests, reviews, issues and automation.", difficulty: "beginner" },
    { id: "g2", question: "Explain the working tree, staging area and repository.", answer: "Working tree = files you edit. Staging area = changes selected with git add for the next commit. Repository = committed snapshots stored in .git. This lets you commit only part of your changes.", difficulty: "beginner" },
    { id: "g3", question: "git fetch vs git pull?", answer: "fetch downloads new commits from the remote without changing your files. pull = fetch + merge (or rebase) into your current branch.", difficulty: "beginner" },
    { id: "g4", question: "Merge vs rebase?", answer: "Merge combines branches and keeps true history with a merge commit. Rebase replays your commits on top of another branch for a linear history but rewrites commits — never rebase shared/public commits.", difficulty: "intermediate" },
    { id: "g5", question: "git reset vs git revert?", answer: "reset moves the branch pointer back (rewriting history) — fine locally. revert creates a new commit that undoes an earlier one — safe for shared branches.", difficulty: "intermediate" },
    { id: "g6", question: "How do you resolve a merge conflict?", answer: "Open the conflicted files, choose the correct content between the <<<<<<< ======= >>>>>>> markers, remove the markers, git add the files and commit (or git merge --abort to cancel).", difficulty: "beginner" },
    { id: "g7", question: "Should datasets be stored in Git?", answer: "Generally no. Git is for code and small configs. Large/raw data goes in cloud storage or a database; GitHub blocks files over 100MB. Use .gitignore, and Git LFS or DVC if versioning data is needed.", difficulty: "intermediate" },
    { id: "g8", question: "You pushed an API key. What do you do?", answer: "Revoke/rotate the key immediately, remove it from the code and move it to an ignored .env file, then scrub history with git filter-repo or BFG if required. Rotation matters most because the key must be treated as leaked.", difficulty: "intermediate" },
  ],
};
