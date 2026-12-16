import { useCallback, useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { ScriptsSection } from "./components/ScriptsSection";
import { ScriptModal } from "./components/ScriptModal";
import { ToolsSection } from "./components/ToolsSection";
import { TipsSection } from "./components/TipsSection";
import { SecurityHub } from "./components/SecurityHub";
import { LearnSection } from "./components/LearnSection";
import { CommandPalette } from "./components/CommandPalette";
import { Footer } from "./components/Footer";
import { scripts } from "./data/scripts";
import { useLocalStorage, useTheme } from "./hooks/useStorage";

export default function App() {
  const { theme, toggle } = useTheme();
  const [favorites, setFavorites] = useLocalStorage<string[]>("pytoolbox:favorites", []);
  const [openId, setOpenId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [tipFocus, setTipFocus] = useState<string | null>(null);

  const toggleFavorite = useCallback(
    (id: string) => setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id])),
    [setFavorites]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.key === "/" && !/input|textarea|select/i.test((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeModal = useCallback(() => setOpenId(null), []);
  const clearTipFocus = useCallback(() => setTipFocus(null), []);
  const current = scripts.find((s) => s.id === openId) ?? null;

  return (
    <div className="min-h-screen bg-bg text-fg">
      <a
        href="#scripts"
        className="sr-only z-50 rounded-lg bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header theme={theme} onToggleTheme={toggle} onOpenSearch={() => setPaletteOpen(true)} />
      <main>
        <Hero />
        <AboutSection />
        <ScriptsSection onOpen={setOpenId} favorites={favorites} onToggleFavorite={toggleFavorite} />
        <ToolsSection />
        <TipsSection focus={tipFocus} onFocusDone={clearTipFocus} />
        <SecurityHub onOpenScript={setOpenId} />
        <LearnSection />
      </main>
      <Footer />

      {current && (
        <ScriptModal
          script={current}
          onClose={closeModal}
          onOpen={setOpenId}
          favorite={favorites.includes(current.id)}
          onToggleFavorite={() => toggleFavorite(current.id)}
        />
      )}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onScript={setOpenId}
        onTip={(id) => {
          document.getElementById("tips")?.scrollIntoView();
          setTipFocus(id);
        }}
      />
    </div>
  );
}
