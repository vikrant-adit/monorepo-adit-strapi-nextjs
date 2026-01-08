/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/immutability */
// blocks/InsuranceVerification/component.tsx
import InsuranceVerificationClient, { InsuranceProps } from './component.config'

/**
 * Wrapper accepts either `block` (builder) or direct props — normalize and render client.
 * This mirrors your TypedHero wrapper pattern.
 */
export default function InsuranceVerificationWrapper(incoming: any) {
  const props: InsuranceProps = incoming?.props ?? incoming?.block?.props ?? incoming ?? {};

  // Ensure stats shape (builder may supply array of { value } etc.)
  if (props.stats && !Array.isArray(props.stats) && typeof props.stats === 'string') {
    try {
      props.stats = JSON.parse(String(props.stats));
    } catch {
      // if string with newlines, split into simple items
      props.stats = String(props.stats)
        .split('\n')
        .map((line) => {
          const [value, ...rest] = line.split('|').map((s) => s.trim());
          return { value: value ?? '', label: rest.join('|') ?? '' };
        })
        .filter(Boolean);
    }
  }

  // Normalize image / logo if builder provides object shapes (eg. { url } or { data: { attributes: { url } } })
  const normalizeAsset = (asset: any) => {
    if (!asset) return null;
    if (typeof asset === 'string') return { url: asset };
    if (asset?.url) return { url: asset.url, alt: asset.alt ?? undefined };
    // Strapi style: { data: { attributes: { url } } }
    if (asset?.data?.attributes?.url) return { url: asset.data.attributes.url, alt: asset.data.attributes.alternativeText ?? undefined };
    return asset;
  };

  try {
    (props as any).image = normalizeAsset((props as any).image);
    (props as any).logo = normalizeAsset((props as any).logo);
  } catch {
    // swallow normalization errors
  }

  return <InsuranceVerificationClient {...props} />;
}
