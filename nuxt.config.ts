import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  future: {
    compatibilityVersion: 5,
  },
  experimental: {
    typedPages: true,
    nitroAutoImports: true,
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: [
        "vue-sonner",
        "zod",
        "vee-validate",
        "class-variance-authority",
        "reka-ui",
        "clsx",
        "tailwind-merge",
        "three",
        "@tresjs/cientos",
        "@tresjs/core",
      ],
    },
    build: {
      sourcemap: false,
    },
  },
  devtools: { enabled: false },
  css: ["~/assets/css/main.css"],
  shadcn: {
    prefix: "",
    componentDir: "app/components/ui",
  },
  colorMode: {
    classSuffix: "",
    preference: "light",
    fallback: "light",
  },
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      // viewport-fit=cover so env(safe-area-inset-*) resolves on notched iOS devices
      viewport: "width=device-width, initial-scale=1, viewport-fit=cover",
      link: [{ rel: "icon", href: "/favicon.ico" }],
      meta: [
        {
          name: "google-site-verification",
          content: "7AlIEVHApOdcvrTQYsuIfcGOyszAV1XQXEoWGaEAJgc",
        },
      ],
    },
  },
  runtimeConfig: {
    brevoKey: "",
    public: {
      umamiWebsiteId: "",
    },
  },
  security: {
    // Use the plugin path since Vite 8 ignores the esbuild logger option.
    removeLoggers:
      process.env.NODE_ENV === "production"
        ? { consoleType: ["log", "warn", "error", "info", "debug"] }
        : false,
    headers: {
      contentSecurityPolicy: {
        "script-src": ["'self'", "'unsafe-inline'", "'wasm-unsafe-eval'", "https:"],
        "img-src": ["'self'", "data:", "https://raw.githubusercontent.com"],
      },
    },
    rateLimiter:
      process.env.NODE_ENV === "development"
        ? false
        : {
            interval: 120000,
            tokensPerInterval: 100,
          },
  },
  seo: { automaticTwitterTags: false },
  ogImage: { enabled: false },
  site: {
    url: "https://jjteoh.com",
    name: "JJ Teoh",
  },
  tres: {
    devtools: false,
  },
  router: {
    options: {
      scrollBehaviorType: "auto",
    },
  },
  modules: [
    "@vueuse/nuxt",
    "@nuxtjs/color-mode",
    "@nuxt/image",
    "@nuxtjs/seo",
    "@tresjs/nuxt",
    "nuxt-security",
    "@vueuse/motion/nuxt",
    "shadcn-nuxt",
    "@nuxt/icon",
    "@nuxt/content",
  ],
});
