import { createServer } from "vite";

const server = await createServer({
  configFile: false,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { tools } = await server.ssrLoadModule("/src/data/tools.ts");
  const { awesomeLists, learnResourcesEnriched } = await server.ssrLoadModule(
    "/src/data/resources.ts"
  );
  const { downloadResources } = await server.ssrLoadModule("/src/data/learnDetail.ts");

  const links = [];
  for (const t of tools) links.push({ kind: "tool", name: t.name, url: t.url });
  for (const l of awesomeLists) links.push({ kind: "list", name: l.name, url: l.url });
  for (const r of learnResourcesEnriched)
    links.push({ kind: "learn", name: r.name, url: r.url, download: downloadResources.has(r.name) });

  const hosts = {};
  for (const l of links) {
    const h = new URL(l.url).host;
    hosts[h] = (hosts[h] ?? 0) + 1;
  }

  console.log("total outbound links:", links.length);
  console.log("hosts:");
  for (const [h, n] of Object.entries(hosts).sort((a, b) => b[1] - a[1]))
    console.log("  ", String(n).padStart(3), h);

  const learnNoLink = learnResourcesEnriched.filter(
    (r) => !downloadResources.has(r.name)
  );
  console.log(
    "\nlearn resources with NO outbound link (content only):",
    learnNoLink.length
  );
  console.log("  ", learnNoLink.map((r) => r.name).join(", "));
} catch (e) {
  console.error("FAIL", e);
  process.exitCode = 1;
} finally {
  await server.close();
}
