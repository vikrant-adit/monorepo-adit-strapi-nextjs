console.log('🔥 normalizeGlobalComponents CALLED');

type NormalizeOptions = {
  strapi: any;
};

export async function normalizeGlobalComponents(
  content: any,
  { strapi }: NormalizeOptions
) {
  if (!content?.content || !Array.isArray(content.content)) {
    return content;
  }

  const updatedContent = [...content.content];

  for (let i = 0; i < updatedContent.length; i++) {
    const block = updatedContent[i];
    const props = block?.props ?? {};

    const isGlobal =
      props.isGlobal === true ||
      props.isGlobal === 'true' ||
      props.isGlobal === '1';

    const globalKey = props.globalKey;
    if (!isGlobal || !globalKey) continue;

    const componentName = block.type;

    // 🔥 IMPORTANT: preserve block id
    const blockId = props.id;

    // Remove meta-only fields before saving global data
    const {
      isGlobal: _,
      globalKey: __,
      id: ___,
      ...cleanProps
    } = props;

    // 1️⃣ Upsert global component
    const existing = await strapi.db
      .query('api::global-components.global-components')
      .findOne({ where: { key: globalKey } });

    if (existing) {
      await strapi.entityService.update(
        'api::global-components.global-components',
        existing.id,
        {
          data: {
            component: componentName,
            data: cleanProps,
          },
        }
      );
    } else {
      await strapi.entityService.create(
        'api::global-components.global-components',
        {
          data: {
            key: globalKey,
            component: componentName,
            data: cleanProps,
          },
        }
      );
    }

    // 2️⃣ Replace block SAFELY (preserve id!)
    updatedContent[i] = {
      ...block,
      props: {
        id: blockId,          // 🔥 REQUIRED
        globalKey,            // used for resolution
        isGlobal: true,       // marker
      },
    };
  }

  return {
    ...content,
    content: updatedContent,
  };
}
