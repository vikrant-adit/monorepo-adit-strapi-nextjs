/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React from "react";
import { ComponentConfig } from "@wecre8websites/strapi-page-builder-react";
import Section, { SectionProps } from "./component.client";

type AllowItem = { name: string };

export const SectionConfig: Omit<
  ComponentConfig<SectionProps, SectionProps>,
  "type"
> = {
  label: "Section",
  fields: {
    isGlobal: {
  type: 'text',
  label: 'Set as Global',
},

globalKey: {
  type: 'text',
  label: 'Global Component Key',
},
    id: {
      type: "text",
      label: "Section ID (html id)",
    },
    flexOptionsTitle: {
      type: "text",
      label: "Flex Options Title",
    },
    gridOptionsTitle: {
      type: "text",
      label: "Grid Options Title",
    },

    // core
    layout: {
      type: "select",
      label: "Layout Type",
      options: [
        { label: "Flex", value: "flex" },
        { label: "Grid", value: "grid" },
      ],
    },

    // FLEX options
    flexDirection: {
      type: "select",
      label: "Flex — Direction",
      options: [
        { label: "Column", value: "column" },
        { label: "Row", value: "row" },
      ],
    },
    align: {
      type: "select",
      label: "Flex — Align Items",
      options: [
        { label: "Start", value: "start" },
        { label: "Center", value: "center" },
        { label: "End", value: "end" },
      ],
    },
    justify: {
      type: "select",
      label: "Flex — Justify Content",
      options: [
        { label: "Start", value: "start" },
        { label: "Center", value: "center" },
        { label: "End", value: "end" },
        { label: "Space Between", value: "between" },
        { label: "Space Around", value: "around" },
      ],
    },

    // GRID options (base)
    columns: {
      type: "number",
      label: "Grid — Columns",
    },
    gap: {
      type: "number",
      label: "Grid — Gap (px)",
    },

    // responsive columns (kept simple — only columns are responsive)
    columnsMobile: {
      type: "number",
      label: "Grid — Columns (mobile)",
    },
    columnsTablet: {
      type: "number",
      label: "Grid — Columns (tablet)",
    },
    columnsDesktop: {
      type: "number",
      label: "Grid — Columns (desktop)",
    },

    // appearance
    padding: {
      type: "text",
      label: "Padding (Tailwind classes)",
    },
    backgroundColor: {
      type: "text",
      label: "Background Color (Tailwind or Hex)",
    },
    borderRadius: {
      type: "text",
      label: "Border Radius",
    },
    // background image options
    backgroundImage: {
      type: "media",
      mediaType: "image",
      label: "Background Image",
    },
    backgroundSize: {
      type: "select",
      label: "Background Size",
      options: [
        { label: "Cover", value: "cover" },
        { label: "Contain", value: "contain" },
        { label: "Auto", value: "auto" },
      ],
    },
    backgroundPosition: {
      type: "text",
      label: "Background Position (CSS value, e.g. center, top left, 50% 20%)",
    },
    backgroundOverlay: {
      type: "text",
      label: "Background Overlay (color, e.g. rgba(0,0,0,0.4) or #00000080)",
    },

    // allowed child components
    allow: {
      type: "array",
      label: "Allowed Components",
      arrayFields: {
        name: { type: "text", label: "Component name" },
      },
      defaultItemProps: { name: "" },
      getItemSummary: (item: AllowItem) => item?.name ?? "Unnamed",
      min: 0,
      max: 50,
    },
  },

  defaultProps: {
    flexOptionsTitle: "Flex Layout Options",
    gridOptionsTitle: "Grid Layout Options",
    id: "section",
    layout: "flex",
    flexDirection: "column",
    align: "center",
    justify: "center",
    columns: 3,
    gap: 24,
    // responsive columns defaults (simple)
    columnsMobile: 1,
    columnsTablet: 2,
    columnsDesktop: 3,
    padding: "py-12 px-6",
    backgroundColor: "transparent",
    backgroundImage: "",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundOverlay: "",

    allow: [
      { name: "ParagraphBlock" },
      { name: "Button" },
      { name: "TestimonialItem" },
      { name: "ImageBlock" },
      { name: "HeadingBlock" },
      { name: "RichHtml" },
      { name: "ReviewCard" },
      { name: "ReviewContainer" },
      { name: "Section" },
      { name: "Stats" },
      { name: "Divider" },
      { name: "SelectableCards" },
      { name: "FeatureSplit" },
      { name: "FeatureHero" },
      { name: "FormBlock" },
      { name: "TextAreaBlock" },
      { name: "FormCheckbox" },
      { name: "ImageCarousel" },
      { name: "Carousel" },
      { name: "Support Features Grid" },
      { name: "ReviewsWidget" },
      { name: "AditSlider" },
      { name: "Feature" },
      { name: "Video" },
      {name:'VideoBlock'},
      {name:'FeatureVideo'},
      {name:"Adit Testimonial Slider"},
      {name:"Form"},
      {name:"NewFormBlock"}
    ],
  },

  render: (data) => {
    // If backgroundImage is a media object (or nested), extract url string expected by component.
    const props = { ...data } as any;
    if (props.backgroundImage && typeof props.backgroundImage === "object") {
      props.backgroundImage =
        props.backgroundImage.url ||
        props.backgroundImage.src ||
        props.backgroundImage.data?.attributes?.url ||
        props.backgroundImage;
    }
    return <Section {...(props as SectionProps)} />;
  },
};

export default SectionConfig;

