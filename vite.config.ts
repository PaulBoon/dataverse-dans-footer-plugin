import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";

export default defineConfig({
  plugins: [react(), cssInjectedByJsPlugin()],
  build: {
    lib: {
      entry: "src/DansFooterPlugin.tsx",   // entry point
      name: "DansFooterPlugin",            // UMD name (optional)
      fileName: "dansfooterplugin",       // output filename
      formats: ["es"],             // we only need ESM
    },
    rollupOptions: {
      // don’t bundle React; the host app provides it
      external: ["react", "react-dom"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
