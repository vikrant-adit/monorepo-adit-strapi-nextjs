'use client';

import Image from 'next/image';

export type FeatureCard = {
  image: string;
  alt: string;
  caption: string;
};

export type FeatureStep = {
  step: number;
  tag: string;
  title: string;
  cards: FeatureCard[];
};

export type AllStepsBlockProps = {
  steps?: FeatureStep[];
  backgroundColor?: string;
};

export default function AllStepsBlock(props: AllStepsBlockProps) {
  const bgClass = props.backgroundColor ?? 'bg-white';

  const defaultSteps: FeatureStep[] = [
    {
      step: 1,
      tag: 'Feature Tag',
      title: 'Feature Title',
      cards: [
        {
          image: 'http://localhost:1337/uploads/placeholder.png',
          alt: 'Feature image',
          caption: 'Feature description',
        },
      ],
    },
  ];

  const steps = props.steps?.length ? props.steps : defaultSteps;

  return (
    <section className={bgClass}>
      {steps.map((step) => (
        <section key={`step-${step.step}`} className="py-8 sm:py-12 md:py-16 lg:py-20 border-b border-gray-200 last:border-b-0">
          <div className="mx-auto max-w-6xl px-3 sm:px-4 md:px-6 lg:px-8">
            {/* Step header */}
            <div className="mb-6 md:mb-10">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#00A0D2]">
                {step.tag}
              </p>
              <h2 className="mt-2 text-xl sm:text-2xl md:text-3xl lg:text-[2.2rem] font-extrabold leading-tight text-[#032B4B]">
                {step.title}
              </h2>
            </div>

            {/* Feature cards grid */}
            <div className="grid gap-3 sm:gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {step.cards.map((card, idx) => (
                <div key={`card-${idx}`} className="flex flex-col">
                  <div className="relative aspect-video overflow-hidden rounded-[12px] bg-gray-100">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <p className="mt-2 sm:mt-3 md:mt-4 text-xs sm:text-sm md:text-base leading-relaxed text-[#465A6B]">
                    {card.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </section>
  );
}
