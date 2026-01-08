export default [
  'strapi::errors',
  'global::global-component',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'default-src': ["'self'"],
          'frame-src': ["'self'", 'http://localhost:3000'],
          'script-src': ["'self'", "'unsafe-inline'", 'http://localhost:3000'],
          // --- BEGIN MODIFIED DIRECTIVE ---
         'connect-src': [
  "'self'",
  'http://localhost:3000',
  'ws://localhost:3000',
  'ws://localhost:5173',          // <-- New: Allows the WebSocket connection
  'https://api.github.com',       // <-- New: Allows Strapi's GitHub check
  // 'https://analytics.strapi.io',  // <-- New: Allows Strapi analytics
],
          // --- END MODIFIED DIRECTIVE ---
         'img-src': [
  "'self'",
  'data:',
  'blob:',
  'http://localhost:3000',
  'https://market-assets.strapi.io',
],
          'media-src': ["'self'", 'data:', 'blob:', 'http://localhost:3000'],
          'style-src': ["'self'", "'unsafe-inline'", 'http://localhost:3000'],
        },
      },
    },
  },
  // 'global::custom-csp', 
  'strapi::cors',
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'global::page-builder-global-resolver',
  'strapi::favicon',
  'strapi::public',
];