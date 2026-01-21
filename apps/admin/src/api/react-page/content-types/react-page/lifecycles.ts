function normalizePath(path: string) {
  if (!path) return "/";
  let p = String(path).trim();
  if (!p.startsWith("/")) p = "/" + p;
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p;
}

export default {
  async beforeUpdate(event: any) {
    const id = event?.params?.where?.id;
    if (!id) return;

    const newRoutePathRaw = event?.params?.data?.routePath;
    if (!newRoutePathRaw) return;

    const entityService = strapi.entityService as any;

    // Get existing page routePath + documentId
    const page = await entityService.findOne("api::react-page.react-page", id, {
      populate: {},
    });

    const currentRoutePath = normalizePath(page?.routePath);
    const newRoutePath = normalizePath(newRoutePathRaw);

    if (!currentRoutePath || currentRoutePath === newRoutePath) return;

    const pageKey = page?.documentId || String(id);

    // Find redirect entry for this pageKey (only one allowed)
    const existingRedirects = await entityService.findMany("api::redirect.redirect", {
      filters: { pageKey },
      limit: 1,
    });

    if (!existingRedirects?.length) {
      // First time: create redirect old=current, new=newRoute
      await entityService.create("api::redirect.redirect", {
        data: {
          pageKey,
          targetPage: id,
          oldSlug: currentRoutePath,
          newSlug: newRoutePath,
          code: 301,
          enabled: true,
          note: `Auto redirect created for pageKey=${pageKey}`,
        },
      });

      console.log("✅ Redirect created:", currentRoutePath, "->", newRoutePath);
      return;
    }

    const redirectEntry = existingRedirects[0];

    // SHIFT LOGIC:
    // oldSlug becomes previous newSlug
    // newSlug becomes latest routePath
    const previousNewSlug = normalizePath(redirectEntry?.newSlug);

    await entityService.update("api::redirect.redirect", redirectEntry.id, {
      data: {
        pageKey,
        targetPage: id,
        oldSlug: previousNewSlug || currentRoutePath,
        newSlug: newRoutePath,
        code: 301,
        enabled: true,
        note: `Auto redirect updated (shifted) for pageKey=${pageKey}`,
      },
    });

    console.log("♻️ Redirect shifted:", previousNewSlug, "->", newRoutePath);
  },
};
