import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Copy,
  GitBranch,
  Globe,
  Layers,
  MousePointerClick,
} from "lucide-react";

const TOKEN_PATTERN =
  /(\/\/.*$|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b(?:import|from|export|default|function|const|let|return|if|else)\b|\b(?:BrowserRouter|Routes|Route|NavLink|Link|App|LandingPage|RouterNotesPage|UserProfile|SaveButton|useParams|useNavigate)\b|<\/?[A-Za-z][A-Za-z0-9]*|\/?>|\{|\}|\(|\))/;

function getTokenClass(token) {
  if (token.startsWith("//")) return "text-neutral-500 italic";
  if (token.startsWith('"') || token.startsWith("'")) return "text-emerald-300";
  if (
    /^(import|from|export|default|function|const|let|return|if|else)$/.test(
      token
    )
  ) {
    return "text-violet-400";
  }
  if (
    /^(BrowserRouter|Routes|Route|NavLink|Link|App|LandingPage|RouterNotesPage|UserProfile|SaveButton)$/.test(
      token
    ) ||
    token.startsWith("<")
  ) {
    return "text-sky-300";
  }
  if (/^(useParams|useNavigate)$/.test(token)) {
    return "text-amber-300";
  }
  if (/^(\/?>|\{|\}|\(|\))$/.test(token)) {
    return "text-neutral-400";
  }
  return "text-neutral-100";
}

function HighlightedCode({ code }) {
  const lines = code.split("\n");

  return (
    <code className="block font-mono text-xs leading-6 sm:text-[13px]">
      {lines.map((line, lineIdx) => {
        const parts = [];
        let lastIndex = 0;
        const regex = new RegExp(TOKEN_PATTERN.source, "gm");
        let match;

        while ((match = regex.exec(line)) !== null) {
          if (match.index > lastIndex) {
            parts.push(
              <span
                key={`${lineIdx}-plain-${lastIndex}`}
                className="text-neutral-200"
              >
                {line.slice(lastIndex, match.index)}
              </span>
            );
          }
          const token = match[0];
          parts.push(
            <span
              key={`${lineIdx}-tok-${match.index}`}
              className={getTokenClass(token)}
            >
              {token}
            </span>
          );
          lastIndex = match.index + token.length;
        }

        if (lastIndex < line.length) {
          parts.push(
            <span
              key={`${lineIdx}-tail-${lastIndex}`}
              className="text-neutral-200"
            >
              {line.slice(lastIndex)}
            </span>
          );
        }

        return (
          <div key={lineIdx} className="flex gap-4">
            <span
              aria-hidden="true"
              className="w-5 shrink-0 select-none text-right text-neutral-600"
            >
              {lineIdx + 1}
            </span>
            <span className="whitespace-pre">
              {parts.length > 0 ? parts : " "}
            </span>
          </div>
        );
      })}
    </code>
  );
}

function RouterFlowDiagram() {
  const stages = [
    {
      title: "1. User Action",
      subtitle: "<Link> or navigate()",
      detail: "Intercepts click without reloading the page",
      icon: MousePointerClick,
      boxClass: "border-emerald-400/40 bg-emerald-500/10",
      iconClass: "text-emerald-300",
      labelClass: "text-emerald-300",
    },
    {
      title: "2. Browser URL",
      subtitle: "History API",
      detail: "Updates address bar to /router-notes",
      icon: Globe,
      boxClass: "border-sky-400/40 bg-sky-500/10",
      iconClass: "text-sky-300",
      labelClass: "text-sky-300",
    },
    {
      title: "3. <BrowserRouter>",
      subtitle: "Router Context",
      detail: "Broadcasts new location to React tree",
      icon: Compass,
      boxClass: "border-violet-400/40 bg-violet-500/10",
      iconClass: "text-violet-300",
      labelClass: "text-violet-300",
    },
    {
      title: "4. <Routes> & <Route>",
      subtitle: "Path Matcher",
      detail: "Finds matching path and swaps component",
      icon: GitBranch,
      boxClass: "border-amber-400/40 bg-amber-500/10",
      iconClass: "text-amber-300",
      labelClass: "text-amber-300",
    },
  ];

  return (
    <div
      role="region"
      aria-label="React Router navigation flow diagram"
      className="rounded-2xl border border-white/15 bg-black/80 p-6 backdrop-blur-md"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <Layers className="h-4 w-4 text-sky-300" aria-hidden="true" />
          <h2 className="text-base font-medium text-white">
            How React Router Moves Between Pages
          </h2>
        </div>
        <span className="font-mono text-xs text-neutral-400">
          Zero full-page reloads
        </span>
      </div>

      {/* Horizontal flow on desktop, vertical on mobile */}
      <div className="mt-6 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center lg:gap-2">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          return (
            <div
              key={stage.title}
              className="flex flex-1 flex-col items-center lg:flex-row"
            >
              <div
                className={`w-full flex-1 rounded-xl border p-4 text-left ${stage.boxClass}`}
              >
                <div className="flex items-center gap-2">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${stage.iconClass}`}
                    aria-hidden="true"
                  />
                  <span className={`text-xs font-semibold ${stage.labelClass}`}>
                    {stage.title}
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-white">
                  {stage.subtitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-300">
                  {stage.detail}
                </p>
              </div>

              {idx < stages.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex shrink-0 items-center justify-center py-1 text-neutral-500 lg:px-1.5 lg:py-0"
                >
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Persistent shell vs swapped page */}
      <div className="mt-6 rounded-xl border border-white/10 bg-neutral-950/90 p-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
          Inside &lt;App /&gt;
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <div className="rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-neutral-200">
            <span className="font-mono text-sky-300">&lt;Navbar /&gt;</span>
            <p className="mt-0.5 text-[11px] text-neutral-400">
              Stays mounted across routes
            </p>
          </div>
          <div className="rounded-lg border border-rose-400/35 bg-rose-500/10 px-3 py-2 text-xs text-neutral-200 sm:col-span-2">
            <span className="font-mono text-rose-300">
              &lt;Routes&gt; → &lt;RouterNotesPage /&gt;
            </span>
            <p className="mt-0.5 text-[11px] text-neutral-300">
              Only this region swaps when the URL changes from{" "}
              <code className="text-white">/</code> to{" "}
              <code className="text-white">/router-notes</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const ROUTER_NOTES = [
  {
    id: "browser-router",
    step: "01",
    tag: "Root Wrapper",
    cardClass:
      "border-sky-500/35 bg-gradient-to-br from-sky-950/35 via-black/85 to-black/90 hover:border-sky-400/60",
    badgeClass: "border-sky-400/35 bg-sky-500/15 text-sky-300",
    stepClass: "text-sky-400",
    title: "BrowserRouter",
    file: "src/main.jsx",
    summary:
      "Wraps your application root and connects React to the browser's HTML5 History API so URLs stay in sync with the UI without full page reloads.",
    code: `import { BrowserRouter } from "react-router-dom";

// Wrap the root app once
<BrowserRouter>
  <App />
</BrowserRouter>`,
  },
  {
    id: "routes-and-route",
    step: "02",
    tag: "Route Matching",
    cardClass:
      "border-violet-500/35 bg-gradient-to-br from-violet-950/35 via-black/85 to-black/90 hover:border-violet-400/60",
    badgeClass: "border-violet-400/35 bg-violet-500/15 text-violet-300",
    stepClass: "text-violet-400",
    title: "Routes & Route",
    file: "src/App.jsx",
    summary:
      "Routes inspects the current URL and renders the first matching Route element. Each Route maps a path string to a React component.",
    code: `import { Routes, Route } from "react-router-dom";

<Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/router-notes" element={<RouterNotesPage />} />
</Routes>`,
  },
  {
    id: "link-and-navlink",
    step: "03",
    tag: "Navigation",
    cardClass:
      "border-emerald-500/35 bg-gradient-to-br from-emerald-950/35 via-black/85 to-black/90 hover:border-emerald-400/60",
    badgeClass: "border-emerald-400/35 bg-emerald-500/15 text-emerald-300",
    stepClass: "text-emerald-400",
    title: "Link & NavLink",
    file: "src/components/Navbar.jsx",
    summary:
      "Replaces standard <a> tags for client-side navigation. NavLink provides an isActive boolean so navigation bars can highlight the current route.",
    code: `import { NavLink } from "react-router-dom";

<NavLink
  to="/router-notes"
  className={({ isActive }) =>
    isActive ? "bg-white text-black" : "text-neutral-300"
  }
>
  Router Basics
</NavLink>`,
  },
  {
    id: "use-params",
    step: "04",
    tag: "Dynamic URL",
    cardClass:
      "border-amber-500/35 bg-gradient-to-br from-amber-950/35 via-black/85 to-black/90 hover:border-amber-400/60",
    badgeClass: "border-amber-400/35 bg-amber-500/15 text-amber-300",
    stepClass: "text-amber-400",
    title: "Dynamic Routes & useParams",
    file: "src/pages/UserProfile.jsx",
    summary:
      "Prefix a path segment with a colon (:) to capture dynamic URL values, then read them inside the component with the useParams hook.",
    code: `// Route: <Route path="/users/:id" element={<UserProfile />} />
import { useParams } from "react-router-dom";

function UserProfile() {
  const { id } = useParams();
  return <p>User ID: {id}</p>;
}`,
  },
  {
    id: "use-navigate",
    step: "05",
    tag: "Imperative",
    cardClass:
      "border-rose-500/35 bg-gradient-to-br from-rose-950/35 via-black/85 to-black/90 hover:border-rose-400/60",
    badgeClass: "border-rose-400/35 bg-rose-500/15 text-rose-300",
    stepClass: "text-rose-400",
    title: "Programmatic Navigation (useNavigate)",
    file: "src/components/SaveButton.jsx",
    summary:
      "Returns a navigate function for redirecting after actions like form submissions, button clicks, or authentication checks.",
    code: `import { useNavigate } from "react-router-dom";

function SaveButton() {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate("/router-notes")}>
      Go to Notes
    </button>
  );
}`,
  },
];

export function RouterNotesPage() {
  const [copiedId, setCopiedId] = useState(null);

  async function handleCopy(id, code) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <section
      aria-labelledby="router-notes-heading"
      className="relative isolate min-h-[calc(100dvh-4rem)] w-full overflow-hidden bg-black px-6 py-16 text-white sm:px-10 lg:px-14"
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

      <div className="mx-auto max-w-4xl">
        <header className="border-b border-white/15 pb-8">
          <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-medium text-sky-300">
            react-router-dom
          </span>
          <h1
            id="router-notes-heading"
            className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"
          >
            React Router DOM Basics
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-300">
            Core concepts, syntax-highlighted patterns, and hooks for client-side
            routing in React applications.
          </p>
        </header>

        {/* Story section */}
        <article
          aria-labelledby="router-story-heading"
          className="mt-10 rounded-2xl border border-indigo-400/30 bg-gradient-to-br from-indigo-950/35 via-black/80 to-black/90 p-6 backdrop-blur-md sm:p-8"
        >
          <div className="flex items-center gap-2.5 text-indigo-300">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-wider">
              The Story
            </span>
          </div>
          <h2
            id="router-story-heading"
            className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl"
          >
            One Building, Many Rooms
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
            <p>
              In a traditional website, clicking a link is like tearing down an
              entire house and rebuilding it at a new address. The browser
              requests a brand-new HTML file, flashes white, and loses any state
              you had in memory.
            </p>
            <p>
              A React single-page app works differently: you only build{" "}
              <span className="font-medium text-white">one building</span>{" "}
              (<code className="font-mono text-sky-300">index.html</code>).{" "}
              <code className="font-mono text-violet-300">react-router-dom</code>{" "}
              acts as the smart receptionist at the front desk. When you click{" "}
              <code className="font-mono text-emerald-300">&lt;NavLink&gt;</code>
              , it updates the address bar quietly and swaps only the room
              inside{" "}
              <code className="font-mono text-amber-300">&lt;Routes&gt;</code>—keeping
              your navbar, state, and instant transitions intact.
            </p>
          </div>
        </article>

        {/* Visual diagram */}
        <div className="mt-8">
          <RouterFlowDiagram />
        </div>

        {/* Colorful concept cards */}
        <div className="mt-10 grid gap-6">
          {ROUTER_NOTES.map((note) => {
            const isCopied = copiedId === note.id;
            return (
              <article
                key={note.id}
                className={`rounded-2xl border p-6 backdrop-blur-md transition motion-reduce:transition-none ${note.cardClass}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className={`font-mono text-xs font-semibold ${note.stepClass}`}>
                      {note.step}
                    </span>
                    <h2 className="text-lg font-medium text-white">
                      {note.title}
                    </h2>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${note.badgeClass}`}
                  >
                    {note.tag}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                  {note.summary}
                </p>

                {/* Formatted code block */}
                <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#070709]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-neutral-400">
                        {note.file}
                      </span>
                      <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                        jsx
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(note.id, note.code)}
                      aria-label={
                        isCopied
                          ? `Copied ${note.title} code`
                          : `Copy ${note.title} code`
                      }
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-neutral-300 transition hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white motion-reduce:transition-none"
                    >
                      {isCopied ? (
                        <>
                          <Check
                            className="h-3 w-3 text-emerald-300"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-4">
                    <HighlightedCode code={note.code} />
                  </pre>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default RouterNotesPage;
