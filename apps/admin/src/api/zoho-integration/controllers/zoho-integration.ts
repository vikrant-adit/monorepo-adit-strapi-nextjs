export default {
  async submit(ctx) {
    try {
      const { slug, method = 'POST', fields } = ctx.request.body;

      if (!slug) {
        return ctx.badRequest('Zoho slug is required');
      }

      const queryParams = new URLSearchParams(fields).toString();

      const url = `https://forms.zohopublic.com/${slug}/htmlRecords/submit?${queryParams}`;

      const response = await fetch(url, {
        method,
        redirect: 'follow',
      });

      const data = await response.text();

      ctx.send({
        success: true,
        response: data,
      });

    } catch (error: any) {
      strapi.log.error('Zoho Integration Error:', error);
      ctx.internalServerError('Zoho submission failed');
    }
  },
};
