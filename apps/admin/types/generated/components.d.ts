import type { Schema, Struct } from "@strapi/strapi";

export interface CommonComponent extends Struct.ComponentSchema {
  collectionName: "components_common_components";
  info: {
    displayName: "component";
  };
  attributes: {};
}

export interface CommonContactCard extends Struct.ComponentSchema {
  collectionName: "components_common_contact_cards";
  info: {
    displayName: "contact_card";
  };
  attributes: {
    ariaLabel: Schema.Attribute.String;
    icon: Schema.Attribute.String;
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface CommonDetailedPage extends Struct.ComponentSchema {
  collectionName: "components_common_detailed_pages";
  info: {
    displayName: "detailedPage";
  };
  attributes: {
    category: Schema.Attribute.String;
    cta2Text: Schema.Attribute.String;
    cta2TextLink: Schema.Attribute.String;
    ctaText: Schema.Attribute.String;
    ctaTextLink: Schema.Attribute.String;
    details: Schema.Attribute.Text;
    hero_image: Schema.Attribute.Media<
      "images" | "files" | "videos" | "audios"
    >;
    slug: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface CommonSocialLink extends Struct.ComponentSchema {
  collectionName: "components_common_social_links";
  info: {
    displayName: "Social Link";
  };
  attributes: {
    icon: Schema.Attribute.String;
    link: Schema.Attribute.String;
    platform: Schema.Attribute.String;
  };
}

export interface FeatureFeature extends Struct.ComponentSchema {
  collectionName: "components_feature_features";
  info: {
    displayName: "Feature";
  };
  attributes: {
    icon: Schema.Attribute.Media<"images" | "files" | "videos" | "audios">;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface FooterColumn extends Struct.ComponentSchema {
  collectionName: "components_footer_columns";
  info: {
    displayName: "column";
  };
  attributes: {
    links: Schema.Attribute.Component<"navigation.link", true>;
    title: Schema.Attribute.String;
  };
}

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: "components_layout_footers";
  info: {
    displayName: "footer";
  };
  attributes: {
    appStoreLink: Schema.Attribute.String;
    columns: Schema.Attribute.Component<"footer.column", true>;
    copyright: Schema.Attribute.String;
    googlePlayLink: Schema.Attribute.String;
    links: Schema.Attribute.Component<"navigation.link", true>;
    logo: Schema.Attribute.Media<"images" | "files" | "videos" | "audios">;
    logo_description: Schema.Attribute.String;
  };
}

export interface LayoutHeader extends Struct.ComponentSchema {
  collectionName: "components_layout_headers";
  info: {
    displayName: "header";
  };
  attributes: {
    ctaHref: Schema.Attribute.String;
    ctaLabel: Schema.Attribute.String;
    links: Schema.Attribute.Component<"navigation.link", true>;
    logo: Schema.Attribute.Media<"images" | "files" | "videos" | "audios">;
  };
}

export interface LayoutPageLayouts extends Struct.ComponentSchema {
  collectionName: "components_layout_page_layouts";
  info: {
    displayName: "page_layouts";
  };
  attributes: {
    headerVariant: Schema.Attribute.Enumeration<
      ["default", "transparent", "minimal"]
    > &
      Schema.Attribute.DefaultTo<"default">;
    showFooter: Schema.Attribute.Boolean;
    showHeader: Schema.Attribute.Boolean;
  };
}

export interface NavigationLink extends Struct.ComponentSchema {
  collectionName: "components_navigation_links";
  info: {
    displayName: "link";
  };
  attributes: {
    children: Schema.Attribute.Component<"navigation.link-child", true>;
    href: Schema.Attribute.String;
    icon: Schema.Attribute.Media<"images" | "files" | "videos" | "audios">;
    label: Schema.Attribute.String;
    newTab: Schema.Attribute.Boolean;
  };
}

export interface NavigationLinkChild extends Struct.ComponentSchema {
  collectionName: "components_navigation_link_children";
  info: {
    displayName: "link-child";
  };
  attributes: {
    categories: Schema.Attribute.Component<"navigation.menu-category", true>;
    description: Schema.Attribute.Text;
    href: Schema.Attribute.String;
    icon: Schema.Attribute.Media<"images" | "files" | "videos" | "audios">;
    label: Schema.Attribute.String;
    newTab: Schema.Attribute.Boolean;
  };
}

export interface NavigationMenuCategory extends Struct.ComponentSchema {
  collectionName: "components_navigation_menu_categories";
  info: {
    displayName: "menu-category";
  };
  attributes: {
    description: Schema.Attribute.Text;
    href: Schema.Attribute.String;
    icon: Schema.Attribute.Media<"images" | "files" | "videos" | "audios">;
    title: Schema.Attribute.String;
  };
}

export interface SharedAction extends Struct.ComponentSchema {
  collectionName: "components_shared_actions";
  info: {
    displayName: "Action";
    icon: "cursor";
  };
  attributes: {
    analytics: Schema.Attribute.JSON;
    anchorId: Schema.Attribute.String;
    label: Schema.Attribute.String;
    modalId: Schema.Attribute.String;
    newTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    type: Schema.Attribute.Enumeration<
      ["none", "navigate", "openModal", "scrollTo", "external"]
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<"none">;
    url: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: "components_shared_media";
  info: {
    displayName: "Media";
    icon: "file-video";
  };
  attributes: {
    file: Schema.Attribute.Media<"images" | "files" | "videos">;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: "components_shared_quotes";
  info: {
    displayName: "Quote";
    icon: "indent";
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: "components_shared_rich_texts";
  info: {
    description: "";
    displayName: "Rich text";
    icon: "align-justify";
  };
  attributes: {};
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: "components_shared_seos";
  info: {
    description: "";
    displayName: "Seo";
    icon: "allergies";
    name: "Seo";
  };
  attributes: {
    canonicalUrl: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaImage: Schema.Attribute.Media<"images">;
    metaKeywords: Schema.Attribute.Text;
    metaRobots: Schema.Attribute.Enumeration<["index", "follow"]>;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    ogDescription: Schema.Attribute.Text;
    ogTitle: Schema.Attribute.String;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: "components_shared_sliders";
  info: {
    description: "";
    displayName: "Slider";
    icon: "address-book";
  };
  attributes: {
    files: Schema.Attribute.Media<"images", true>;
  };
}

declare module "@strapi/strapi" {
  export module Public {
    export interface ComponentSchemas {
      "common.component": CommonComponent;
      "common.contact-card": CommonContactCard;
      "common.detailed-page": CommonDetailedPage;
      "common.social-link": CommonSocialLink;
      "feature.feature": FeatureFeature;
      "footer.column": FooterColumn;
      "layout.footer": LayoutFooter;
      "layout.header": LayoutHeader;
      "layout.page-layouts": LayoutPageLayouts;
      "navigation.link": NavigationLink;
      "navigation.link-child": NavigationLinkChild;
      "navigation.menu-category": NavigationMenuCategory;
      "shared.action": SharedAction;
      "shared.media": SharedMedia;
      "shared.quote": SharedQuote;
      "shared.rich-text": SharedRichText;
      "shared.seo": SharedSeo;
      "shared.slider": SharedSlider;
    }
  }
}
