import { createServer } from "vite";

const server = await createServer({
  configFile: false,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const toolsMod = await server.ssrLoadModule("/src/data/tools.ts");
  const detailMod = await server.ssrLoadModule("/src/data/toolsDetail.ts");
  const resMod = await server.ssrLoadModule("/src/data/resources.ts");
  const learnMod = await server.ssrLoadModule("/src/data/learnDetail.ts");
  const awesomeMod = await server.ssrLoadModule("/src/data/awesomeDetail.ts");

  const tools = toolsMod.tools;
  const details = detailMod.toolDetails;
  const missing = tools.filter((t) => !details[t.name]).map((t) => t.name);
  const orphan = Object.keys(details).filter((n) => !tools.some((t) => t.name === n));
  const noUsage = tools.filter((t) => !t.usage || !t.install).map((t) => t.name);

  console.log("TOOLS:", tools.length, "| details:", Object.keys(details).length);
  console.log("  missing:", missing.length ? missing : "none");
  console.log("  orphan:", orphan.length ? orphan : "none");
  console.log("  no install/usage:", noUsage.length ? noUsage : "none");

  const learns = resMod.learnResourcesEnriched;
  const ldetails = learnMod.learnDetails;
  const lmissing = learns.filter((r) => !ldetails[r.name]).map((r) => r.name);
  const lorphan = Object.keys(ldetails).filter(
    (n) => !learns.some((r) => r.name === n)
  );
  console.log("LEARN:", learns.length, "| details:", Object.keys(ldetails).length);
  console.log("  missing:", lmissing.length ? lmissing : "none");
  console.log("  orphan:", lorphan.length ? lorphan : "none");

  const lists = resMod.awesomeLists;
  const adetails = awesomeMod.awesomeDetails;
  const amissing = lists.filter((l) => !adetails[l.name]).map((l) => l.name);
  const aorphan = Object.keys(adetails).filter((n) => !lists.some((l) => l.name === n));
  console.log("LISTS:", lists.length, "| details:", Object.keys(adetails).length);
  console.log("  missing:", amissing.length ? amissing : "none");
  console.log("  orphan:", aorphan.length ? aorphan : "none");
} catch (e) {
  console.error("FAIL", e);
  process.exitCode = 1;
} finally {
  await server.close();
}
