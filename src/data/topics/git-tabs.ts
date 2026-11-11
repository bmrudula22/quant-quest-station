import type { Section, TabContent } from "@/lib/types";

// Dual-audience cards: plain-English idea + syntax (body) + realistic terminal example (code).
const card = (id: string, title: string, body: string, code: string): Section => ({
  id, title, type: "code", language: "bash", body, code,
});
const ref = (id: string, title: string, headers: string[], rows: string[][]): Section => ({
  id, title, type: "table", headers, rows,
});
const concept = (id: string, title: string, body: string): Section => ({ id, title, type: "concept", body });
const trap = (id: string, title: string, body: string): Section => ({ id, title, type: "callout", variant: "warn", body });
const tip = (id: string, title: string, body: string): Section => ({ id, title, type: "callout", variant: "tip", body });

export const gitTabs: TabContent[] = [
  {
    id: "basics",
    label: "Mental Model & Local Workflow",
    sections: [
      concept("g-why", "Why Git? (plain English)",
        "Without Git you end up with report_v1.xlsx, report_v2_final.xlsx, report_v3_ACTUAL_FINAL.xlsx. Git keeps ONE file and saves a labelled snapshot (a **commit**) every time you say so. You can travel back to any snapshot, see exactly what changed, and who changed it.\n\n**Git** = the save-history tool on your laptop. **GitHub** = the website that stores a copy online so your team can share it (like Google Drive for code)."),
      ref("g-stages", "The 3 stages — drafting desk → packing box → vault",
        ["Stage", "Analogy", "Move files in with"],
        [
          ["Working tree", "Your drafting desk — files you are editing", "(just edit files)"],
          ["Staging area", "The packing box — changes chosen for the next snapshot", "git add"],
          ["Repository", "The sealed vault — permanent saved snapshots", "git commit"],
        ]),
      card("g-setup", "One-time setup: tell Git who you are",
        "Purpose: stamp your name on every snapshot.\nSyntax: git config --global user.name \"Name\"",
        `git config --global user.name "Priya Sharma"
git config --global user.email "priya@example.com"
git config --global init.defaultBranch main
git config --list        # check your settings`),
      card("g-init", "Start tracking a project",
        "Purpose: turn a normal folder into a Git project.\nSyntax: git init",
        `mkdir sales-analysis && cd sales-analysis
git init
# Initialized empty Git repository in .../sales-analysis/.git/`),
      card("g-cycle", "The daily loop: status → add → commit",
        "Purpose: save a snapshot of your work.\nSyntax: git add <file> ; git commit -m \"message\"",
        `git status                       # what changed?
git add clean_sales.py           # put one file in the box
git add .                        # or: put everything in the box
git commit -m "Add monthly revenue cleaning script"
git status                       # nothing to commit, working tree clean`),
      card("g-log", "See the history",
        "Purpose: read the list of snapshots.\nSyntax: git log --oneline",
        `git log --oneline --graph --all
# * a1b2c3d (HEAD -> main) Add monthly revenue cleaning script
# * 9f8e7d6 Initial commit
git show a1b2c3d          # what changed in that snapshot
git diff                  # unsaved changes vs last snapshot
git diff --staged         # what's in the box right now`),
      tip("g-msg", "Interview tip: good commit messages",
        "Use the imperative, describe the WHY: \"Fix duplicate customers in churn query\" — not \"fixed stuff\". Small, focused commits make reviews and rollbacks easy."),
      trap("g-addall", "Trap: git add . grabs everything",
        "It will happily stage a 2GB CSV or your .env with passwords. Set up a .gitignore first (see the Data Analyst Recipes tab) and always run git status before committing."),
    ],
  },
  {
    id: "branching",
    label: "Branching, Merging & Stashing",
    sections: [
      concept("b-what", "What is a branch? (plain English)",
        "Like duplicating a sheet tab to try a risky new formula without touching the live dashboard. A branch is a parallel copy of your project history. If the experiment works you **merge** it back; if not you delete it — main never noticed."),
      card("b-create", "Create and switch branches",
        "Purpose: start a safe experiment.\nSyntax: git switch -c <new-branch>",
        `git branch                         # list branches (* = current)
git switch -c feature/churn-model  # create + move to new branch
git switch main                    # go back to main
git branch -d feature/churn-model  # delete after merging`),
      card("b-merge", "Merge a finished branch",
        "Purpose: bring the experiment's work into main.\nSyntax: git switch main ; git merge <branch>",
        `git switch main
git merge feature/churn-model
# Fast-forward  (or)  Merge made by the 'ort' strategy.`),
      card("b-conflict", "Fixing a merge conflict without panic",
        "A conflict = two branches edited the SAME lines. Git shows both versions; you pick the final one, delete the markers, then add + commit.",
        `<<<<<<< HEAD
threshold = 0.5        # your version on main
=======
threshold = 0.65       # version from the branch
>>>>>>> feature/churn-model

# 1. Edit the file to the correct final line:  threshold = 0.65
# 2. git add model.py
# 3. git commit -m "Resolve threshold conflict"
# Changed your mind?  git merge --abort`),
      card("b-stash", "Stash: park unfinished work",
        "Purpose: the boss needs an urgent fix but your current work is half done. Stash it in a drawer, switch, come back.\nSyntax: git stash ; git stash pop",
        `git stash push -m "half-done chart"
git switch main          # do the urgent fix...
git switch feature/dashboard
git stash list
git stash pop            # your work is back`),
      tip("b-tip", "Interview tip: branching strategy",
        "Feature branches: one branch per task, merged via Pull Request after review. Trunk-based: everyone merges tiny changes to main daily, protected by automated tests. Analytics teams usually use feature branches + PRs."),
    ],
  },
  {
    id: "remote",
    label: "GitHub Remotes & Collaboration",
    sections: [
      concept("r-what", "Local vs remote (plain English)",
        "Your laptop has a full copy of the project. GitHub holds the shared copy, called **origin**. You **push** to upload your snapshots and **pull** to download teammates' snapshots — like syncing a Google Drive folder, but deliberately."),
      card("r-clone", "Download an existing project",
        "Purpose: get a copy of a team repo.\nSyntax: git clone <url>",
        `git clone https://github.com/acme/sales-analytics.git
cd sales-analytics
git remote -v      # origin  https://github.com/acme/sales-analytics.git`),
      card("r-push", "Publish your own project to GitHub",
        "Purpose: connect a local folder to a new empty GitHub repo.\nSyntax: git remote add origin <url> ; git push -u origin main",
        `git remote add origin https://github.com/priya/sales-analysis.git
git push -u origin main          # first push (-u remembers the link)
git push                         # every push after that
git push -u origin feature/churn-model   # publish a branch`),
      card("r-pull", "Get teammates' latest work",
        "Purpose: update your copy.\nSyntax: git pull (= git fetch + git merge)",
        `git fetch origin            # download, but don't change my files
git log main..origin/main   # preview what's new
git pull                    # download AND merge into my branch
git pull --rebase           # same, but keeps a straight-line history`),
      ref("r-fetchpull", "fetch vs pull vs push",
        ["Command", "Direction", "Changes your files?"],
        [
          ["git fetch", "GitHub → laptop", "No — only updates origin/* references"],
          ["git pull", "GitHub → laptop", "Yes — fetch + merge"],
          ["git push", "laptop → GitHub", "No local change; updates GitHub"],
        ]),
      ref("r-auth", "Signing in to GitHub from the terminal",
        ["Method", "How it works", "When"],
        [
          ["Personal Access Token", "A long password generated in GitHub Settings → Developer settings", "HTTPS URLs; quick start"],
          ["SSH key", "ssh-keygen -t ed25519, paste the .pub key into GitHub", "Daily use; no typing passwords"],
          ["GitHub CLI", "gh auth login", "Easiest guided setup"],
        ]),
      trap("r-rejected", "Trap: push rejected (non-fast-forward)",
        "Someone pushed before you. Never reach for --force on a shared branch. Run git pull (resolve any conflicts), then git push."),
    ],
  },
  {
    id: "prs",
    label: "Pull Requests, Reviews & Forking",
    sections: [
      concept("p-what", "What is a Pull Request? (plain English)",
        "A PR is a request: \"please review my branch and merge it into main\". It's like sending your analysis to a senior analyst for sign-off before it reaches the CEO. GitHub shows every changed line, lets reviewers comment, and runs automated checks."),
      card("p-flow", "The full PR workflow",
        "Branch → commit → push → open PR → review → merge → clean up.",
        `git switch -c fix/revenue-double-count
# ...edit query, commit...
git push -u origin fix/revenue-double-count
# On GitHub: "Compare & pull request" → add title, description, reviewers
# or with the CLI:
gh pr create --title "Fix revenue double count" --body "Closes #42"

# After it's merged:
git switch main && git pull
git branch -d fix/revenue-double-count`),
      ref("p-fork", "Fork vs clone",
        ["", "Fork", "Clone"],
        [
          ["What", "Your own copy of someone's repo on GitHub", "A copy of a repo on your laptop"],
          ["Use", "Contribute to projects you can't push to (open source)", "Work on any repo locally"],
          ["Flow", "Fork → clone your fork → PR back to original", "Clone → branch → push → PR"],
        ]),
      ref("p-merge", "Merge button options",
        ["Option", "Result", "Use when"],
        [
          ["Create a merge commit", "Keeps every commit + a merge commit", "You want full history"],
          ["Squash and merge", "All branch commits become one", "Messy WIP commits; clean main"],
          ["Rebase and merge", "Replays commits in a straight line", "Linear history, meaningful commits"],
        ]),
      tip("p-good", "What makes a good PR",
        "Small (under ~400 lines), one purpose, a description of WHAT and WHY, screenshots of charts/outputs, and \"Closes #issue\" to auto-link the ticket. Reply to every review comment."),
    ],
  },
  {
    id: "analyst",
    label: "Data Analyst Recipes",
    sections: [
      tip("a-rule", "The golden rule",
        "Code, SQL queries and small configs belong in Git. Large raw data, generated outputs and secrets (passwords, API keys) do NOT."),
      card("a-ignore", "The essential data .gitignore",
        "Purpose: list files Git should never track. Create a file named .gitignore at the project root.",
        `# data
*.csv
*.parquet
*.xlsx
data/raw/
# secrets
.env
*.pem
credentials.json
# python / notebooks
venv/
.venv/
__pycache__/
.ipynb_checkpoints/
# OS junk
.DS_Store`),
      card("a-untrack", "Already committed a file you meant to ignore?",
        "Adding it to .gitignore is not enough — Git keeps tracking it. Remove it from tracking but keep it on disk.",
        `echo "sales_2025.csv" >> .gitignore
git rm --cached sales_2025.csv
git commit -m "Stop tracking raw sales export"`),
      card("a-nb", "Jupyter notebooks without messy diffs",
        "Notebooks store outputs (charts, tables) as JSON, so a re-run changes thousands of lines. Strip outputs before committing.",
        `pip install nbstripout
nbstripout --install          # auto-strip outputs on every commit
# or manually:
jupyter nbconvert --clear-output --inplace analysis.ipynb`),
      card("a-lfs", "Large files: Git LFS",
        "GitHub blocks files over 100MB (warns at 50MB). For must-version big files use Git LFS; for real datasets prefer cloud storage (S3, GCS, a database).",
        `git lfs install
git lfs track "*.pbix"
git add .gitattributes model.pbix
git commit -m "Track Power BI file with LFS"`),
      ref("a-layout", "A clean analytics repo layout",
        ["Folder / file", "Contains"],
        [
          ["README.md", "What the project does and how to run it"],
          ["data/ (ignored)", "Raw and processed data — not in Git"],
          ["notebooks/", "Exploration notebooks (outputs stripped)"],
          ["sql/", "Saved queries"],
          ["src/", "Reusable Python scripts"],
          ["requirements.txt", "pip freeze > requirements.txt so others can reproduce"],
        ]),
    ],
  },
  {
    id: "undo",
    label: "Undo, Emergencies & Interview Traps",
    sections: [
      ref("u-table", "Which undo do I need?",
        ["Situation", "Command"],
        [
          ["Discard unsaved edits to a file", "git restore file.py"],
          ["Un-stage a file (take it out of the box)", "git restore --staged file.py"],
          ["Fix the last commit message / add a forgotten file", "git commit --amend"],
          ["Undo last commit, keep changes staged", "git reset --soft HEAD~1"],
          ["Undo last commit, throw changes away", "git reset --hard HEAD~1  (destructive!)"],
          ["Undo a commit already pushed to a shared branch", "git revert <hash>"],
          ["Find a 'lost' commit", "git reflog"],
        ]),
      card("u-revert", "Safe team undo: revert",
        "Purpose: cancel a bad pushed commit by adding a NEW opposite commit. History stays intact, so teammates aren't affected.",
        `git log --oneline
# 7c1d2e3 Change KPI formula (wrong!)
git revert 7c1d2e3
git push`),
      card("u-secret", "Emergency: I committed a password / API key",
        "Step 1 is always: rotate (revoke) the key immediately — assume it's leaked once pushed. Then remove it from the code.",
        `# 1. Revoke the key in the provider's dashboard, create a new one
# 2. Remove from code, move to .env (and ignore .env)
git rm --cached .env
echo ".env" >> .gitignore
git commit -m "Remove secrets from repo"
# 3. To scrub it from ALL history: git filter-repo or BFG Repo-Cleaner`),
      card("u-cherry", "Cherry-pick: copy one commit to another branch",
        "Purpose: grab a single fix without merging the whole branch.",
        `git switch main
git cherry-pick a1b2c3d`),
      ref("u-rebase", "Interview: merge vs rebase",
        ["", "Merge", "Rebase"],
        [
          ["History", "Keeps true history + merge commit", "Rewrites into a straight line"],
          ["Safety", "Safe on shared branches", "Never rebase commits others have pulled"],
          ["Use", "Integrating a finished branch", "Tidying your own local branch before a PR"],
        ]),
      trap("u-hard", "Trap: reset --hard and push --force",
        "reset --hard deletes uncommitted work permanently. push --force on a shared branch erases teammates' commits. If you must force, use git push --force-with-lease on your own branch only."),
      tip("u-head", "Interview: what is detached HEAD?",
        "HEAD points to where you are. After git checkout <commit-hash> you're on a snapshot, not a branch — new commits there get lost. Fix: git switch -c new-branch to keep them."),
    ],
  },
];
