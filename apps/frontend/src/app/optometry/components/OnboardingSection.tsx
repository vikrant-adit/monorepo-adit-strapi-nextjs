// components/OnboardingSection.tsx
import Image from "next/image";
import Link from "next/link";



export default function OnboardingSection() {
  return (
    <section className="py-14 md:py-18">
    
      {/* phases row */}
     <div className="mx-auto mt-10 max-w-6xl px-4">
  <div className="">
    {/* Phase 1 card */}
    <div className="rounded-[22px] border border-[#CFE7F6] bg-white px-6 pb-6 pt-5 shadow-[0_12px_30px_rgba(0,55,90,0.08)]">
      <div className="border-b border-[#E3EFF7] pb-4 text-center">
        <h3 className="text-[20px] font-extrabold leading-snug text-[#032B4B]">
          Phase 1:
          <br />
          Core System Setup
        </h3>
        <p className="mt-2 text-[14px] font-semibold text-[#00A6E8]">
          1–2 weeks
        </p>
      </div>

      {/* 3 blue steps */}
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <PhaseStep
          number={1}
          title="Kickoff and Connect Phones"
          icon="http://localhost:1337/uploads/kickoff_connect_phones_9216945219.png"
          iconAlt="Phones icon"
          bulletPoints={[
            "Establish an onboarding timeline.",
            "Discuss your practice preferences, challenges, and goals.",
            "Plug and play installation of your Adit phones (if ordered).",
            "Transfer phone numbers from your current carrier to Adit (if porting).",
            "ZERO communication downtime—you will still be able to receive calls.",
          ]}
          time="2.5 hours"
        />
        <PhaseStep
          number={2}
          title="Configuration and Admin Training"
          icon="http://localhost:1337/uploads/step3_configuration_622d65c233.png"
          iconAlt="Configuration icon"
          bulletPoints={[
            "Configure and customize the Adit application.",
            "Edit patient form templates to create custom forms.",
            "Learn how to set up preferences and make future changes.",
            "Learn where to find help resources and assistance when needed.",
          ]}
          time="1.5 hours"
        />
        <PhaseStep
          number={3}
          title="Staff Training"
          icon="http://localhost:1337/uploads/step4_training_a3baeb5131.png"
          iconAlt="Staff training icon"
          bulletPoints={[
            "Learn how to use Adit essentials in your team’s day‑to‑day workflow.",
            "Includes Engage, Pozative, Patient Forms, eFax, & Voice.",
            "Recording provided for training additional staff and new hires.",
          ]}
          time="1 hour"
        />
      </div>
    </div>

    {/* Phase 2 card */}
    <div className="rounded-[22px] border border-[#CFE7F6] bg-white px-6 pb-6 pt-5 shadow-[0_12px_30px_rgba(0,55,90,0.08)]">
      <div className="border-b border-[#E3EFF7] pb-4 text-center">
        <h3 className="text-[20px] font-extrabold leading-snug text-[#032B4B]">
          Phase 2:
          <br />
          Adoption
        </h3>
        <p className="mt-2 text-[14px] font-semibold text-[#00A6E8]">
          4–6 weeks
        </p>
      </div>

      <div className="mt-4 flex h-full flex-col rounded-[18px] bg-[#E9F7FF] pb-3 pt-4">
        <div className="relative">
          <div className="flex items-center">
            {/* full‑width green header bar */}
            <div className="h-24 w-full rounded-t-[18px] bg-[#24C582]" />
          </div>

          {/* centered circular icon */}
          <div className="pointer-events-none absolute inset-x-0 top-5 flex justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-[6px] border-[#E7F7FF] bg-white shadow-[0_10px_24px_rgba(0,60,110,0.3)]">
              <Image
                src="http://localhost:1337/uploads/module_training_dashboard_new_f28ee06fd0.png"
                alt="Module training"
                width={64}
                height={64}
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        </div>

        {/* content */}
        <div className="mt-16 px-4">
          <h4 className="text-[13px] font-bold text-[#032B4B]">
            Module Training
          </h4>
          <ul className="mt-2 space-y-1 text-[11px] leading-snug text-[#4C6070]">
            {[
              "Practice Analytics",
              "Adit Pay",
              "Online Scheduling",
              "Mass texting",
              "Email Campaigns",
              "and more!",
            ].map((item) => (
              <li key={item} className="flex gap-1">
                <span className="mt-[3px] h-1 w-1 flex-shrink-0 rounded-full bg-[#FF9A1E]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* time row */}
        <div className="mt-auto flex items-center gap-1 px-4 pt-3 text-[11px] text-[#7C8A99]">
          <span>⏱</span>
          1 hour/module + 20 min check‑in calls
        </div>
      </div>
    </div>
  </div>
</div>


      {/* bottom CTA */}
      <div className="mt-10 text-center">
       <Link href="/schedule-a-demo" className="rounded-full bg-[#FF8A1E] px-8 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#ff7a00]">
          Schedule A Demo
        </Link>
      </div>
    </section>
  );
}

// ---- types & data ----
type PhaseStepProps = {
  number: number;
  title: string;
  bulletPoints: string[];
  time: string;
  icon: string; // image path
  iconAlt: string;
};

function PhaseStep({
  number,
  title,
  bulletPoints,
  time,
  icon,
  iconAlt,
}: PhaseStepProps) {
  return (
    <div className="flex h-full flex-col rounded-[18px]  pb-3 pt-4">
      {/* number + blue header with circular icon */}
      <div className="relative">
        <div className="flex items-center">
          {/* number pill overlapping header */}
          <div className="z-10 ml-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0079B5] text-[15px] font-bold text-white shadow-[0_6px_10px_rgba(0,60,110,0.4)]">
            {number}
          </div>
          {/* blue header bar */}
          <div className="ml-[-1.2rem] h-24 flex-1 rounded-t-[18px] bg-[#00A6E8]" />
        </div>

        {/* centered circular icon */}
        <div className="pointer-events-none absolute inset-x-0 top-5 flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-[6px] border-[#E7F7FF] bg-white shadow-[0_10px_24px_rgba(0,60,110,0.3)]">
            <Image
              src={icon}
              alt={iconAlt}
              width={64}
              height={64}
              className="object-contain"
              unoptimized
            />
          </div>
        </div>
      </div>

      {/* content */}
      <div className="mt-16 px-4">
        <h4 className="text-[13px] font-bold text-[#032B4B]">{title}</h4>
        <ul className="mt-2 space-y-1 text-[11px] leading-snug text-[#4C6070]">
          {bulletPoints.map((b) => (
            <li key={b} className="flex gap-1">
              <span className="mt-[3px] h-1 w-1 flex-shrink-0 rounded-full bg-[#FF9A1E]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* time row */}
      <div className="mt-auto flex items-center gap-1 px-4 pt-3 text-[11px] text-[#7C8A99]">
        <span>⏱</span>
        {time}
      </div>
    </div>
  );
}
