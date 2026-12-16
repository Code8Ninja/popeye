import { ScriptsSection } from "../components/ScriptsSection";
import { usePage } from "../components/SiteLayout";

export function ScriptsPage() {
  const { favorites, toggleFavorite, openScript } = usePage();
  return (
    <ScriptsSection
      onOpen={openScript}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
    />
  );
}
