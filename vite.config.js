import checker from "vite-plugin-checker"
import { defineConfig } from "vite"

export default defineConfig({
  // 2024 issue: Deprecation Warning: The legacy JS API is deprecated and will be removed in Dart Sass 2.0.0.
  root: "./src",
  envDir: "../",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: "./src/index.html",
        login: "./src/login/index.html",
        register: "./src/register/index.html",
        additem: "./src/add-item/index.html",
        profile: "./src/profile/profile.html",
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern-compiler",
      },
    },
  },
  plugins: [
    checker({
      typescript: true,
      eslint: {
        // this is the same linting command as you use in package.json
        // without --fix of course!
        lintCommand: "eslint .",
        useFlatConfig: true,
      },
      stylelint: {
        // this is the same linting command as you use in package.json
        // without --fix of course!
        lintCommand: "stylelint src/**/*.{css,scss}",
      },
    }),
  ],
  define: {
    "process.env": JSON.stringify(import.meta.env),
  },
})
