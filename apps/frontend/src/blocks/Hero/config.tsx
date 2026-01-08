'use client';
import React from 'react';
import { ComponentConfig } from '@wecre8websites/strapi-page-builder-react';
import TypedHero, { TypedHeroProps } from './component.client';

export const TypedHeroConfig: Omit<ComponentConfig<TypedHeroProps, TypedHeroProps>, 'type'> = {
  label: 'Hero',
  fields: {
    heading: { type: 'text', label: 'Heading' },
    lines: {
      type: 'array',
      label: 'Typed Lines',
      arrayFields: {
        value: { type: 'text' },
      },
      getItemSummary: (it: any) => (it?.value ?? it ?? 'Line') as string,
      max: 10,
    },
    subtitle: { type: 'text', label: 'Subtitle' },
    videoSrc: { type: 'text', label: 'Video Embed URL' },
    buttonText: { type: 'text', label: 'Button Text' },
    buttonUrl: { type: 'text', label: 'Button URL' },
    typingSpeed: { type: 'number', label: 'Typing Speed (ms per char)' },
    delayAfterTyping: { type: 'number', label: 'Delay after line (ms)' },

    // use radio controls for boolean toggles (builder accepts "radio")
    showStats: {
      type: 'radio',
      label: 'Show Stats',
      options: [
        { label: 'Yes', value: true },
        { label: 'No', value: false },
      ],
    },
    showRatings: {
      type: 'radio',
      label: 'Show Ratings',
      options: [
        { label: 'Yes', value: true },
        { label: 'No', value: false },
      ],
    },
  },

  defaultProps: {
    heading: 'All-in-one patient management software',
    lines: ['seamless workflows', 'faster practice growth', 'better patient care'],
    subtitle:
      'Empowering healthcare practices to streamline operations, enhance access, and focus on patient care.',
    videoSrc:
      'https://player.vimeo.com/video/1067218600?badge=0&autopause=0&player_id=0&app_id=58479',
    buttonText: 'Book a demo',
    buttonUrl: '#',
    typingSpeed: 80,
    delayAfterTyping: 1200,
    showStats: true,
    showRatings: true,
  },

  render: (data) => {
    // normalize builder-returned shapes into the props our component expects
    const normalized: any = { ...data };

    // normalize 'lines' array — builder stores each item as { value: '...' }
    if (Array.isArray(normalized.lines)) {
      normalized.lines = normalized.lines.map((it: any) => (it?.value ?? it));
    }

    // normalize radio/select booleans:
    const coerceBool = (v: any) => {
      if (v === true || v === 'true') return true;
      if (v === false || v === 'false') return false;
      // builder might return { value: true } or { value: 'true' }
      if (v && typeof v === 'object' && ('value' in v)) {
        return v.value === true || v.value === 'true';
      }
      return Boolean(v);
    };

    normalized.showStats = coerceBool(normalized.showStats ?? true);
    normalized.showRatings = coerceBool(normalized.showRatings ?? true);

    return <TypedHero {...normalized} />;
  },
};

export default TypedHeroConfig;
