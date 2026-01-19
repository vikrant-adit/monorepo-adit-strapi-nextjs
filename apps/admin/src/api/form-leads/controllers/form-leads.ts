/**
 * form-leads controller
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::form-leads.form-leads",
  ({ strapi }) => ({
    async create(ctx) {
      try {
        const body = ctx.request.body;

        // ✅ support both formats: {data:{...}} and {...}
        const payload = body?.data || body;

        const entry = await strapi.entityService.create(
          "api::form-leads.form-leads",
          {
            data: {
              ...payload, // ✅ saves all matching schema fields
              form_data: payload.form_data ?? payload, // keep form_data always
            },
          }
        );

        ctx.send({
          success: true,
          id: entry.id,
        });
      } catch (error) {
        console.log("❌ create form lead error:", error);
        ctx.throw(400, "Failed to create form lead");
      }
    },
  })
);
