// import type { Core } from '@strapi/strapi';

const attachUnhandledRejectionHandler = (strapi: any) => {
  // Prevent duplicate listeners during dev reloads
  if ((process as any).__uploadEbussyHandlerAttached) {
    return;
  }

  process.on('unhandledRejection', (reason) => {
    const message =
      reason instanceof Error ? reason.message : typeof reason === 'string' ? reason : `${reason}`;

    // Windows sometimes locks temp files and Strapi fails to unlink them after uploads.
    // That throws an EBUSY rejection which was crashing the dev server.
    if (message.includes('EBUSY') && message.includes('unlink')) {
      strapi.log.warn(
        'Upload temp cleanup failed with EBUSY (resource busy/locked). Skipping cleanup. Full error: %o',
        reason,
      );
      return;
    }

    strapi.log.error('Unhandled promise rejection', reason);
  });

  (process as any).__uploadEbussyHandlerAttached = true;
};

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  bootstrap({ strapi }: { strapi: any }) {
    attachUnhandledRejectionHandler(strapi);
  },
};
