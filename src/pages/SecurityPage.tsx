import { SecurityHub } from "../components/SecurityHub";
import { usePage } from "../components/SiteLayout";

export function SecurityPage() {
  const { openScript } = usePage();
  return <SecurityHub onOpenScript={openScript} />;
}
