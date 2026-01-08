// components/MorningHuddleSection.tsx
import Image from "next/image";
import Link from "next/link";

export default function MorningHuddleSection() {
  return (
    <section className="bg-[#E4F7FF] py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center">
        {/* Eyebrow */}
        <p className="text-sm font-semibold uppercase tracking-wide text-[#00A0D2]">
          Practice Analytics
        </p>

        {/* Heading */}
        <h2 className="mt-3 text-[1.9rem] font-extrabold leading-tight text-[#013552] md:text-[2.1rem]">
          Start Your Day With The Most Productive
          <br />
          15‑Minute Morning Huddle
        </h2>

        {/* Description */}
        <p className="mt-4 text-sm leading-relaxed text-[#384853] md:text-[15px]">
          Our dedicated onboarding experts will work at your pace to get your team and practice up to
          speed and fully integrated with{" "}
          <span className="font-semibold">Adit&apos;s all‑in‑one software.</span>
        </p>

        {/* Dashboard image */}
        <div className="mt-8 md:mt-10">
          <div className="inline-block overflow-hidden rounded-[10px] border border-[#E1E5EB] bg-white shadow-sm">
            {/* replace /morning-huddle-dashboard.png with your asset */}
            <Image
              src="http://localhost:1337/uploads/practice_analytics_video_ezgif_com_video_to_gif_converter_cc85c26835.gif"
              alt="Practice analytics morning huddle dashboard"
              width={760}
              height={520}
              className=""
              unoptimized
            />
          </div>
        </div>

        {/* CTA button */}
        <div className="mt-10 md:mt-12">
           <Link href="/schedule-a-demo"  className="btn-primary">
                    Schedule a Demo
                  </Link>
        </div>
      </div>
    </section>
  );
}
