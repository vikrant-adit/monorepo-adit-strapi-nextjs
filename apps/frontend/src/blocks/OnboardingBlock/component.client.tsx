'use client';

import Image from 'next/image';

export type OnboardingPhase = {
  phase: number;
  title: string;
  duration: string;
  steps: OnboardingStep[];
};

export type OnboardingStep = {
  number: number;
  title: string;
  icon: string;
  iconAlt: string;
  bulletPoints: string[];
  time: string;
};

export type OnboardingBlockProps = {
  heading?: string;
  phases?: OnboardingPhase[];
  backgroundColor?: string;
};

function PhaseStepComponent(step: OnboardingStep) {
  return (
    <div>
      <div className="flex items-start gap-4">
        {step.icon && (
          <div className="flex-shrink-0">
            <Image
              src={step.icon}
              alt={step.iconAlt}
              width={48}
              height={48}
              className="h-12 w-12"
              unoptimized
            />
          </div>
        )}
        <div className="flex-1">
          <h4 className="font-semibold text-[#032B4B]">{step.title}</h4>
          <ul className="mt-2 space-y-1 text-sm text-[#506272]">
            {step.bulletPoints.map((point, idx) => (
              <li key={idx} className="flex">
                <span className="mr-2">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs font-semibold text-[#00A6E8]">{step.time}</p>
        </div>
      </div>
    </div>
  );
}

export default function OnboardingBlock(props: OnboardingBlockProps) {
  const heading = props.heading ?? 'Our Onboarding Process';
  const bgClass = props.backgroundColor ?? 'bg-white';

  const defaultPhases: OnboardingPhase[] = [
    {
      phase: 1,
      title: 'Core System Setup',
      duration: '1–2 weeks',
      steps: [
        {
          number: 1,
          title: 'Step 1',
          icon: 'http://localhost:1337/uploads/placeholder.png',
          iconAlt: 'Icon',
          bulletPoints: ['Action item 1', 'Action item 2'],
          time: '2.5 hours',
        },
      ],
    },
  ];

  const phases = props.phases?.length ? props.phases : defaultPhases;

  return (
    <section className={`${bgClass} py-14 md:py-18`}>
      <div className="mx-auto max-w-6xl px-4">
        {/* Heading */}
        <div className="mb-12">
          <h2 className="text-[2rem] font-extrabold leading-tight text-[#032B4B] md:text-[2.2rem]">
            {heading}
          </h2>
        </div>

        {/* Phases */}
        <div className="space-y-6">
          {phases.map((phase) => (
            <div
              key={`phase-${phase.phase}`}
              className="rounded-[22px] border border-[#CFE7F6] bg-white px-6 pb-6 pt-5 shadow-[0_12px_30px_rgba(0,55,90,0.08)]"
            >
              {/* Phase header */}
              <div className="border-b border-[#E3EFF7] pb-4 text-center">
                <h3 className="text-[20px] font-extrabold leading-snug text-[#032B4B]">
                  Phase {phase.phase}:<br />
                  {phase.title}
                </h3>
                <p className="mt-2 text-[14px] font-semibold text-[#00A6E8]">
                  {phase.duration}
                </p>
              </div>

              {/* Steps */}
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {phase.steps.map((step) => (
                  <PhaseStepComponent key={`step-${step.number}`} {...step} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
