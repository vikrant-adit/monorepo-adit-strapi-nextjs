/* eslint-disable @typescript-eslint/no-explicit-any */
// app/[slug]/page.tsx

import type { Metadata } from "next";
import { Render } from "@wecre8websites/strapi-page-builder-react";
import config from "../../blocks/PageBuilderConfig";
import { resolveGlobalRefs } from "@/lib/globalComponentResolver";
import FormRenderer from "@/components/FormRenderer";
import DynamicForm from '@/components/forms/DynamicForm';
import { FormMapProvider } from "@/context/FormMapContext";

/* -------------------------------------------------
 * ENV
 * ------------------------------------------------- */
const STRAPI_BASE = process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL as string;
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_LOCAL_AUTH_TOKEN as string;

type StrapiRaw = any;

/* -------------------------------------------------
 * METADATA
 * ------------------------------------------------- */
export async function generateMetadata(
  { params }: { params: Promise<{ slug?: string }> }
): Promise<Metadata> {
  const { slug } = await params;

  if (!slug) {
    return { title: "Page not found" };
  }

  const { content } = await getCMSContent("en", slug);
  const seo = content?.seo ?? {};

  return {
    title: seo.metaTitle ?? content?.title ?? "Adit",
    description: seo.metaDescription ?? "",
    robots: seo.metaRobots ?? "index,follow",
    alternates: seo.canonicalUrl
      ? { canonical: seo.canonicalUrl }
      : undefined,
    openGraph: {
      title: seo.ogTitle ?? seo.metaTitle,
      description: seo.ogDescription ?? seo.metaDescription,
      images: seo.metaImage?.url
        ? [{ url: seo.metaImage.url }]
        : undefined,
    },
  };
}

/* -------------------------------------------------
 * ENSURE UNIQUE IDS FOR BLOCKS
 * ------------------------------------------------- */
function ensureBlockIds(templateJson: any) {
  if (!templateJson?.content || !Array.isArray(templateJson.content)) {
    return templateJson;
  }

  return {
    ...templateJson,
    content: templateJson.content.map((block: any, index: number) => {
      if (block?.props?.id) return block;

      return {
        ...block,
        props: {
          ...block.props,
          id: `${block.type}-${index}-${Math.random()
            .toString(36)
            .slice(2, 8)}`,
        },
      };
    }),
  };
}

/* -------------------------------------------------
 * FETCH PAGE CONTENT
 * ------------------------------------------------- */
async function getCMSContent(locale: string, slug: string | undefined) {
  if (!slug) {
    throw new Error("Missing slug/content type for CMS fetch");
  }

  const url = new URL(`${STRAPI_BASE}${slug}`);
  url.searchParams.set("populate", "*");

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (STRAPI_TOKEN) {
    headers["Authorization"] = `Bearer ${STRAPI_TOKEN}`;
  }

  const res = await fetch(url.toString(), {
    method: "GET",
    headers,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch content: ${res.status}`);
  }

  const json: StrapiRaw = await res.json();
  const rawEntry = json?.data?.[0] ?? null;

  if (!rawEntry) {
    return { templateJson: null, content: null, raw: json };
  }

  const attributes = rawEntry.attributes ?? rawEntry;

  const template =
    attributes?.template ??
    attributes?.template?.data ??
    attributes?.template?.data?.attributes ??
    null;

  const templateJson =
    template?.json ??
    template?.data?.attributes?.json ??
    template?.attributes?.json ??
    null;

  return { templateJson, content: attributes, raw: json };
}

/* -------------------------------------------------
 * PAGE RENDER
 * ------------------------------------------------- */
export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string; locale?: string }>;
}) {
  const { slug, locale } = await params;

  let data;
  let error: Error | null = null;

  try {
    data = await getCMSContent(locale ?? "en", slug);
  } catch (err: any) {
    error = err;
  }

  if (error) {
    return (
      <div style={{ padding: 20 }}>
        <h1
          className="text-[42px] text-center"
          style={{ color: "#f97316", fontFamily: "system-ui" }}
        >
          Oops! That page can’t be found.
        </h1>
      </div>
    );
  }

  const { templateJson, content, raw } = data ?? {};

  if (!templateJson || !content) {
    return (
      <div style={{ padding: 20, fontFamily: "system-ui" }}>
        <h1>Page data not ready / missing template</h1>
        <pre>{JSON.stringify(raw, null, 2)}</pre>
      </div>
    );
  }

  /* ---------------------------------------------
   * 🔥 Resolve global components
   * --------------------------------------------- */
  const resolvedTemplateJson = await resolveGlobalRefs(templateJson);

  /* ---------------------------------------------
   * 🔑 Ensure stable block IDs
   * --------------------------------------------- */
  const normalizedTemplateJson = ensureBlockIds(resolvedTemplateJson);

  /* ---------------------------------------------
   * 🧩 FORMS FROM PAGE CUSTOM FIELD
   * --------------------------------------------- */
  // const forms =
  //   content?.asd234
  //     ? {
  //         pageForm: {
  //           html: content.asd234, // ✅ HTML editor field
  //           submitConfig: content.submitConfig ?? {
  //             type: "api",
  //             method: "POST",
  //             endpoint: "/api/forms/default",
  //           },
  //         },
  //       }
  //     : {};
  const pageEntry = raw?.data?.[0];
const pageForms = pageEntry?.forms
  ? Array.isArray(pageEntry.forms)
    ? pageEntry.forms
    : [pageEntry.forms]
  : [];
const formMap = Object.fromEntries(
  pageForms
    .filter((f: any) => f?.enabled)
    .map((f: any) => [
      f.slug,
      {
        id: f.slug,
        ...f.schema,
      },
    ])
);
// console.log("Forms extracted from content:", forms);
  /* ---------------------------------------------
   * FINAL RENDER
   * --------------------------------------------- */
  return (
    <section>
      <FormMapProvider value={formMap}>


       <Render
  config={config}
  data={{
    templateJson: normalizedTemplateJson,
    content,
    formMap,
    // forms, // ✅ TS now accepts this
  }}

      strapi={{
        url: STRAPI_BASE,
        authToken: STRAPI_TOKEN,
        imageUrl: `${process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL_FOR_IMAGES}/uploads/`,
        locale,
      }}
    />
</FormMapProvider>
{/* {formMap['test-promo-form'] && (
  <DynamicForm
    schema={{
      ...formMap['test-promo-form'],
      id: 'test-promo-form',
      submit: {
        endpoint: 'form-lead',
        method: 'POST',
      },
    }}
  />
)} */}
</section>
 
    
  );
}
