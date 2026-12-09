import { useState } from "react";
import { Check, Copy } from "lucide-react";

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
              <span key={`${lineIdx}-plain-${lastIndex}`} className="text-neutral-200">
                {line.slice(lastIndex, match.index)}
              </span>
            );
          }
          const token = match[0];
          parts.push(
            <span key={`${lineIdx}-tok-${match.index}`} className={getTokenClass(token)}>
              {token}
            </span>
          );
          lastIndex = match.index + token.length;
        }

        if (lastIndex < line.length) {
          parts.push(
            <span key={`${lineIdx}-tail-${lastIndex}`} className="text-neutral-200">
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
            <span className="whitespace-pre">{parts.length > 0 ? parts : " "}</span>
          </div>
        );
      })}
    </code>
  );
}

const ROUTER_NOTES = [
  {
    id: "browser-router",
    step: "01",
    tag: "Root Wrapper",
    accentBorder: "border-sky-500/30 hover:border-sky-400/50",
    badgeClass: "border-sky-400/30 bg-sky-500/10 text-sky-300",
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
    accentBorder: "border-violet-500/30 hover:border-violet-400/50",
    badgeClass: "border-violet-400/30 bg-violet-500/10 text-violet-300",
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
    accentBorder: "border-emerald-500/30 hover:border-emerald-400/50",
    badgeClass: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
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
    accentBorder: "border-amber-500/30 hover:border-amber-400/50",
    badgeClass: "border-amber-400/30 bg-amber-500/10 text-amber-300",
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
    accentBorder: "border-rose-500/30 hover:border-rose-400/50",
    badgeClass: "border-rose-400/30 bg-rose-500/10 text-rose-300",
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

        <div className="mt-10 grid gap-6">
          {ROUTER_NOTES.map((note) => {
            const isCopied = copiedId === note.id;
            return (
              <article
                key={note.id}
                className={`rounded-2xl border bg-black/80 p-6 backdrop-blur-md transition motion-reduce:transition-none ${note.accentBorder}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-neutral-500">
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
                          <Check className="h-3 w-3 text-emerald-300" aria-hidden="true" />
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
