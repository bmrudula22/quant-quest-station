import { useState } from "react";
import { Check, Copy, Play, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { canRun, runPython, runSql } from "@/lib/runners";

export function CodeBlock({ code, language, output }: { code: string; language?: string; output?: string }) {
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [liveOutput, setLiveOutput] = useState<string | null>(null);
  const runtime = canRun(language);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const onRun = async () => {
    if (!runtime || running) return;
    setRunning(true);
    setLiveOutput("Loading runtime…");
    try {
      const out = runtime === "python" ? await runPython(code) : await runSql(code);
      setLiveOutput(out);
    } catch (e: unknown) {
      setLiveOutput(`Error: ${e instanceof Error ? e.message : String(e)}`);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="rounded-xl overflow-hidden border border-border bg-[oklch(0.16_0.02_270)] text-[oklch(0.94_0.01_280)] shadow-card">
      <div className="flex items-center justify-between px-4 py-2 bg-black/30 border-b border-white/10">
        <span className="text-[11px] uppercase tracking-wider text-white/60 font-mono">
          {language ?? "code"}
        </span>
        <div className="flex items-center gap-1">
          {runtime && (
            <button
              onClick={onRun}
              disabled={running}
              className={cn(
                "inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded-md transition-colors",
                "text-emerald-300 hover:text-emerald-200 hover:bg-emerald-400/10 disabled:opacity-60",
              )}
            >
              {running ? <Loader2 className="size-3.5 animate-spin" /> : <Play className="size-3.5" />}
              {running ? "Running" : "Run"}
            </button>
          )}
          <button
            onClick={onCopy}
            className={cn(
              "inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded-md transition-colors",
              "text-white/70 hover:text-white hover:bg-white/10",
            )}
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
      <pre className="px-4 py-4 overflow-x-auto text-sm leading-relaxed font-mono">
        <code>{code}</code>
      </pre>
      {liveOutput !== null ? (
        <div className="px-4 py-3 border-t border-white/10 bg-black/30">
          <div className="text-[10px] uppercase tracking-wider text-emerald-300/80 mb-1 font-mono">
            Live output
          </div>
          <pre className="text-xs text-white/90 font-mono whitespace-pre-wrap">{liveOutput}</pre>
        </div>
      ) : (
        output && (
          <div className="px-4 py-3 border-t border-white/10 bg-black/20">
            <div className="text-[10px] uppercase tracking-wider text-white/50 mb-1 font-mono">Output</div>
            <pre className="text-xs text-white/80 font-mono whitespace-pre-wrap">{output}</pre>
          </div>
        )
      )}
    </div>
  );
}
