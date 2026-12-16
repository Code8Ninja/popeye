import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CommandPalette } from "./CommandPalette";
import { ScriptModal } from "./ScriptModal";
import { scripts } from "../data/scripts";
import { useLocalStorage, useTheme } from "../hooks/useStorage";
import { emitOpenTip, readQueryParam, scriptUrl, tipUrl } from "../utils/nav";
import type { RouteId } from "../routes";

interface PageContextValue {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  openScript: (id: string) => void;
}

const PageContext = createContext<PageContextValue | null>(null);

export function usePage() {
  const ctx = useContext(PageContext);
  if (!ctx) throw new Error("usePage must be used inside <SiteLayout>");
  return ctx;
}

/**
 * Shared chrome for every page: fixed header, page content, footer and the
 * global command palette. Each page renders exactly one section.
 */
export function SiteLayout({
  page,
  children,
}: {
  page: RouteId;
  children: ReactNode;
}) {
  const { theme, toggle } = useTheme();
  const [favorites, setFavorites] = useLocalStorage<string[]>("pytoolbox:favorites", []);
  const [openId, setOpenId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const toggleFavorite = useCallback(
    (id: string) =>
      setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
    [setFavorites]
  );

  /* Deep link: scripts.html?script=<id> opens that script straight away. */
  useEffect(() => {
    const id = readQueryParam("script");
    if (id && scripts.some((s) => s.id === id)) setOpenId(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.key === "/" && !/input|textarea|select/i.test(tag)) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openScript = useCallback(
    (id: string) => {
      /* Already on the scripts page? open in place, otherwise navigate there. */
      if (page === "scripts") setOpenId(id);
      else window.location.href = scriptUrl(id);
    },
    [page]
  );

  const current = scripts.find((s) => s.id === openId) ?? null;

  const ctx = useMemo(
    () => ({ favorites, toggleFavorite, openScript }),
    [favorites, toggleFavorite, openScript]
  );

  return (
    <PageContext.Provider value={ctx}>
      <div className="min-h-screen bg-bg text-fg">
        <a
          href="#main"
          className="sr-only z-50 rounded-lg bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>

        <Header
          page={page}
          theme={theme}
          onToggleTheme={toggle}
          onOpenSearch={() => setPaletteOpen(true)}
        />

        <main id="main" className="pt-16">
          {children}
        </main>

        <Footer page={page} />

        {current && (
          <ScriptModal
            script={current}
            onClose={() => setOpenId(null)}
            onOpen={setOpenId}
            favorite={favorites.includes(current.id)}
            onToggleFavorite={() => toggleFavorite(current.id)}
          />
        )}

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onScript={(id) => {
            setPaletteOpen(false);
            openScript(id);
          }}
          onTip={(id) => {
            setPaletteOpen(false);
            /* Already on the tips page? jump in place, otherwise navigate there. */
            if (page === "tips") emitOpenTip(id);
            else window.location.href = tipUrl(id);
          }}
        />
      </div>
    </PageContext.Provider>
  );
}
