module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/zoho/submit',
      handler: 'zoho.submit',
      config: {
        auth: false, // or true depending on your needs
      },
    },
  ],
};
