// src/admin/vite.config.ts
// Extend Strapi's base config to externalize admin-only modules so Vite doesn't try to bundle them.
export default (config: any) => {
  return {
    ...config,
    build: {
      ...(config.build || {}),
      rollupOptions: {
        ...(config.build?.rollupOptions || {}),
        external: [
          ...((config.build?.rollupOptions?.external as any[]) || []),
          '@strapi/helper-plugin',
          '@strapi/design-system',
          '@strapi/icons',
          '@strapi/strapi/admin',
          'react',
          'react-dom',
          'react-router-dom',
        ],
        output: {
          ...(config.build?.rollupOptions?.output || {}),
          globals: {
            ...(config.build?.rollupOptions?.output?.globals || {}),
            '@strapi/helper-plugin': 'StrapiHelperPlugin',
            '@strapi/design-system': 'StrapiDesignSystem',
            '@strapi/icons': 'StrapiIcons',
            '@strapi/strapi/admin': 'StrapiAdmin',
            'react': 'React',
            'react-dom': 'ReactDOM',
            'react-router-dom': 'ReactRouterDOM',
          },
        },
      },
    },
  };
};