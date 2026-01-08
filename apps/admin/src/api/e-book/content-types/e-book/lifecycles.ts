// src/api/ebook/content-types/ebook/lifecycles.ts
export default {
  async afterCreate(event) {
    const { result } = event;
    console.log('afterCreate triggered:', result);

    if (result.image && typeof result.image === 'object') {
      const imageUrl = result.image.url;
      await strapi.db.query('api::e-book.e-book').update({
        where: { id: result.id },
        data: { image_url: imageUrl },
      });
    }
  },

  async afterUpdate(event) {
    const { result } = event;
    console.log('afterUpdate triggered:', result);

    if (result.image && typeof result.image === 'object') {
      const imageUrl = result.image.url;
      await strapi.db.query('api::e-book.e-book').update({
        where: { id: result.id },
        data: { image_url: imageUrl },
      });
    }
  },
};
