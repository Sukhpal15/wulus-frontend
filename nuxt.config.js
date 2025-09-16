const configJson = require("./config.json");

let apiBase = !process.env.API_BASE.trim() ? "/" : process.env.API_BASE;
apiBase += configJson.api.url;

export default {
  ssr: process.env.SSR === "true",
  serverMiddleware: [
    { path: "/sitemap.xml", handler: "~/api/sitemap/index.js" },
    { path: "/products-list/sitemap.xml", handler: "~/api/sitemap/products.js" },
    { path: "/products-list/:index/sitemap.xml", handler: "~/api/sitemap/list.js" },
    '~/api/redirects'
  ],
  env: {
    apiBase: process.env.API_BASE,
  },
 
  head: {
    htmlAttrs: {
      lang: 'en'
    },
    link: [
      {  rel: 'icon', type: 'image/png', sizes: '32x32', href: 'https://wulus.com/favicon.png' }
      ],
    meta: [
      { charset: "utf-8" },
      {
        name: "viewport",
        content:
          "width=device-width,initial-scale=1,maximum-scale=1,minimum-scale=1",
      },
      {
        name: "google-site-verification",
        content:
          "6VRmhfKR3D0ZLaVWyIOLfwnURyH6NAYlb2OxEk_H_JQ",
      },
    ],
	script: [
      { 
        async: true, 
        src: "https://www.googletagmanager.com/gtag/js?id=G-DD61M90G59" 
      },
      {
        innerHTML: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-DD61M90G59');
        `,
        type: 'text/javascript',
        charset: 'utf-8'
      }
    ],
    __dangerouslyDisableSanitizers: ['script']
  },
  css: [
    "~/assets/styles/styles.styl",
    "@glidejs/glide/dist/css/glide.core.min.css",
  ],
 
  //Progress bar color
  loading: { color: "#39b982" },

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    { src: "~/plugins/vue-product-zoomer.js", mode: "client", defer: true }, // Load script after the document has been parsed
    { src: "~/plugins/vue-social-sharing.js", mode: "client", sync: true }, // Load script synchronously
    { src: "~/plugins/v-drag.js", mode: "client", defer: true },
    { src: "~/plugins/cryptojs.js", mode: "client", sync: true },
    { src: "~/plugins/nuxt-client-init.js", ssr: false, defer: true },
    { src: "~/plugins/dompurify.js", defer: true },
    { src: "~/plugins/tawkto.js", defer: true },
    { src: "~/plugins/metaTags.js", defer: true },
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: ["@nuxtjs/moment"],
  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    "@nuxtjs/axios",
    "@nuxtjs/auth-next",
    "@nuxtjs/i18n",
  ],
  auth: {
    cookie: {
      prefix: "frontend_",
      options: {
        expires: new Date(new Date().getTime() + 20000000000).getTime(), //thats today + a year
        maxAge: 31622400,
      },
    },
    localStorage: false,
    strategies: {
      local: {
        token: {
          property: "data.token",
          // required: true,
          // type: 'Bearer'
        },
        user: {
          property: "data",
          autoFetch: true,
        },
        endpoints: {
          login: { url: apiBase + configJson.api.login, method: "post" },
          logout: { url: apiBase + configJson.api.logout, method: "get" },
          user: false,
          /*user: {url: apiBase + configJson.api.profile, method: 'get'}*/
        },
      },
    },
  },

  router: {
    middleware: 'redirects'
  },
  axios: {},

  build: {
    transpile: ["defu"],
    css: {
      minify: true
    },
  },

  i18n: {
    locales: [
      {
        code: "en",
        file: "en.json",
      },
      {
        code: "fr",
        file: "fr.json",
      },
      {
        code: "ar",
        file: "ar.json",
      },
      {
        code: "tr",
        file: "tr.json",
      },
      {
        code: "hi",
        file: "hi.json",
      },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
    },
    lazy: false,
    langDir: "lang/",
    defaultLocale: "en",
  },
};
