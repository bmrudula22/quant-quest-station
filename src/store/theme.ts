import { create } from "zustand";

type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
}

const apply = (t: Theme) => {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", t === "dark");
};

const initial = (): Theme => {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem("dapcs:theme") as Theme | null;
  if (stored) return stored;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export const useTheme = create<ThemeState>((set, get) => ({
  theme: "light",
  setTheme: (t) => {
    apply(t);
    if (typeof window !== "undefined") localStorage.setItem("dapcs:theme", t);
    set({ theme: t });
  },
  toggle: () => get().setTheme(get().theme === "dark" ? "light" : "dark"),
}));

// Initialize on client
if (typeof window !== "undefined") {
  const t = initial();
  apply(t);
  useTheme.setState({ theme: t });
}
