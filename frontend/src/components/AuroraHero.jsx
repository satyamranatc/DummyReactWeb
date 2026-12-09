import { useState } from "react";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";

const DEFAULT_COMMAND = "npm create vite@latest react-render-app -- --template react";

const RENDER_PHASES = [
  {
    step: "01",
    name: "Trigger",
    detail:
      "An initial mount or a state setter call schedules a new render pass in React's queue.",
  },
  {
    step: "02",
    name: "Render",
    detail:
      "React calls your component functions to compute the next virtual UI tree without touching the DOM yet.",
  },
  {
    step: "03",
    name: "Commit",
    detail:
      "React diffs the previous and next trees, then applies only the minimal changes to the real DOM.",
  },
];

export function AuroraHero({
  title = "React and Render.",
  description = "How React turns components and state updates into DOM commits—from initial mount to every re-render.",
  primaryCtaLabel = "Read Render Lifecycle",
  secondaryCtaLabel = "Explore Examples",
  command = DEFAULT_COMMAND,
  onPrimaryClick,
  onSecondaryClick,
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-labelledby="aurora-hero-heading"
      className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-hidden bg-black px-6 py-20 text-white sm:px-10 lg:px-14"
    >
      {/* Diagonal OLED black-to-white gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(135deg, #000000 0%, #000000 42%, rgba(255, 255, 255, 0.08) 76%, rgba(255, 255, 255, 0.24) 100%)",
        }}
      />

      {/* Background grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.07) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="mx-auto w-full max-w-4xl">
        <div className="mx-auto max-w-2xl text-center">
          <h1
            id="aurora-hero-heading"
            className="text-[42px] font-semibold tracking-[-0.04em] leading-[1.05] text-white sm:text-[64px]"
          >
            {title}
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-neutral-300">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onPrimaryClick}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[14.5px] font-medium text-black transition hover:bg-neutral-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none motion-reduce:active:scale-100"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onSecondaryClick}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-black/60 px-6 text-[14.5px] font-medium text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/10 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none motion-reduce:active:scale-100"
            >
              <span>{secondaryCtaLabel}</span>
            </button>
          </div>

          {/* React project setup command bar */}
          <div className="mt-8 flex justify-center">
            <div className="inline-flex max-w-full items-center gap-3 rounded-full border border-white/15 bg-black/80 py-1.5 pl-4 pr-1.5 backdrop-blur-md">
              <Terminal className="h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
              <code className="truncate font-mono text-[13px] text-neutral-200 sm:text-sm">
                {command}
              </code>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? "Command copied to clipboard" : "Copy setup command"}
                className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 text-xs font-medium text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-neutral-300" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Setup command copied to clipboard." : ""}
              </span>
            </div>
          </div>
        </div>

        {/* React render pipeline summary */}
        <div className="mt-14 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-3">
          {RENDER_PHASES.map((phase) => (
            <div
              key={phase.step}
              className="rounded-xl border border-white/10 bg-black/60 p-5 text-left backdrop-blur-sm"
            >
              <span className="font-mono text-xs text-neutral-400">{phase.step}</span>
              <h2 className="mt-2 text-base font-medium text-white">{phase.name}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                {phase.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AuroraHero;
