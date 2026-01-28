import type { Schema, Struct } from "@strapi/strapi";

export interface AdminApiToken extends Struct.CollectionTypeSchema {
  collectionName: "strapi_api_tokens";
  info: {
    description: "";
    displayName: "Api Token";
    name: "Api Token";
    pluralName: "api-tokens";
    singularName: "api-token";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<"">;
    encryptedKey: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<"oneToMany", "admin::api-token"> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      "oneToMany",
      "admin::api-token-permission"
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.Enumeration<["read-only", "full-access", "custom"]> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<"read-only">;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface AdminApiTokenPermission extends Struct.CollectionTypeSchema {
  collectionName: "strapi_api_token_permissions";
  info: {
    description: "";
    displayName: "API Token Permission";
    name: "API Token Permission";
    pluralName: "api-token-permissions";
    singularName: "api-token-permission";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "admin::api-token-permission"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<"manyToOne", "admin::api-token">;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface AdminPermission extends Struct.CollectionTypeSchema {
  collectionName: "admin_permissions";
  info: {
    description: "";
    displayName: "Permission";
    name: "Permission";
    pluralName: "permissions";
    singularName: "permission";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    actionParameters: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    conditions: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<[]>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<"oneToMany", "admin::permission"> &
      Schema.Attribute.Private;
    properties: Schema.Attribute.JSON & Schema.Attribute.DefaultTo<{}>;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<"manyToOne", "admin::role">;
    subject: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface AdminRole extends Struct.CollectionTypeSchema {
  collectionName: "admin_roles";
  info: {
    description: "";
    displayName: "Role";
    name: "Role";
    pluralName: "roles";
    singularName: "role";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<"oneToMany", "admin::role"> &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<"oneToMany", "admin::permission">;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<"manyToMany", "admin::user">;
  };
}

export interface AdminSession extends Struct.CollectionTypeSchema {
  collectionName: "strapi_sessions";
  info: {
    description: "Session Manager storage";
    displayName: "Session";
    name: "Session";
    pluralName: "sessions";
    singularName: "session";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    absoluteExpiresAt: Schema.Attribute.DateTime & Schema.Attribute.Private;
    childId: Schema.Attribute.String & Schema.Attribute.Private;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    deviceId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    expiresAt: Schema.Attribute.DateTime &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<"oneToMany", "admin::session"> &
      Schema.Attribute.Private;
    origin: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sessionId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique;
    status: Schema.Attribute.String & Schema.Attribute.Private;
    type: Schema.Attribute.String & Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    userId: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferToken extends Struct.CollectionTypeSchema {
  collectionName: "strapi_transfer_tokens";
  info: {
    description: "";
    displayName: "Transfer Token";
    name: "Transfer Token";
    pluralName: "transfer-tokens";
    singularName: "transfer-token";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    accessKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }> &
      Schema.Attribute.DefaultTo<"">;
    expiresAt: Schema.Attribute.DateTime;
    lastUsedAt: Schema.Attribute.DateTime;
    lifespan: Schema.Attribute.BigInteger;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "admin::transfer-token"
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    permissions: Schema.Attribute.Relation<
      "oneToMany",
      "admin::transfer-token-permission"
    >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface AdminTransferTokenPermission
  extends Struct.CollectionTypeSchema {
  collectionName: "strapi_transfer_token_permissions";
  info: {
    description: "";
    displayName: "Transfer Token Permission";
    name: "Transfer Token Permission";
    pluralName: "transfer-token-permissions";
    singularName: "transfer-token-permission";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "admin::transfer-token-permission"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    token: Schema.Attribute.Relation<"manyToOne", "admin::transfer-token">;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface AdminUser extends Struct.CollectionTypeSchema {
  collectionName: "admin_users";
  info: {
    description: "";
    displayName: "User";
    name: "User";
    pluralName: "users";
    singularName: "user";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    blocked: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    firstname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    isActive: Schema.Attribute.Boolean &
      Schema.Attribute.Private &
      Schema.Attribute.DefaultTo<false>;
    lastname: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<"oneToMany", "admin::user"> &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    preferedLanguage: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    registrationToken: Schema.Attribute.String & Schema.Attribute.Private;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    roles: Schema.Attribute.Relation<"manyToMany", "admin::role"> &
      Schema.Attribute.Private;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String;
  };
}

export interface ApiAboutAbout extends Struct.SingleTypeSchema {
  collectionName: "abouts";
  info: {
    description: "Write about yourself and the content you create";
    displayName: "About";
    pluralName: "abouts";
    singularName: "about";
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    blocks: Schema.Attribute.DynamicZone<
      ["shared.media", "shared.quote", "shared.rich-text", "shared.slider"]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<"oneToMany", "api::about.about"> &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiAcquireMorePatientAcquireMorePatient
  extends Struct.CollectionTypeSchema {
  collectionName: "acquire_more_patients";
  info: {
    displayName: "Acquire more patient";
    pluralName: "acquire-more-patients";
    singularName: "acquire-more-patient";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::acquire-more-patient.acquire-more-patient"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<"shared.seo", false>;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiAditAiCallIntelligenceAditAiCallIntelligence
  extends Struct.CollectionTypeSchema {
  collectionName: "adit_ai_call_intelligences";
  info: {
    displayName: "Adit  Ai Call Intelligence";
    pluralName: "adit-ai-call-intelligences";
    singularName: "adit-ai-call-intelligence";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    benefit: Schema.Attribute.Text;
    content: Schema.Attribute.JSON;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    index: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::adit-ai-call-intelligence.adit-ai-call-intelligence"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    subTitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiBoostProductionBoostProduction
  extends Struct.CollectionTypeSchema {
  collectionName: "boost_productions";
  info: {
    displayName: "Boost Production";
    pluralName: "boost-productions";
    singularName: "boost-production";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::boost-production.boost-production"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiCarecreditsCarecredits extends Struct.CollectionTypeSchema {
  collectionName: "carecredit";
  info: {
    displayName: "carecredit";
    pluralName: "carecredit";
    singularName: "carecredits";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::carecredits.carecredits"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiCareerCareer extends Struct.CollectionTypeSchema {
  collectionName: "careers";
  info: {
    displayName: "Careers";
    pluralName: "careers";
    singularName: "career";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::career.career"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiCaseStudiesContentCaseStudiesContent
  extends Struct.CollectionTypeSchema {
  collectionName: "case_studies_data";
  info: {
    displayName: "Case Studies-Data";
    pluralName: "case-studies-data";
    singularName: "case-studies-content";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    category: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    hero_image: Schema.Attribute.Media<
      "images" | "files" | "videos" | "audios",
      true
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::case-studies-content.case-studies-content"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<"title">;
    summary: Schema.Attribute.String;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiCaseStudyCaseStudy extends Struct.CollectionTypeSchema {
  collectionName: "case_studies";
  info: {
    displayName: "Case-studies";
    pluralName: "case-studies";
    singularName: "case-study";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::case-study.case-study"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiCompleteSuiteHomePageCompleteSuiteHomePage
  extends Struct.CollectionTypeSchema {
  collectionName: "complete_suite_home_pages";
  info: {
    displayName: "Complete Suite Home Page";
    pluralName: "complete-suite-home-pages";
    singularName: "complete-suite-home-page";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<
      "images" | "files" | "videos" | "audios",
      true
    >;
    image_url: Schema.Attribute.String;
    list: Schema.Attribute.JSON;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::complete-suite-home-page.complete-suite-home-page"
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
    publishedAt: Schema.Attribute.DateTime;
    route: Schema.Attribute.String;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiContactPageContactPage extends Struct.CollectionTypeSchema {
  collectionName: "contact_pages";
  info: {
    displayName: "Contact Page";
    pluralName: "contact-pages";
    singularName: "contact-page";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    contact_cards: Schema.Attribute.Component<"common.contact-card", true>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    form_title_customer: Schema.Attribute.String;
    form_title_general: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::contact-page.contact-page"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    sms_disclaimer: Schema.Attribute.RichText;
    social_links: Schema.Attribute.Component<"common.social-link", true>;
    subtitle: Schema.Attribute.String;
    success_message_customer: Schema.Attribute.String;
    success_message_general: Schema.Attribute.String;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiContactContact extends Struct.CollectionTypeSchema {
  collectionName: "contact_us";
  info: {
    displayName: "Contact-us";
    pluralName: "contact-us";
    singularName: "contact";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::contact.contact"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalAppointmentReminderSoftwaresDentalAppointmentReminderSoftwares
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_appointment_reminder_software";
  info: {
    displayName: "dental-appointment-reminder-software";
    pluralName: "dental-appointment-reminder-software";
    singularName: "dental-appointment-reminder-softwares";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-appointment-reminder-softwares.dental-appointment-reminder-softwares"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalAppointmentSchedulingSoftwaresDentalAppointmentSchedulingSoftwares
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_appointment_scheduling_software";
  info: {
    displayName: "dental-appointment-scheduling-software";
    pluralName: "dental-appointment-scheduling-software";
    singularName: "dental-appointment-scheduling-softwares";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-appointment-scheduling-softwares.dental-appointment-scheduling-softwares"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalBillingSoftwaresDentalBillingSoftwares
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_billing_software";
  info: {
    displayName: "dental-billing-software";
    pluralName: "dental-billing-software";
    singularName: "dental-billing-softwares";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-billing-softwares.dental-billing-softwares"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalMarketingCompaniesDentalMarketingCompanies
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_marketing_company";
  info: {
    displayName: "dental-marketing-company";
    pluralName: "dental-marketing-company";
    singularName: "dental-marketing-companies";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-marketing-companies.dental-marketing-companies"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalOfficeOperationsSystemsDentalOfficeOperationsSystems
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_office_operations_system";
  info: {
    displayName: "dental-office-operations-system";
    pluralName: "dental-office-operations-system";
    singularName: "dental-office-operations-systems";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-office-operations-systems.dental-office-operations-systems"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalPageDentalPage extends Struct.CollectionTypeSchema {
  collectionName: "dental";
  info: {
    displayName: "dental";
    pluralName: "dental";
    singularName: "dental-page";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-page.dental-page"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<"shared.seo", false>;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalPatientCommunicationSoftwareDentalPatientCommunicationSoftware
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_patient_communication_softwares";
  info: {
    displayName: "dental-patient-communication-software";
    pluralName: "dental-patient-communication-softwares";
    singularName: "dental-patient-communication-software";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-patient-communication-software.dental-patient-communication-software"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalPracticeAnalyticsSoftwaresDentalPracticeAnalyticsSoftwares
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_practice_analytics_software";
  info: {
    displayName: "dental-practice-analytics-software";
    pluralName: "dental-practice-analytics-software";
    singularName: "dental-practice-analytics-softwares";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-practice-analytics-softwares.dental-practice-analytics-softwares"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalPracticeManagementMobileAppsDentalPracticeManagementMobileApps
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_practice_management_mobile_app";
  info: {
    displayName: "dental-practice-management-mobile-app";
    pluralName: "dental-practice-management-mobile-app";
    singularName: "dental-practice-management-mobile-apps";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-practice-management-mobile-apps.dental-practice-management-mobile-apps"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalPracticeManagementToolDentalPracticeManagementTool
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_practice_management_tools";
  info: {
    displayName: "dental-practice-management-tool";
    pluralName: "dental-practice-management-tools";
    singularName: "dental-practice-management-tool";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-practice-management-tool.dental-practice-management-tool"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalRecallSystemsDentalRecallSystems
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_recall_system";
  info: {
    displayName: "dental-recall-system";
    pluralName: "dental-recall-system";
    singularName: "dental-recall-systems";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-recall-systems.dental-recall-systems"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalReputationManagementSoftwaresDentalReputationManagementSoftwares
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_reputation_management_software";
  info: {
    displayName: "Dental-reputation-management-software";
    pluralName: "dental-reputation-management-software";
    singularName: "dental-reputation-management-softwares";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-reputation-management-softwares.dental-reputation-management-softwares"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiDentalVoipPhoneSystemsDentalVoipPhoneSystems
  extends Struct.CollectionTypeSchema {
  collectionName: "dental_voip_phone_system";
  info: {
    displayName: "dental-voip-phone-system";
    pluralName: "dental-voip-phone-system";
    singularName: "dental-voip-phone-systems";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::dental-voip-phone-systems.dental-voip-phone-systems"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiEBookEBook extends Struct.CollectionTypeSchema {
  collectionName: "e_books";
  info: {
    displayName: "eBook";
    pluralName: "e-books";
    singularName: "e-book";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    image: Schema.Attribute.Media<"images" | "files" | "videos" | "audios">;
    image_url: Schema.Attribute.String;
    listing_class: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::e-book.e-book"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<"title">;
    summary: Schema.Attribute.Blocks;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiEfaxesEfaxes extends Struct.CollectionTypeSchema {
  collectionName: "efax";
  info: {
    displayName: "efax";
    pluralName: "efax";
    singularName: "efaxes";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::efaxes.efaxes"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiEmailMarketingDentistEmailMarketingDentist
  extends Struct.CollectionTypeSchema {
  collectionName: "email_marketing_dentists";
  info: {
    displayName: "email-marketing-dentists";
    pluralName: "email-marketing-dentists";
    singularName: "email-marketing-dentist";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::email-marketing-dentist.email-marketing-dentist"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiEnterprisesEnterprises extends Struct.CollectionTypeSchema {
  collectionName: "enterprise";
  info: {
    displayName: "Enterprise";
    pluralName: "enterprise";
    singularName: "enterprises";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::enterprises.enterprises"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiFeatureCategoryFeatureCategory
  extends Struct.CollectionTypeSchema {
  collectionName: "feature_categories";
  info: {
    displayName: "Feature Category";
    pluralName: "feature-categories";
    singularName: "feature-category";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    feature: Schema.Attribute.Component<"feature.feature", true>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::feature-category.feature-category"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    slug: Schema.Attribute.UID<"title">;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiFormLeadsFormLeads extends Struct.CollectionTypeSchema {
  collectionName: "form_lead";
  info: {
    displayName: "form_lead";
    pluralName: "form-lead";
    singularName: "form-leads";
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    ai_call: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    best_time: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    deal_id: Schema.Attribute.String;
    deal_sync: Schema.Attribute.Integer;
    dental_practice: Schema.Attribute.String;
    email: Schema.Attribute.Email;
    flag: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    full_name: Schema.Attribute.String;
    gclid: Schema.Attribute.Text;
    gift_card: Schema.Attribute.String;
    lead_id: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::form-leads.form-leads"
    > &
      Schema.Attribute.Private;
    note: Schema.Attribute.Text;
    operate_practice: Schema.Attribute.String;
    other_pms: Schema.Attribute.String;
    other_software_use_practice: Schema.Attribute.String;
    phone: Schema.Attribute.String;
    pms: Schema.Attribute.String;
    practice_name: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    referrer: Schema.Attribute.Text;
    role: Schema.Attribute.String;
    software_use_practice: Schema.Attribute.String;
    traffic_source: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    utm_campaign: Schema.Attribute.String;
    utm_content: Schema.Attribute.String;
    utm_lead_source: Schema.Attribute.String;
    utm_medium: Schema.Attribute.String;
    utm_promotion: Schema.Attribute.String;
    utm_term: Schema.Attribute.String;
    uuid: Schema.Attribute.String;
    which_event: Schema.Attribute.String;
    which_kol: Schema.Attribute.String;
    which_reseller: Schema.Attribute.String;
  };
}

export interface ApiFormsForms extends Struct.CollectionTypeSchema {
  collectionName: "form";
  info: {
    displayName: "Forms";
    pluralName: "form";
    singularName: "forms";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    enabled: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<"oneToMany", "api::forms.forms"> &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    schema: Schema.Attribute.JSON;
    slug: Schema.Attribute.UID<"title">;
    test_pages: Schema.Attribute.Relation<
      "oneToMany",
      "api::test-page.test-page"
    >;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiGetStartedGetStarted extends Struct.CollectionTypeSchema {
  collectionName: "get_starteds";
  info: {
    displayName: "GetStarted";
    pluralName: "get-starteds";
    singularName: "get-started";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::get-started.get-started"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiGlobalBlocksGlobalBlocks
  extends Struct.CollectionTypeSchema {
  collectionName: "global_block";
  info: {
    displayName: "global-block";
    pluralName: "global-block";
    singularName: "global-blocks";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    components: Schema.Attribute.Component<"common.component", false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    data: Schema.Attribute.JSON;
    key: Schema.Attribute.UID;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::global-blocks.global-blocks"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiGlobalComponentsGlobalComponents
  extends Struct.CollectionTypeSchema {
  collectionName: "global_component";
  info: {
    displayName: "global-component";
    pluralName: "global-component";
    singularName: "global-components";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    componentType: Schema.Attribute.Enumeration<
      ["Button", "DoctorTestimonials", "CtaSectio"]
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    data: Schema.Attribute.JSON;
    key: Schema.Attribute.UID;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::global-components.global-components"
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiGlobalPromoGlobalPromo extends Struct.CollectionTypeSchema {
  collectionName: "global_promos";
  info: {
    displayName: "GlobalPromo";
    pluralName: "global-promos";
    singularName: "global-promo";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    active: Schema.Attribute.Boolean;
    backgroundColor: Schema.Attribute.String;
    backgroundImg: Schema.Attribute.Media<
      "images" | "files" | "videos" | "audios"
    >;
    colorSubTitle: Schema.Attribute.String;
    colorTitle: Schema.Attribute.String;
    countdownDays: Schema.Attribute.Integer;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    ctaText: Schema.Attribute.String;
    ctaUrl: Schema.Attribute.String;
    hiddenRoutes: Schema.Attribute.Text;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::global-promo.global-promo"
    > &
      Schema.Attribute.Private;
    promoImage: Schema.Attribute.Media<
      "images" | "files" | "videos" | "audios"
    >;
    publishedAt: Schema.Attribute.DateTime;
    showOfferDuration: Schema.Attribute.Boolean;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiGlobalGlobal extends Struct.SingleTypeSchema {
  collectionName: "globals";
  info: {
    description: "Define global settings";
    displayName: "Global";
    pluralName: "globals";
    singularName: "global";
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    defaultSeo: Schema.Attribute.Component<"shared.seo", false>;
    favicon: Schema.Attribute.Media<"images" | "files" | "videos">;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::global.global"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    siteDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    siteName: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiHipaaCompliantTextingDentistHipaaCompliantTextingDentist
  extends Struct.CollectionTypeSchema {
  collectionName: "hipaa_compliant_texting_dentists";
  info: {
    displayName: "hipaa-compliant-texting-dentist";
    pluralName: "hipaa-compliant-texting-dentists";
    singularName: "hipaa-compliant-texting-dentist";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::hipaa-compliant-texting-dentist.hipaa-compliant-texting-dentist"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiHomepageHomepage extends Struct.CollectionTypeSchema {
  collectionName: "homepages";
  info: {
    displayName: "Homepage";
    pluralName: "homepages";
    singularName: "homepage";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::homepage.homepage"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    secondSection: Schema.Attribute.RichText;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiInstantDentalOfficeMessagingsInstantDentalOfficeMessagings
  extends Struct.CollectionTypeSchema {
  collectionName: "instant_dental_office_messaging";
  info: {
    displayName: "instant-dental-office-messaging";
    pluralName: "instant-dental-office-messaging";
    singularName: "instant-dental-office-messagings";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::instant-dental-office-messagings.instant-dental-office-messagings"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiInsuranceVerificationsInsuranceVerifications
  extends Struct.CollectionTypeSchema {
  collectionName: "insurance_verification";
  info: {
    displayName: "insurance-verification";
    pluralName: "insurance-verification";
    singularName: "insurance-verifications";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::insurance-verifications.insurance-verifications"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiIntegrationIntegration extends Struct.CollectionTypeSchema {
  collectionName: "integrations";
  info: {
    displayName: "Integration";
    pluralName: "integrations";
    singularName: "integration";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::integration.integration"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiLeadSourceMappingsLeadSourceMappings
  extends Struct.CollectionTypeSchema {
  collectionName: "lead_source_mapping";
  info: {
    displayName: "lead-source-mappings";
    pluralName: "lead-source-mapping";
    singularName: "lead-source-mappings";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::lead-source-mappings.lead-source-mappings"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    utm_source_map: Schema.Attribute.JSON;
  };
}

export interface ApiLocalRankCheckLocalRankCheck
  extends Struct.CollectionTypeSchema {
  collectionName: "local_rank_checker";
  info: {
    displayName: "local-rank-checker";
    pluralName: "local-rank-checker";
    singularName: "local-rank-check";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::local-rank-check.local-rank-check"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    seo: Schema.Attribute.Component<"shared.seo", false>;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiMenuCategorieMenuCategorie
  extends Struct.CollectionTypeSchema {
  collectionName: "menu_categories";
  info: {
    displayName: "Menu Categorie";
    pluralName: "menu-categories";
    singularName: "menu-categorie";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::menu-categorie.menu-categorie"
    > &
      Schema.Attribute.Private;
    menu_items: Schema.Attribute.Relation<
      "oneToMany",
      "api::menu-item.menu-item"
    >;
    order: Schema.Attribute.Integer;
    publishedAt: Schema.Attribute.DateTime;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiMenuItemMenuItem extends Struct.CollectionTypeSchema {
  collectionName: "menu_items";
  info: {
    displayName: "Menu Item";
    pluralName: "menu-items";
    singularName: "menu-item";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    icon: Schema.Attribute.Media<
      "images" | "files" | "videos" | "audios",
      true
    >;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::menu-item.menu-item"
    > &
      Schema.Attribute.Private;
    menu_category: Schema.Attribute.Relation<
      "manyToOne",
      "api::menu-categorie.menu-categorie"
    >;
    name: Schema.Attribute.String;
    order: Schema.Attribute.Integer;
    publishedAt: Schema.Attribute.DateTime;
    route: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiOnlineDentalPatientFormOnlineDentalPatientForm
  extends Struct.CollectionTypeSchema {
  collectionName: "online_dental_patient_forms";
  info: {
    displayName: "online-dental-patient-form";
    pluralName: "online-dental-patient-forms";
    singularName: "online-dental-patient-form";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::online-dental-patient-form.online-dental-patient-form"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiOptometriesOptometries extends Struct.CollectionTypeSchema {
  collectionName: "optometry";
  info: {
    displayName: "Optometry";
    pluralName: "optometry";
    singularName: "optometries";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::optometries.optometries"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiPodcastPodcast extends Struct.CollectionTypeSchema {
  collectionName: "podcasts";
  info: {
    displayName: "Podcast";
    pluralName: "podcasts";
    singularName: "podcast";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::podcast.podcast"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiPricingPricing extends Struct.CollectionTypeSchema {
  collectionName: "pricings";
  info: {
    displayName: "Pricing";
    pluralName: "pricings";
    singularName: "pricing";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::pricing.pricing"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    route: Schema.Attribute.String;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiReactPageReactPage extends Struct.CollectionTypeSchema {
  collectionName: "react_pages";
  info: {
    description: "";
    displayName: "Main Page";
    pluralName: "react-pages";
    singularName: "react-page";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    enabled: Schema.Attribute.Boolean &
      Schema.Attribute.SetPluginOptions<{
        superfields: {
          ui: {
            list: "switch";
          };
        };
      }> &
      Schema.Attribute.DefaultTo<false>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::react-page.react-page"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    routePath: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiRedirectRedirect extends Struct.CollectionTypeSchema {
  collectionName: "redirects";
  info: {
    displayName: "Redirects";
    pluralName: "redirects";
    singularName: "redirect";
  };
  options: {
    draftAndPublish: false;
  };
  attributes: {
    code: Schema.Attribute.Integer;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::redirect.redirect"
    > &
      Schema.Attribute.Private;
    newSlug: Schema.Attribute.String;
    note: Schema.Attribute.Text;
    oldSlug: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    pageKey: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    targetPage: Schema.Attribute.Relation<
      "oneToOne",
      "api::react-page.react-page"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiReferralProgramDentalPracticeReferralProgramDentalPractice
  extends Struct.CollectionTypeSchema {
  collectionName: "referral_program_dental_practices";
  info: {
    displayName: "referral-program-dental-practice";
    pluralName: "referral-program-dental-practices";
    singularName: "referral-program-dental-practice";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::referral-program-dental-practice.referral-program-dental-practice"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiScheduleADemoFormsScheduleADemoForms
  extends Struct.CollectionTypeSchema {
  collectionName: "schedule_a_demo_form";
  info: {
    displayName: "schedule-a-demo-form";
    pluralName: "schedule-a-demo-form";
    singularName: "schedule-a-demo-forms";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    bestTime: Schema.Attribute.String;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    designation: Schema.Attribute.String;
    firstName: Schema.Attribute.String;
    lastName: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::schedule-a-demo-forms.schedule-a-demo-forms"
    > &
      Schema.Attribute.Private;
    officePhone: Schema.Attribute.String;
    pms: Schema.Attribute.String;
    practiceName: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    workEmail: Schema.Attribute.String;
  };
}

export interface ApiSidePopupPromosSidePopupPromos
  extends Struct.CollectionTypeSchema {
  collectionName: "side_popup_promo";
  info: {
    displayName: "side-popup-promo";
    pluralName: "side-popup-promo";
    singularName: "side-popup-promos";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    active: Schema.Attribute.Boolean;
    backgroundImg: Schema.Attribute.Media<
      "images" | "files" | "videos" | "audios"
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    ctaText: Schema.Attribute.String;
    ctaUrl: Schema.Attribute.String;
    delayMs: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::side-popup-promos.side-popup-promos"
    > &
      Schema.Attribute.Private;
    promoImage: Schema.Attribute.Media<
      "images" | "files" | "videos" | "audios"
    >;
    publishedAt: Schema.Attribute.DateTime;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiSignUpFormSignUpForm extends Struct.CollectionTypeSchema {
  collectionName: "sign_up_forms";
  info: {
    displayName: "SignUpForm";
    pluralName: "sign-up-forms";
    singularName: "sign-up-form";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::sign-up-form.sign-up-form"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiStreamlineOperationStreamlineOperation
  extends Struct.CollectionTypeSchema {
  collectionName: "streamline_operations";
  info: {
    displayName: "Streamline Operation";
    pluralName: "streamline-operations";
    singularName: "streamline-operation";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::streamline-operation.streamline-operation"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiTaskTask extends Struct.CollectionTypeSchema {
  collectionName: "tasks";
  info: {
    displayName: "tasks";
    pluralName: "tasks";
    singularName: "task";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<"oneToMany", "api::task.task"> &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiTestPageOtherTestPageOther
  extends Struct.CollectionTypeSchema {
  collectionName: "test_page_others";
  info: {
    displayName: "test-page-other";
    pluralName: "test-page-others";
    singularName: "test-page-other";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::test-page-other.test-page-other"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiTestPageThirdTestPageThird
  extends Struct.CollectionTypeSchema {
  collectionName: "test_page_thirds";
  info: {
    displayName: "test-page-third";
    pluralName: "test-page-thirds";
    singularName: "test-page-third";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::test-page-third.test-page-third"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiTestPageTestPage extends Struct.CollectionTypeSchema {
  collectionName: "test_pages";
  info: {
    displayName: "testPage";
    pluralName: "test-pages";
    singularName: "test-page";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    forms: Schema.Attribute.Relation<"manyToOne", "api::forms.forms">;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::test-page.test-page"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiTreatmentPlansTreatmentPlans
  extends Struct.CollectionTypeSchema {
  collectionName: "treatment_plan";
  info: {
    displayName: "treatment-plan";
    pluralName: "treatment-plan";
    singularName: "treatment-plans";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::treatment-plans.treatment-plans"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiWebinarWebinar extends Struct.CollectionTypeSchema {
  collectionName: "webinars";
  info: {
    displayName: "Webinars";
    pluralName: "webinars";
    singularName: "webinar";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::webinar.webinar"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface ApiWelcomeToTheNewAditsWelcomeToTheNewAdits
  extends Struct.CollectionTypeSchema {
  collectionName: "welcome_to_the_new_adit";
  info: {
    displayName: "welcome-to-the-new-adit";
    pluralName: "welcome-to-the-new-adit";
    singularName: "welcome-to-the-new-adits";
  };
  options: {
    draftAndPublish: true;
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "api::welcome-to-the-new-adits.welcome-to-the-new-adits"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    template: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::page-builder.template"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesRelease
  extends Struct.CollectionTypeSchema {
  collectionName: "strapi_releases";
  info: {
    displayName: "Release";
    pluralName: "releases";
    singularName: "release";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    actions: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::content-releases.release-action"
    >;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::content-releases.release"
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    publishedAt: Schema.Attribute.DateTime;
    releasedAt: Schema.Attribute.DateTime;
    scheduledAt: Schema.Attribute.DateTime;
    status: Schema.Attribute.Enumeration<
      ["ready", "blocked", "failed", "done", "empty"]
    > &
      Schema.Attribute.Required;
    timezone: Schema.Attribute.String;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface PluginContentReleasesReleaseAction
  extends Struct.CollectionTypeSchema {
  collectionName: "strapi_release_actions";
  info: {
    displayName: "Release Action";
    pluralName: "release-actions";
    singularName: "release-action";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    contentType: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    entryDocumentId: Schema.Attribute.String;
    isEntryValid: Schema.Attribute.Boolean;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::content-releases.release-action"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    release: Schema.Attribute.Relation<
      "manyToOne",
      "plugin::content-releases.release"
    >;
    type: Schema.Attribute.Enumeration<["publish", "unpublish"]> &
      Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface PluginI18NLocale extends Struct.CollectionTypeSchema {
  collectionName: "i18n_locale";
  info: {
    collectionName: "locales";
    description: "";
    displayName: "Locale";
    pluralName: "locales";
    singularName: "locale";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    code: Schema.Attribute.String & Schema.Attribute.Unique;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::i18n.locale"
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.SetMinMax<
        {
          max: 50;
          min: 1;
        },
        number
      >;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface PluginPageBuilderEditor extends Struct.SingleTypeSchema {
  collectionName: "editor";
  info: {
    description: "";
    displayName: "Page Builder Settings";
    name: "editor";
    pluralName: "editors";
    singularName: "editor";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
    i18n: {
      localized: false;
    };
  };
  attributes: {
    apiKey: Schema.Attribute.String &
      Schema.Attribute.Configurable &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: false;
        };
      }> &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    defaultContentId: Schema.Attribute.String &
      Schema.Attribute.Configurable &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: false;
        };
      }> &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    defaultContentType: Schema.Attribute.String &
      Schema.Attribute.Configurable &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: false;
        };
      }> &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    defaultTemplateId: Schema.Attribute.String &
      Schema.Attribute.Configurable &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: false;
        };
      }> &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    enforceTemplateShape: Schema.Attribute.Boolean &
      Schema.Attribute.Configurable &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: false;
        };
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::page-builder.editor"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface PluginPageBuilderTemplate extends Struct.CollectionTypeSchema {
  collectionName: "templates";
  info: {
    description: "Page builder templates";
    displayName: "Template";
    name: "template";
    pluralName: "templates";
    singularName: "template";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: true;
    };
    "content-type-builder": {
      visible: true;
    };
    i18n: {
      localized: true;
    };
  };
  attributes: {
    contentType: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: false;
        };
      }> &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    json: Schema.Attribute.JSON &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    locale: Schema.Attribute.String;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::page-builder.template"
    >;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: false;
        };
      }> &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    publishedAt: Schema.Attribute.DateTime;
    shortName: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: false;
        };
      }> &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 100;
      }>;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflow
  extends Struct.CollectionTypeSchema {
  collectionName: "strapi_workflows";
  info: {
    description: "";
    displayName: "Workflow";
    name: "Workflow";
    pluralName: "workflows";
    singularName: "workflow";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    contentTypes: Schema.Attribute.JSON &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<"[]">;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::review-workflows.workflow"
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    stageRequiredToPublish: Schema.Attribute.Relation<
      "oneToOne",
      "plugin::review-workflows.workflow-stage"
    >;
    stages: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::review-workflows.workflow-stage"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface PluginReviewWorkflowsWorkflowStage
  extends Struct.CollectionTypeSchema {
  collectionName: "strapi_workflows_stages";
  info: {
    description: "";
    displayName: "Stages";
    name: "Workflow Stage";
    pluralName: "workflow-stages";
    singularName: "workflow-stage";
  };
  options: {
    draftAndPublish: false;
    version: "1.1.0";
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.DefaultTo<"#4945FF">;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::review-workflows.workflow-stage"
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String;
    permissions: Schema.Attribute.Relation<"manyToMany", "admin::permission">;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    workflow: Schema.Attribute.Relation<
      "manyToOne",
      "plugin::review-workflows.workflow"
    >;
  };
}

export interface PluginUploadFile extends Struct.CollectionTypeSchema {
  collectionName: "files";
  info: {
    description: "";
    displayName: "File";
    pluralName: "files";
    singularName: "file";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    alternativeText: Schema.Attribute.Text;
    caption: Schema.Attribute.Text;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    ext: Schema.Attribute.String;
    folder: Schema.Attribute.Relation<"manyToOne", "plugin::upload.folder"> &
      Schema.Attribute.Private;
    folderPath: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    formats: Schema.Attribute.JSON;
    hash: Schema.Attribute.String & Schema.Attribute.Required;
    height: Schema.Attribute.Integer;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::upload.file"
    > &
      Schema.Attribute.Private;
    mime: Schema.Attribute.String & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    previewUrl: Schema.Attribute.Text;
    provider: Schema.Attribute.String & Schema.Attribute.Required;
    provider_metadata: Schema.Attribute.JSON;
    publishedAt: Schema.Attribute.DateTime;
    related: Schema.Attribute.Relation<"morphToMany">;
    size: Schema.Attribute.Decimal & Schema.Attribute.Required;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    url: Schema.Attribute.Text & Schema.Attribute.Required;
    width: Schema.Attribute.Integer;
  };
}

export interface PluginUploadFolder extends Struct.CollectionTypeSchema {
  collectionName: "upload_folders";
  info: {
    displayName: "Folder";
    pluralName: "folders";
    singularName: "folder";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    children: Schema.Attribute.Relation<"oneToMany", "plugin::upload.folder">;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    files: Schema.Attribute.Relation<"oneToMany", "plugin::upload.file">;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::upload.folder"
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    parent: Schema.Attribute.Relation<"manyToOne", "plugin::upload.folder">;
    path: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 1;
      }>;
    pathId: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.Unique;
    publishedAt: Schema.Attribute.DateTime;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsPermission
  extends Struct.CollectionTypeSchema {
  collectionName: "up_permissions";
  info: {
    description: "";
    displayName: "Permission";
    name: "permission";
    pluralName: "permissions";
    singularName: "permission";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    action: Schema.Attribute.String & Schema.Attribute.Required;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::users-permissions.permission"
    > &
      Schema.Attribute.Private;
    publishedAt: Schema.Attribute.DateTime;
    role: Schema.Attribute.Relation<
      "manyToOne",
      "plugin::users-permissions.role"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
  };
}

export interface PluginUsersPermissionsRole
  extends Struct.CollectionTypeSchema {
  collectionName: "up_roles";
  info: {
    description: "";
    displayName: "Role";
    name: "role";
    pluralName: "roles";
    singularName: "role";
  };
  options: {
    draftAndPublish: false;
  };
  pluginOptions: {
    "content-manager": {
      visible: false;
    };
    "content-type-builder": {
      visible: false;
    };
  };
  attributes: {
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    description: Schema.Attribute.String;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::users-permissions.role"
    > &
      Schema.Attribute.Private;
    name: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
    permissions: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::users-permissions.permission"
    >;
    publishedAt: Schema.Attribute.DateTime;
    type: Schema.Attribute.String & Schema.Attribute.Unique;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    users: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::users-permissions.user"
    >;
  };
}

export interface PluginUsersPermissionsUser
  extends Struct.CollectionTypeSchema {
  collectionName: "up_users";
  info: {
    description: "";
    displayName: "User";
    name: "user";
    pluralName: "users";
    singularName: "user";
  };
  options: {
    draftAndPublish: false;
    timestamps: true;
  };
  attributes: {
    blocked: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    confirmationToken: Schema.Attribute.String & Schema.Attribute.Private;
    confirmed: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    createdAt: Schema.Attribute.DateTime;
    createdBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    email: Schema.Attribute.Email &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    locale: Schema.Attribute.String & Schema.Attribute.Private;
    localizations: Schema.Attribute.Relation<
      "oneToMany",
      "plugin::users-permissions.user"
    > &
      Schema.Attribute.Private;
    password: Schema.Attribute.Password &
      Schema.Attribute.Private &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 6;
      }>;
    provider: Schema.Attribute.String;
    publishedAt: Schema.Attribute.DateTime;
    resetPasswordToken: Schema.Attribute.String & Schema.Attribute.Private;
    role: Schema.Attribute.Relation<
      "manyToOne",
      "plugin::users-permissions.role"
    >;
    updatedAt: Schema.Attribute.DateTime;
    updatedBy: Schema.Attribute.Relation<"oneToOne", "admin::user"> &
      Schema.Attribute.Private;
    username: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.Unique &
      Schema.Attribute.SetMinMaxLength<{
        minLength: 3;
      }>;
  };
}

declare module "@strapi/strapi" {
  export module Public {
    export interface ContentTypeSchemas {
      "admin::api-token": AdminApiToken;
      "admin::api-token-permission": AdminApiTokenPermission;
      "admin::permission": AdminPermission;
      "admin::role": AdminRole;
      "admin::session": AdminSession;
      "admin::transfer-token": AdminTransferToken;
      "admin::transfer-token-permission": AdminTransferTokenPermission;
      "admin::user": AdminUser;
      "api::about.about": ApiAboutAbout;
      "api::acquire-more-patient.acquire-more-patient": ApiAcquireMorePatientAcquireMorePatient;
      "api::adit-ai-call-intelligence.adit-ai-call-intelligence": ApiAditAiCallIntelligenceAditAiCallIntelligence;
      "api::boost-production.boost-production": ApiBoostProductionBoostProduction;
      "api::carecredits.carecredits": ApiCarecreditsCarecredits;
      "api::career.career": ApiCareerCareer;
      "api::case-studies-content.case-studies-content": ApiCaseStudiesContentCaseStudiesContent;
      "api::case-study.case-study": ApiCaseStudyCaseStudy;
      "api::complete-suite-home-page.complete-suite-home-page": ApiCompleteSuiteHomePageCompleteSuiteHomePage;
      "api::contact-page.contact-page": ApiContactPageContactPage;
      "api::contact.contact": ApiContactContact;
      "api::dental-appointment-reminder-softwares.dental-appointment-reminder-softwares": ApiDentalAppointmentReminderSoftwaresDentalAppointmentReminderSoftwares;
      "api::dental-appointment-scheduling-softwares.dental-appointment-scheduling-softwares": ApiDentalAppointmentSchedulingSoftwaresDentalAppointmentSchedulingSoftwares;
      "api::dental-billing-softwares.dental-billing-softwares": ApiDentalBillingSoftwaresDentalBillingSoftwares;
      "api::dental-marketing-companies.dental-marketing-companies": ApiDentalMarketingCompaniesDentalMarketingCompanies;
      "api::dental-office-operations-systems.dental-office-operations-systems": ApiDentalOfficeOperationsSystemsDentalOfficeOperationsSystems;
      "api::dental-page.dental-page": ApiDentalPageDentalPage;
      "api::dental-patient-communication-software.dental-patient-communication-software": ApiDentalPatientCommunicationSoftwareDentalPatientCommunicationSoftware;
      "api::dental-practice-analytics-softwares.dental-practice-analytics-softwares": ApiDentalPracticeAnalyticsSoftwaresDentalPracticeAnalyticsSoftwares;
      "api::dental-practice-management-mobile-apps.dental-practice-management-mobile-apps": ApiDentalPracticeManagementMobileAppsDentalPracticeManagementMobileApps;
      "api::dental-practice-management-tool.dental-practice-management-tool": ApiDentalPracticeManagementToolDentalPracticeManagementTool;
      "api::dental-recall-systems.dental-recall-systems": ApiDentalRecallSystemsDentalRecallSystems;
      "api::dental-reputation-management-softwares.dental-reputation-management-softwares": ApiDentalReputationManagementSoftwaresDentalReputationManagementSoftwares;
      "api::dental-voip-phone-systems.dental-voip-phone-systems": ApiDentalVoipPhoneSystemsDentalVoipPhoneSystems;
      "api::e-book.e-book": ApiEBookEBook;
      "api::efaxes.efaxes": ApiEfaxesEfaxes;
      "api::email-marketing-dentist.email-marketing-dentist": ApiEmailMarketingDentistEmailMarketingDentist;
      "api::enterprises.enterprises": ApiEnterprisesEnterprises;
      "api::feature-category.feature-category": ApiFeatureCategoryFeatureCategory;
      "api::form-leads.form-leads": ApiFormLeadsFormLeads;
      "api::forms.forms": ApiFormsForms;
      "api::get-started.get-started": ApiGetStartedGetStarted;
      "api::global-blocks.global-blocks": ApiGlobalBlocksGlobalBlocks;
      "api::global-components.global-components": ApiGlobalComponentsGlobalComponents;
      "api::global-promo.global-promo": ApiGlobalPromoGlobalPromo;
      "api::global.global": ApiGlobalGlobal;
      "api::hipaa-compliant-texting-dentist.hipaa-compliant-texting-dentist": ApiHipaaCompliantTextingDentistHipaaCompliantTextingDentist;
      "api::homepage.homepage": ApiHomepageHomepage;
      "api::instant-dental-office-messagings.instant-dental-office-messagings": ApiInstantDentalOfficeMessagingsInstantDentalOfficeMessagings;
      "api::insurance-verifications.insurance-verifications": ApiInsuranceVerificationsInsuranceVerifications;
      "api::integration.integration": ApiIntegrationIntegration;
      "api::lead-source-mappings.lead-source-mappings": ApiLeadSourceMappingsLeadSourceMappings;
      "api::local-rank-check.local-rank-check": ApiLocalRankCheckLocalRankCheck;
      "api::menu-categorie.menu-categorie": ApiMenuCategorieMenuCategorie;
      "api::menu-item.menu-item": ApiMenuItemMenuItem;
      "api::online-dental-patient-form.online-dental-patient-form": ApiOnlineDentalPatientFormOnlineDentalPatientForm;
      "api::optometries.optometries": ApiOptometriesOptometries;
      "api::podcast.podcast": ApiPodcastPodcast;
      "api::pricing.pricing": ApiPricingPricing;
      "api::react-page.react-page": ApiReactPageReactPage;
      "api::redirect.redirect": ApiRedirectRedirect;
      "api::referral-program-dental-practice.referral-program-dental-practice": ApiReferralProgramDentalPracticeReferralProgramDentalPractice;
      "api::schedule-a-demo-forms.schedule-a-demo-forms": ApiScheduleADemoFormsScheduleADemoForms;
      "api::side-popup-promos.side-popup-promos": ApiSidePopupPromosSidePopupPromos;
      "api::sign-up-form.sign-up-form": ApiSignUpFormSignUpForm;
      "api::streamline-operation.streamline-operation": ApiStreamlineOperationStreamlineOperation;
      "api::task.task": ApiTaskTask;
      "api::test-page-other.test-page-other": ApiTestPageOtherTestPageOther;
      "api::test-page-third.test-page-third": ApiTestPageThirdTestPageThird;
      "api::test-page.test-page": ApiTestPageTestPage;
      "api::treatment-plans.treatment-plans": ApiTreatmentPlansTreatmentPlans;
      "api::webinar.webinar": ApiWebinarWebinar;
      "api::welcome-to-the-new-adits.welcome-to-the-new-adits": ApiWelcomeToTheNewAditsWelcomeToTheNewAdits;
      "plugin::content-releases.release": PluginContentReleasesRelease;
      "plugin::content-releases.release-action": PluginContentReleasesReleaseAction;
      "plugin::i18n.locale": PluginI18NLocale;
      "plugin::page-builder.editor": PluginPageBuilderEditor;
      "plugin::page-builder.template": PluginPageBuilderTemplate;
      "plugin::review-workflows.workflow": PluginReviewWorkflowsWorkflow;
      "plugin::review-workflows.workflow-stage": PluginReviewWorkflowsWorkflowStage;
      "plugin::upload.file": PluginUploadFile;
      "plugin::upload.folder": PluginUploadFolder;
      "plugin::users-permissions.permission": PluginUsersPermissionsPermission;
      "plugin::users-permissions.role": PluginUsersPermissionsRole;
      "plugin::users-permissions.user": PluginUsersPermissionsUser;
    }
  }
}
