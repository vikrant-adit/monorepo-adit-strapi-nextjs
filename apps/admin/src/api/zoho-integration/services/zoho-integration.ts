export default ({ strapi }) => ({
  async submitToZoho(slug: string, fields: any, method = 'POST') {
    const queryParams = new URLSearchParams(fields).toString();

    const url = `https://forms.zohopublic.com/${slug}/htmlRecords/submit?${queryParams}`;

    const response = await fetch(url, {
      method,
      redirect: 'follow',
    });

    return response.text();
  },
});
