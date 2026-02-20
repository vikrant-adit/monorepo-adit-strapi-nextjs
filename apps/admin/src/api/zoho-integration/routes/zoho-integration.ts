export default {
  routes: [
    {
      method: 'POST',
      path: '/zoho/submit',
      handler: 'zoho-integration.submit',
      config: {
        auth: false, // set true if needed
      },
    },
  ],
};
