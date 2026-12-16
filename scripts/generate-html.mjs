import { writeFileSync } from "node:fs";
import { routes } from "../src/routes.ts";

const icon =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%232358e6'/%3E%3Cpath d='M22 20l-10 12 10 12M42 20l10 12-10 12' fill='none' stroke='%23ffd43b' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";

const themeScript = `    <script>
      try {
        var t = localStorage.getItem("pytoolbox:theme");
        if (t === "light") document.documentElement.classList.remove("dark");
      } catch (e) {}
    </script>`;

for (const route of routes) {
  const entry = `src/entries/${route.id}.tsx`;

  const html = `<!doctype html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${route.title}</title>
    <meta name="description" content="${route.description}" />
    <meta name="theme-color" content="#080a0f" />
    <link rel="icon" href="${icon}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
${themeScript}
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/${entry}"></script>
  </body>
</html>
`;

  writeFileSync(route.file, html);
  console.log("wrote", route.file);
}
