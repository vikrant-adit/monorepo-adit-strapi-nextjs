/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import type { ComponentConfig } from '@wecre8websites/strapi-page-builder-react';
import OnboardingBlock, { OnboardingBlockProps } from './component.client';

export const OnboardingBlockConfig: Omit<
  ComponentConfig<OnboardingBlockProps, OnboardingBlockProps>,
  'type'
> = {
  label: 'Onboarding Block',

  fields: {
    heading: {
      type: 'text',
      label: 'Heading',
    },

    phases: {
      type: 'array',
      label: 'Onboarding Phases',
      arrayFields: {
        phase: {
          type: 'number',
          label: 'Phase Number',
        },

        title: {
          type: 'text',
          label: 'Phase Title',
        },

        duration: {
          type: 'text',
          label: 'Duration (e.g. "1–2 weeks")',
        },

        steps: {
          type: 'array',
          label: 'Phase Steps',
          arrayFields: {
            number: {
              type: 'number',
              label: 'Step Number',
            },

            title: {
              type: 'text',
              label: 'Step Title',
            },

            icon: {
              type: 'media',
              mediaType: 'image',
              label: 'Step Icon',
            },

            iconAlt: {
              type: 'text',
              label: 'Icon Alt Text',
            },

            bulletPoints: {
              type: 'array',
              label: 'Bullet Points',
              arrayFields: {
                value: {
                  type: 'textarea',
                  label: 'Bullet Point',
                },
              },
            },

            time: {
              type: 'text',
              label: 'Time Duration (e.g. "2.5 hours")',
            },
          },
        },
      },
    },

    backgroundColor: {
      type: 'text',
      label: 'Background Color (Tailwind class or hex/rgb)',
    },
  },

  defaultProps: {
    heading: 'Our Onboarding Process',
    phases: [
      {
        phase: 1,
        title: 'Core System Setup',
        duration: '1–2 weeks',
        steps: [
          {
            number: 1,
            title: 'Kickoff and Connect Phones',
            icon: 'http://localhost:1337/uploads/placeholder.png',
            iconAlt: 'Icon',
            bulletPoints: ['Action item 1', 'Action item 2'],
            time: '2.5 hours',
          },
        ],
      },
    ],
    backgroundColor: 'bg-white',
  },

  render: (data) => {
    const normalized: any = { ...data };

    // Handle icon media object conversion
    if (Array.isArray(normalized.phases)) {
      normalized.phases = normalized.phases.map((phase: any) => {
        const normalizedPhase = { ...phase };
        if (Array.isArray(normalizedPhase.steps)) {
          normalizedPhase.steps = normalizedPhase.steps.map((step: any) => {
            const normalizedStep = { ...step };
            if (
              normalizedStep.icon &&
              typeof normalizedStep.icon === 'object' &&
              'url' in normalizedStep.icon
            ) {
              normalizedStep.icon = normalizedStep.icon.url;
            }
            // Handle bulletPoints array conversion
            if (Array.isArray(normalizedStep.bulletPoints)) {
              normalizedStep.bulletPoints = normalizedStep.bulletPoints.map((bp: any) => {
                if (typeof bp === 'object' && 'value' in bp) {
                  return bp.value;
                }
                return bp;
              });
            }
            return normalizedStep;
          });
        }
        return normalizedPhase;
      });
    }

    return <OnboardingBlock {...(normalized as OnboardingBlockProps)} />;
  },
};

export default OnboardingBlockConfig;
