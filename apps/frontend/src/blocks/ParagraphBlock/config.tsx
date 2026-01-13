'use client';
import React from 'react';
import { ComponentConfig } from '@wecre8websites/strapi-page-builder-react';
import ParagraphBlock, { ParagraphBlockProps } from './component.client';

export const ParagraphBlockConfig: Omit<
  ComponentConfig<ParagraphBlockProps, ParagraphBlockProps>,
  'type'
> = {
  label: 'Paragraph',
  fields: {
    text: { type: 'textarea', label: 'Text' },
    color: { type: 'text', label: 'Text Color (e.g. text-red-500 or #123456)' },
    align: {
      type: 'select',
      label: 'Alignment',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
    },
    size: {
      type: 'number',
      label: 'Font Size (px)',
    },
        isGlobal: {
  type: 'text',
  label: 'Set as Global',
},

globalKey: {
  type: 'text',
  label: 'Global Component Key',
},
  },
  defaultProps: {
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    align: 'left',
    size: 16,
    color: 'text-gray-700',
  },
  render: (data) => <ParagraphBlock {...data} />,
};

export default ParagraphBlockConfig;

