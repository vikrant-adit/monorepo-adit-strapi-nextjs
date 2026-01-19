'use client'

/* ---------------------------------------------
 * CORE TYPES
 * --------------------------------------------- */
import { Config } from "@wecre8websites/strapi-page-builder-react";
import IntegrationBlockConfig from "./IntegrationsTab/config";
import { IntegrationBlockProps } from "./IntegrationsTab/component.client";
/* ---------------------------------------------
 * BASIC / COMMON BLOCKS
 * --------------------------------------------- */
import { HeadingBlockProps } from "./HeaderBlock/component.client";
import { HeadingBlockConfig } from "./HeaderBlock/config";

import { ParagraphBlockProps } from "./ParagraphBlock/component.client";
import { ParagraphBlockConfig } from "./ParagraphBlock/config";

import { ImageBlockProps } from "./ImageBlock/component.client";
import { ImageBlockConfig } from "./ImageBlock/config";

import { RichHtmlProps } from "./RIchHtml/component.client";
import RichHtmlConfig from "./RIchHtml/connfig";

import { ButtonProps } from "./Button/componet.client";
import ButtonConfig from "./Button/config";

import { DividerProps } from "./Divider/component.client";
import { DividerConfig } from "./Divider/config";
import FormBlockConfig from "./FormBlock/config";
import {FormBlockProps} from "./FormBlock/component.client";
/* ---------------------------------------------
 * HERO + MARKETING BLOCKS
 * --------------------------------------------- */
import { TypedHeroProps } from "./Hero/component.client";
import TypedHeroConfig from "./Hero/config";

import { GlobalPromoProps } from "./GlobalPromo/component.client";
import GlobalPromoConfig from "./GlobalPromo/config";

import LogoCarouselConfig from "./LogoCarousel/config";
import { LogoCarouselProps } from "./LogoCarousel/ccomponent.client";
/* ---------------------------------------------
 * TESTIMONIALS
 * --------------------------------------------- */
import { TestimonialGridProps } from "./TestimonialGrid/component";
import { TestimonialGridConfig } from "./TestimonialGrid/config";

import { TestimonialItemProps } from "./TestimonialItem/component";
import { TestimonialItemConfig } from "./TestimonialItem/config";

/* ---------------------------------------------
 * REVIEW SYSTEM
 * --------------------------------------------- */
import { ReviewCardProps } from "./ReviewCard/component.client";
import ReviewCardConfig from "./ReviewCard/config";

import { ReviewContainerProps } from "./ReviewContainer/component.client";
import ReviewContainerConfig from "./ReviewContainer/config";

/* ---------------------------------------------
 * PRODUCT SUITE BLOCKS
 * --------------------------------------------- */
import { FeatureHeroProps } from "./ProductSuite/FeatureHero/component.client";
import FeatureHeroConfig from "./ProductSuite/FeatureHero/config";

import { FeatureSplitProps } from "./ProductSuite/FeatureContent/component.client";
import FeatureSplitConfig from "./ProductSuite/FeatureContent/config";

import { FeatureVideoProps } from "./ProductSuite/FeatureVideo/component.client";
import FeatureVideoConfig from "./ProductSuite/FeatureVideo/config";

/* ---------------------------------------------
 * SUPPORTING BLOCKS (CARDS, STATS, ETC)
 * --------------------------------------------- */
import { StatsProps } from "./Stats/component.client";
import StatsConfig from "./Stats/config";

import { CardProps } from "./CardsBlock/component.client";
import CardConfig from "./CardsBlock/config";

import { CardsContainerProps } from "./CardsContainer/compoent.client";
import CardsContainerConfig from "./CardsContainer/config";

import { SelectableCardsProps } from "./SelectableCard/component.client";
import SelectableCardsConfig from "./SelectableCard/config";

/* ---------------------------------------------
 * PROFILE + TEAM
 * --------------------------------------------- */
import { TeamCarouselProps } from "./ProfileCard/component.client";
import ProfileCardConfig from "./ProfileCard/config";

/* ---------------------------------------------
 * NAVIGATION
 * --------------------------------------------- */
import { MenuNavProps } from "./MenuNav/component.client";
import MenuNavConfig from "./MenuNav/config";

/* ---------------------------------------------
 * MISC BLOCKS
 * --------------------------------------------- */
import { DropzoneProps } from "./Dropzone/component.client";
import DropzoneConfig from "./Dropzone/config";

import { InsuranceProps } from "./InsuranceVerificationHero/component.config";
import InsuranceVerificationConfig from "./InsuranceVerificationHero/config";

/* ---------------------------------------------
 * ROOT WRAPPER
 * --------------------------------------------- */
import { RootProps } from "./Root/component";
import { RootConfig } from "./Root/config";

import { FooterProps } from "./FooterBlock/component.client";
import {FooterConfig} from "./FooterBlock/config";

import SectionConfig from "./Section/config";
import { SectionProps } from "./Section/component.client";

import { TextAreaBlockProps } from "./TextAreaBlock/component.client";
import { TextAreaBlockConfig } from "./TextAreaBlock/config";

import ImageCarouselConfig from "./ImageCarousel/config";
import { ImageCarouselProps } from "./ImageCarousel/component.client";

import FormCheckboxConfig from "./FormCheckboxBlock/config";
import { FormCheckboxProps } from "./FormCheckboxBlock/component.client";

import SupportFeaturesConfig from "./ImageCardDetailedCaraousal/config";
import { SupportFeaturesProps } from "./ImageCardDetailedCaraousal/component.client";

import { CarouselProps } from "./CaraouselsForProfiles/component.client";
import CarouselConfig from "./CaraouselsForProfiles/config";

import AditSliderConfig from "./SliderTextComponents/config";
import { AditSliderProps } from "./SliderTextComponents/component.client";

import ReviewsWidgetConfig from "./ReveiwBlocks/config";
import { ReviewsWidgetProps } from "./ReveiwBlocks/component.client";

import VideoBlockConfig from "./VideoBlock/config";
import { VideoBlockProps } from "./VideoBlock/component.client";

import { AllStepsSectionProps } from "./CaraouselImagesSlides/component.client";
import  AllStepsSectionConfig  from "./CaraouselImagesSlides/config";


import { CaseStudyHighlightListConfig } from "./CaseStudyHighlight/config";
import { CaseStudyHighlightListProps } from "./CaseStudyHighlight/component.client";


import DoctorTestimonialsConfig from "./DoctorTestimonials/config";
import { DoctorTestimonialsProps } from "./DoctorTestimonials/component.client";


import CaseStudySliderConfig from "./SuccessStoriesSlider/config";
import { CaseStudySliderProps } from "./SuccessStoriesSlider/component.client";

import NewFormBlockConfig from "./NewFormBlock/config";
import { NewFormBlockProps } from "./NewFormBlock/component.client";
// import FormBlockConfig from "./NewFormBlock/config";
// import {FormBlockProps} from "./NewFormBlock/component.client";
/* =============================================
 * PAGE BUILDER BLOCK TYPE DEFINITIONS
 * ============================================= */
type PageBuilderBlocks = {
  Button: ButtonProps,
  Card: CardProps,
  CardsContainer: CardsContainerProps,
  Divider: DividerProps,
  Dropzone: DropzoneProps,
  FeatureHero: FeatureHeroProps,
  FeatureSplit: FeatureSplitProps,
  FeatureVideo: FeatureVideoProps,
  Footer: FooterProps,
  GlobalPromo: GlobalPromoProps,
  HeadingBlock: HeadingBlockProps,
  Hero: TypedHeroProps,
  ImageBlock: ImageBlockProps,
  InsuranceVerificationHero: InsuranceProps,
  MenuNav: MenuNavProps,
  ParagraphBlock: ParagraphBlockProps,
  ProfileCard: TeamCarouselProps,
  ReviewCard: ReviewCardProps,
  ReviewContainer: ReviewContainerProps,
  RichHtml: RichHtmlProps,
  Section: SectionProps,
  SelectableCards: SelectableCardsProps,
  Stats: StatsProps,
  TestimonialGrid: TestimonialGridProps,
  TestimonialItem: TestimonialItemProps,
  FormBlock: FormBlockProps,
  TextAreaBlock: TextAreaBlockProps,
  FormCheckbox: FormCheckboxProps,
  // ImageCarousel: ImageCarouselProps,
  IntegrationBlock: IntegrationBlockProps,
  LogoCarousel: LogoCarouselProps,
  SupportFeatures: SupportFeaturesProps,
  Carousel: CarouselProps,
  AditSlider: AditSliderProps,
  ReviewsWidget: ReviewsWidgetProps,
  VideoBlock: VideoBlockProps,
  AllStepsSection: AllStepsSectionProps,
  CaseStudyHighlight: CaseStudyHighlightListProps,
  DoctorTestimonials: DoctorTestimonialsProps,
  CaseStudySlider: CaseStudySliderProps,
  NewFormBlock: NewFormBlockProps,

}

/* =============================================
 * CONFIG (MAIN REGISTRY)
 * ============================================= */
export const config : Config<
  PageBuilderBlocks,
  RootProps,
  "Heros" | "Cards" | "Integration" | "Testimonials" | "Navigation" | "Fields" | "Marketing" | "ProductSuite"
> = ({
  
  /* ---------------------------------------------
   * COMPONENT REGISTRY
   * --------------------------------------------- */
  components: {
    Button: ButtonConfig,
    Card: CardConfig,
    CardsContainer: CardsContainerConfig,
    Divider: DividerConfig,
    Dropzone: DropzoneConfig,
    FeatureHero: FeatureHeroConfig,
    FeatureSplit: FeatureSplitConfig,
    FeatureVideo: FeatureVideoConfig,
    Footer: FooterConfig,
    GlobalPromo: GlobalPromoConfig,
    HeadingBlock: HeadingBlockConfig,
    Hero: TypedHeroConfig,
    ImageBlock: ImageBlockConfig,
    InsuranceVerificationHero: InsuranceVerificationConfig,
    MenuNav: MenuNavConfig,
    ParagraphBlock: ParagraphBlockConfig,
    ProfileCard: ProfileCardConfig,
    ReviewCard: ReviewCardConfig,
    ReviewContainer: ReviewContainerConfig,
    RichHtml: RichHtmlConfig,
    Section: SectionConfig,
    SelectableCards: SelectableCardsConfig,
    Stats: StatsConfig,
    TestimonialGrid: TestimonialGridConfig,
    TestimonialItem: TestimonialItemConfig,
    FormBlock: FormBlockConfig,
    TextAreaBlock: TextAreaBlockConfig,
    FormCheckbox: FormCheckboxConfig,
    // ImageCarousel: ImageCarouselConfig,
    IntegrationBlock: IntegrationBlockConfig,
    LogoCarousel: LogoCarouselConfig,
    SupportFeatures: SupportFeaturesConfig,
    Carousel: CarouselConfig,
    AditSlider: AditSliderConfig,
    ReviewsWidget: ReviewsWidgetConfig,
    VideoBlock: VideoBlockConfig, 
    AllStepsSection: AllStepsSectionConfig,
    CaseStudyHighlight: CaseStudyHighlightListConfig,
    DoctorTestimonials: DoctorTestimonialsConfig,
    CaseStudySlider: CaseStudySliderConfig,
    NewFormBlock: NewFormBlockConfig,
    
  },

  /* ---------------------------------------------
   * CATEGORY GROUPS (Left Sidebar in Page Builder)
   * --------------------------------------------- */
  categories: {
    Heros: {
      title: "Hero Sections",
      components: ["Hero", "FeatureHero"]
    },
  Fields: {
      title: "Content Fields",
      components: [
        "HeadingBlock",
        "ParagraphBlock",
        "ImageBlock",
        "VideoBlock",
        "RichHtml",
        "Divider",
        "Button",
        "FormBlock",
        "TextAreaBlock",
        "FormCheckbox",
        // "ImageCarousel",
        "SupportFeatures",
        "LogoCarousel"
      ]
    },

    Marketing: {
      title: "Marketing Blocks",
      components: ["GlobalPromo", "FeatureSplit", "FeatureVideo", "Stats", "AditSlider"]
    },

    Testimonials: {
      title: "Testimonials & Reviews",
      components: ["TestimonialGrid", "ReviewCard", "ReviewContainer", "TestimonialItem", "Carousel", "ReviewsWidget"]
    },

    ProductSuite: {
      title: "Product Suite",
      components: ["FeatureSplit", "FeatureHero", "FeatureVideo", "InsuranceVerificationHero"]
    },

  
    Navigation: {
      title: "Navigation & Layout",
      components: ["Footer", "MenuNav", "Section"]
    },

    Cards: {
      title: "Cards & Profiles",
      components: ["CaseStudySlider","Card", "CardsContainer", "SelectableCards", "ProfileCard", "Dropzone"]
    },

    Integration: {
      title: "Integrations",
      components: ["IntegrationBlock", "AllStepsSection","CaseStudyHighlight"]
    }
  },

  /* ---------------------------------------------
   * ROOT WRAPPER
   * --------------------------------------------- */
  root: RootConfig
})

export default config;
