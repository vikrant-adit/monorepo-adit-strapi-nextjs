// components/ResultsWithAdit.tsx
import Image from "next/image";

type Stat = {
  value: string;
  label: string;
  subLabel?: string;
};

type CaseCardProps = {
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  stats: Stat[];
};

function CaseCard({ imageSrc, imageAlt, title, subtitle, stats }: CaseCardProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_18px_40px_rgba(0,35,69,0.07)]">
      {/* image */}
      <div className="relative h-56 w-full md:h-64">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* content */}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-4 md:px-7 md:pb-7 md:pt-5">
        {/* title */}
        <p className="text-[15px] leading-snug text-[#011C32]">
          <span className="font-semibold">Gee Eye Care&apos;s</span> 20x review growth after switching
          from Weave to Adit
        </p>

        {/* stats row */}
        <div className="mt-5 grid grid-cols-3 gap-3 text-center text-sm text-[#011C32]">
          {stats.map((s) => (
            <div
              key={s.label + s.value}
              className="rounded-[18px] border border-[#E1EDF7] bg-[#F4FBFF] px-2 py-3"
            >
              <div className="text-xl font-extrabold tracking-tight">
                {s.value}
              </div>
              <div className="mt-1 h-[1px] w-10 mx-auto bg-[#CBD8EA]" />
              <p className="mt-1 text-[11px] leading-tight text-[#4A5A6B]">
                {s.label}
                {s.subLabel && (
                  <>
                    <br />
                    {s.subLabel}
                  </>
                )}
              </p>
            </div>
          ))}
        </div>

        {/* button */}
        <div className="mt-6">
          <button className="w-full rounded-full bg-[#FF8A1E] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#ff7a00]">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ResultsWithAdit() {
  return (
    <section className="bg-[#F4FBFF] py-14 md:py-18">
      <div className="mx-auto max-w-6xl px-4">
        {/* heading */}
        <h2 className="text-center text-[2rem] font-extrabold leading-tight text-[#032B4B] md:text-[2.2rem]">
          Eye‑Opening Results With Adit
        </h2>

        {/* cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <CaseCard
            imageSrc="http://localhost:1337/uploads/gee_eye_care_case_study_crystalpm_thumbnail_1661de587c.png" // export from design into /public
            imageAlt="Gee Eye Care team"
            title="Gee Eye Care's 20x review growth after switching from Weave to Adit"
            subtitle=""
            stats={[
              { value: "20X", label: "Boost in", subLabel: "online reviews" },
              { value: "4+", label: "Systems", subLabel: "replaced" },
              { value: "90%", label: "Reduction in", subLabel: "voicemail volume" },
            ]}
          />
          <CaseCard
            imageSrc="http://localhost:1337/uploads/vision_source_magnolia_case_study_crystalpm_thumbnail_bcd745bd77.png"
            imageAlt="Vision Source Magnolia team"
            title="How one Adit texting feature drove 30% revenue growth for Vision Source Magnolia"
            subtitle=""
            stats={[
              { value: "3X", label: "Increase in", subLabel: "review volume" },
              { value: "30%", label: "Contact lens", subLabel: "sales boost" },
              { value: "Up to 25", label: "min/day", subLabel: "Staff time saved" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
