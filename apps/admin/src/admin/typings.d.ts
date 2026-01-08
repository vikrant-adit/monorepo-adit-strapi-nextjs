// Ambient declarations to satisfy TypeScript in the admin app without installing admin packages server-side.

declare module '@strapi/helper-plugin' {
  export function useNotification(): {
    toggleNotification: (options: any) => void;
  };
  export function fetchClient(
    url: string,
    init?: any
  ): Promise<any> | { ok: boolean };
}

declare module '@strapi/design-system' {
  export const Switch: any;
}

declare module '@strapi/icons' {
  const Icon: any;
  export default Icon;
}


