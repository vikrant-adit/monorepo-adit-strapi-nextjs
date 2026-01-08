import type { StrapiApp } from '@strapi/strapi/admin';
import EnabledToggle from './components/EnabledToggle';
import React from 'react';

const bootstrap = (app: StrapiApp) => {
  app.registerHook(
    'Admin/CM/pages/ListView/inject-column-in-table',
    ({ displayedHeaders, layout }) => {
      // Only target your collection type if desired
      // if (layout?.contentType?.uid !== 'api::react-page.react-page') return { displayedHeaders, layout };

      // Map over headers to replace the 'enabled' column with custom cellFormatter
      const headers = displayedHeaders.map((header: any) => {
        if (header?.name !== 'enabled') return header;

        return {
          ...header,

          // cellFormatter: (props:any) => {
          //   console.log("cellFormatter props:", props.id);
          //   // You can return null or a test component for now
          //   return <span>test</span>;
          // },
          cellFormatter: (props:any) => (
            <EnabledToggle
              value={Boolean(props.enabled)}
              documentId={props.documentId}
            />
          ),
        };
      });

      return { displayedHeaders: headers, layout };
    }
  );
};

export default {
  config: { locales: ['en'] },
  bootstrap,
};
