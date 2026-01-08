export default () => {
    return async (ctx, next) => {
      await next();
  
      // Only apply to the admin panel
      if (ctx.path.startsWith('/admin')) {
        ctx.set('Content-Security-Policy', `
          default-src 'self';
          frame-src 'self' http://localhost:3000;
          script-src 'self' 'unsafe-inline' http://localhost:3000;
          connect-src 'self' http://localhost:3000 ws://localhost:3000;
          img-src 'self' data: blob: http://localhost:3000;
          style-src 'self' 'unsafe-inline' http://localhost:3000;
        `.replace(/\s+/g, ' ').trim());
      }
    };
  };
  