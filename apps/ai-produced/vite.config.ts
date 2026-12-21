import { pathSiteConfig } from "@r_masseater/cloudflare-site/path-site-config";
import { fumx } from "@r_masseater/fumx/vite";
import { defineConfig, mergeConfig } from "vite-plus";

import { BASE_PATH, site } from "./src/config/index.ts";
import { messages } from "./src/messages.ts";
import { songJson } from "./src/vite/index.ts";

export default mergeConfig(
  pathSiteConfig({
    basePath: BASE_PATH,
    card: {
      name: site.name,
      description: messages.text("description"),
      face: "sans",
      paper: "#18181b",
      ink: "#fafafa",
      subtle: "#a1a1aa",
      ornament: "bars",
    },
    plugins: [songJson(), fumx()],
  }),
  defineConfig({
    msch: {
      devDependencies: {
        "plover reads the OpenTelemetry packages as optional peers": { use: ["instrumentation"] },
        "plover renders the pages at build time in Miniflare": { dependencies: ["miniflare"] },
      },
      fallow: {
        ignoreExports: [
          { file: "src/song/catalog/*/work.ts", exports: ["work"] },
          { file: "src/song/catalog/*/plugins/*.ts", exports: ["plugin"] },
        ],
      },
    },
    test: { pool: "threads" },
    worker: { format: "es", plugins: () => [songJson(), fumx()] },
  }),
);
