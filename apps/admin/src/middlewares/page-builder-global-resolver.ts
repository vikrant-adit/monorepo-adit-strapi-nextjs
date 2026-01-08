// src/middlewares/page-builder-global-resolver.ts
import { normalizeGlobalComponents } from '../utils/globalComponentNormalizer';

export default () => {
  return async (ctx, next) => {
    await next();

    const { method, url } = ctx.request;

    // Only Page Builder editor POST responses
    if (
      method === 'POST' &&
      url.startsWith('/page-builder/editor') &&
      ctx.body
    ) {
      const body = ctx.body;

      const templateJson =
        body?.templateJson ||
        body?.json ||
        body?.data?.template?.json ||
        body?.data?.json;

      if (templateJson?.content) {
        console.log('🔥 Resolving GLOBAL components for Page Builder editor');

        try {
          const resolved = await normalizeGlobalComponents(
            templateJson,
            { strapi }
          );

          // Write back to SAME shape
          if (body.templateJson) body.templateJson = resolved;
          if (body.json) body.json = resolved;
          if (body.data?.template?.json)
            body.data.template.json = resolved;
          if (body.data?.json)
            body.data.json = resolved;
        } catch (err) {
          console.error('❌ Global resolver failed', err);
        }
      }
    }
  };
};
