/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/rules-of-hooks */
'use client';
import { ComponentConfig } from '@wecre8websites/strapi-page-builder-react';
import Carousel, { CarouselProps } from './component.client';

// fallback default — empty string ok (editor will allow picking media)
const DEFAULT_AVATAR = '';

export const CarouselConfig: Omit<ComponentConfig<CarouselProps, CarouselProps>, 'type'> = {
  label: 'Carousel',

  fields: {
    items: {
      type: 'array',
      label: 'Carousel Items',
      arrayFields: {
          image: { type: 'media', mediaType: 'image', label: 'Icon/Image' },
        imageAlt: { type: 'text', label: 'Alt Text' },
        text: { type: 'textarea', label: 'Text' },
        name: { type: 'text', label: 'Name' },
        role: { type: 'text', label: 'Role' },
      
      },
      getItemSummary: (it: any) => it?.name || (it?.text?.slice?.(0, 30)) || 'Slide',
      min: 0,
      max: 50,
      defaultItemProps: {
        text: 'New testimonial',
        name: 'Name',
        role: 'Role',
        avatar: { src: DEFAULT_AVATAR, alt: 'avatar' },
      },
    },
     isGlobal: {
      type: "text",
      label: "Set as Global",
    },

    globalKey: {
      type: "text",
      label: "Global Component Key",
    },
 },

  defaultProps: {
    items: [
      {
        id: 'default-1',
        text: 'Sample testimonial',
        name: 'John Doe',
        role: 'Customer',
        image: { src: DEFAULT_AVATAR, alt: 'avatar' },
      },
    ],
  },

  render: (data) => {
    const normalized: any = { ...data };

    if (!Array.isArray(normalized.items)) {
      normalized.items = [];
    } else {
      normalized.items = normalized.items.map((it: any, idx: number) => {
        const item: any = { ...it };

        // normalize avatar shapes from editor -> { src: string, alt: string }
        let avatar = item.avatar ?? {};

        // handle nested avatar.avatar (editor sometimes nests)
        if (avatar && typeof avatar === 'object' && avatar.avatar) avatar = avatar.avatar;

        // if avatar saved as array, take first
        if (Array.isArray(avatar) && avatar.length) avatar = avatar[0];

        // if avatar is primitive string, treat as src
        if (typeof avatar === 'string') avatar = { src: avatar, alt: '' };

        // If avatar.src is a media object, extract url
        if (avatar && typeof avatar.src === 'object') {
          avatar.src =
            avatar.src.url ||
            avatar.src.src ||
            avatar.src.data?.attributes?.url ||
            avatar.src.attributes?.url ||
            '';
        }

        item.id = item.id ?? `carousel-${idx}`;
        item.avatar = {
          src: avatar?.src ?? '',
          alt: avatar?.alt ?? '',
        };

        // debug in admin console (helps while editing)
        console.log('[CarouselConfig] normalized item', item);

        return item;
      });
    }

    return <Carousel {...(normalized as CarouselProps)} />;
  },
};

export default CarouselConfig;


