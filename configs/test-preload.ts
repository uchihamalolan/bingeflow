import { mock } from "bun:test";
import { dirname, resolve } from "node:path";

import { transform } from "@solidjs/compiler";
import { plugin } from "bun";
import { fakeBrowser } from "wxt/testing/fake-browser";

process.env.MODE ??= "test";

await mock.module("wxt/browser", () => ({
  browser: fakeBrowser,
}));

plugin({
  name: "bingeflow-test-plugin",
  setup(build) {
    // These tests run in a DOM even when Bun starts without --conditions=browser.
    build.onResolve({ filter: /^solid-js$|^@solidjs\/web$/ }, ({ path }) => {
      const packageDir = dirname(Bun.resolveSync(`${path}/package.json`, import.meta.dir));
      return {
        path: resolve(packageDir, path === "solid-js" ? "dist/solid.js" : "dist/web.js"),
      };
    });

    build.onResolve({ filter: /^virtual:uno\.css$/ }, () => ({
      path: "virtual:uno.css",
      namespace: "bingeflow-virtual",
    }));

    build.onLoad({ filter: /.*/, namespace: "bingeflow-virtual" }, () => ({
      contents: "",
      loader: "js",
    }));

    build.onResolve({ filter: /\.css\?inline$/ }, (args) => ({
      path: resolve(dirname(args.importer), args.path.replace(/\?inline$/, "")),
      namespace: "bingeflow-css-inline",
    }));

    build.onLoad({ filter: /.*/, namespace: "bingeflow-css-inline" }, async (args) => {
      const css = await Bun.file(args.path).text();
      return {
        contents: `export default ${JSON.stringify(css)};`,
        loader: "js",
      };
    });

    build.onLoad({ filter: /\.(tsx|jsx)$/ }, async (args) => {
      const source = await Bun.file(args.path).text();
      const result = transform(source, {
        filename: args.path,
        generate: "dom",
        hydratable: false,
      });

      return {
        contents: result.code,
        loader: args.path.endsWith(".tsx") ? "ts" : "js",
      };
    });
  },
});
