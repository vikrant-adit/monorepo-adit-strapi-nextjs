// blocks/ReviewContainer/component.tsx
import React from 'react';
import ReviewContainerClient, { ReviewContainerProps } from './component.client';

/**
 * Normalize incoming shape (builder sometimes passes `block` or `props`).
 */
export default function ReviewContainerWrapper(incoming: any) {
  const props: ReviewContainerProps = incoming?.props ?? incoming?.block?.props ?? incoming ?? {};
  // Normalize items array shape (builder stores item fields as objects)
  if (Array.isArray(props.items)) {
    props.items = props.items.map((it: any) => {
      if (!it) return {};
      // builder array item might be { title: { value: '...' } } depending on schema — normalize common shapes
      return {
        id: it?.id ?? it?.value ?? undefined,
        title: it?.title?.value ?? it?.title ?? it?.label ?? '',
        subtitle: it?.subtitle?.value ?? it?.subtitle ?? '',
        rating: (it?.rating?.value ?? it?.rating) ? Number(it.rating?.value ?? it.rating) : undefined,
        maxStars: (it?.maxStars?.value ?? it?.maxStars) ? Number(it.maxStars?.value ?? it.maxStars) : 5,
        starSize: (it?.starSize?.value ?? it?.starSize) ? Number(it.starSize?.value ?? it.starSize) : 18,
        starColor: it?.starColor?.value ?? it?.starColor ?? '#F5A623',
        iconSrc: it?.iconSrc?.value ?? it?.iconSrc ?? '',
        iconAlt: it?.iconAlt?.value ?? it?.iconAlt ?? '',
        href: it?.href?.value ?? it?.href ?? '',
      };
    });
  } else {
    props.items = [];
  }

  return <ReviewContainerClient {...props} />;
}
