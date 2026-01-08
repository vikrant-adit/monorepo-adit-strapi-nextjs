import { normalizeGlobalComponents } from '../utils/globalComponentNormalizer';

export default (config, { strapi }) => {
  return async (ctx, next) => {
    // Let Strapi parse body first
    await next();

    if (
      ctx.request.method === 'PUT' &&
      ctx.request.url.startsWith('/page-builder/editor/templates/')
    ) {
      const body = ctx.request.body;

      const templateJson =
        body?.templateJson ||   // ✅ THIS WAS THE MISSING PIECE
        body?.json ||
        body?.template?.json ||
        body?.data?.json;

      if (templateJson?.content && Array.isArray(templateJson.content)) {
        console.log('🔥 Normalizing Page Builder template');
        console.log('🔥 normalizeGlobalComponents CALLED');

        const normalized = await normalizeGlobalComponents(
          templateJson,
          { strapi }
        );

        // 🔁 write back to SAME key
        if (body?.templateJson) body.templateJson = normalized;
        if (body?.json) body.json = normalized;
        if (body?.template?.json) body.template.json = normalized;
        if (body?.data?.json) body.data.json = normalized;
      }
    }
  };
};
