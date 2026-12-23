import { mock } from "bun:test";
import { dirname, resolve } from "node:path";

import { transformAsync } from "@babel/core";
import { plugin } from "bun";
import { fakeBrowser } from "wxt/testing/fake-browser";

process.env.MODE ??= "test";

await mock.module("wxt/browser", () => ({
  browser: fakeBrowser,
}));

plugin({
  name: "bingeflow-test-plugin",
  setup(build) {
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
      const result = await transformAsync(source, {
        filename: args.path,
        presets: [
          ["babel-preset-solid", { generate: "dom", hydratable: false }],
          ["@babel/preset-typescript", { onlyRemoveTypeImports: false }],
        ],
        babelrc: false,
        configFile: false,
      });

      return {
        contents: result?.code ?? source,
        loader: "js",
      };
    });
  },
});
