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
        logout: "./src/logout/index.html",
        register: "./src/register/index.html",
        additem: "./src/add-item/index.html",
        created: "./src/add-item/created/index.html",
        profile: "./src/profile/index.html",
        transaction: "./src/transaction/index.html",
        transaction_thankyou: "./src/transaction/thank-you/index.html",
        auction: "./src/detail/auction/index.html",
        notification: "./src/notification/index.html",
        delete_notification: "./src/notification/delete/index.html",
        search: "./src/search/index.html",
        admin: "./src/admin/index.html",
        auction: "./src/detail/auction/index.html",
        sales: "./src/detail/sales/index.html",
        rentals: "./src/detail/rentals/index.html",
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
        lintCommand: "stylelint **/*.{css,scss}",
      },
    }),
  ],
  define: {
    "process.env": JSON.stringify(import.meta.env),
  },
})
