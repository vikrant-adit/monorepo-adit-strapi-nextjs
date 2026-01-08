// components/Hero.tsx
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#E4F7FF]">
      {/* top inner rounded container */}
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 md:pt-14">
        <div className="relative overflow-hidden rounded-[32px] bg-white">
          <div className="flex flex-col gap-10 px-6 py-10 md:flex-row md:px-10 lg:px-14">
            {/* LEFT: text */}
            <div className="flex-1">
              {/* rating badges */}
              <div className="mb-6 flex flex-wrap gap-3">
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                  <span className="text-[10px] uppercase tracking-wide text-slate-500">
                    Software Advice
                  </span>
                  <span className="text-[11px] text-[#FFA500]">★★★★★</span>
                  <span className="text-[11px] text-slate-500">4.6</span>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                  <span className="text-[10px] uppercase tracking-wide text-slate-500">
                    G2
                  </span>
                  <span className="text-[11px] text-[#FFA500]">★★★★★</span>
                  <span className="text-[11px] text-slate-500">4.8</span>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                  <span className="text-[10px] uppercase tracking-wide text-slate-500">
                    Capterra
                  </span>
                  <span className="text-[11px] text-[#FFA500]">★★★★★</span>
                  <span className="text-[11px] text-slate-500">4.6</span>
                </div>
              </div>

              {/* heading */}
              <h1 className="text-[2.2rem] font-extrabold leading-tight text-slate-900 md:text-[2.6rem]">
                The all‑in‑one, AI‑powered
                <br />
                <span className="text-[#005C92]">Optometry Software</span>
              </h1>

              {/* sub text */}
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
                Adit is the only software solution that integrates{" "}
                <span className="text-[#0099D6] font-semibold">
                  VoIP, texts, emails, digital forms, online scheduling,
                  analytics, reviews, payments
                </span>{" "}
                and more, all in one place!
              </p>

              {/* CTA */}
              <div className="mt-7">
              
                  <Link href="/schedule-a-demo"  className="btn-primary">
                    Schedule a Demo
                  </Link>
                 
                
              </div>
            </div>

            {/* RIGHT: main hero image placeholder */}
            <div className="flex-1">
              <div className="relative mx-auto max-w-md">
                {/* replace /hero-ui.png with your exported image */}
                <Image
                  src="http://localhost:1337/uploads/optometry_software_bannerimg_v2_dc171885b9.png"
                  alt="Optometry dashboard and phone system"
                  width={640}
                  height={420}
                  className="h-auto w-full"
                  priority
                  unoptimized
                />
              </div>
            </div>
          </div>

          {/* bottom stats strip (inside white card) */}
          <div className="border-t border-slate-100 bg-[#00A9E6] px-6 py-6 text-center text-white md:px-10">
            <div className="mx-auto grid max-w-4xl grid-cols-2 gap-y-6 gap-x-8 text-sm md:grid-cols-5">
              <StatBlock number="5K+" label="Practices choose Adit" />
              <StatBlock number="30K+" label="Active users on Adit" />
              <StatBlock number="2.4M+" label="Calls handled every month" />
              <StatBlock
                number="200K+"
                label="Confirmed appointments every month"
              />
              <StatBlock
                number="15K+"
                label="Appointments scheduled online every month"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type StatProps = {
  number: string;
  label: string;
};

function StatBlock({ number, label }: StatProps) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-3xl font-extrabold leading-none">{number}</div>
      <div className="mt-2 h-[1px] w-16 bg-white/60" />
      <p className="mt-2 text-[11px] leading-snug text-white/90">{label}</p>
    </div>
  );
}
