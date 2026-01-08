'use client';

import { Editor } from "@wecre8websites/strapi-page-builder-react";
import config from "../../blocks/PageBuilderConfig";

const apiUrlForImages =
  process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES ||
  "http://localhost:1337";

const authToken = process.env.NEXT_PUBLIC_LOCAL_AUTH_TOKEN;

const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_ORIGIN ??
  `http://localhost:${process.env.PORT ?? "3000"}`;

const proxyBase = `${siteOrigin}/api/strapi-proxy`;

const strapiConfig = {
  url: proxyBase,
  authToken: authToken as string,
  imageUrl: apiUrlForImages as string,
};
console.log("[EditorClient] using config", config);

export default function EditorClient() {
  return (
    <Editor
      config={config}
      apiKey={"e6ec22ff8a5a82beb32ad6cc1ad6eec5"}
      strapi={strapiConfig}
    />
  );
}
