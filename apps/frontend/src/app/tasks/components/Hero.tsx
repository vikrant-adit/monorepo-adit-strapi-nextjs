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

              {/* heading */}
              <h1 className="text-[2.2rem] font-extrabold leading-tight text-slate-900 md:text-[2.6rem]">
                Keep your team aligned with Adit’s task management software
              </h1>

              {/* sub text */}
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
                Manage your entire workflow directly in Adit. Assign tasks, automate follow-ups, and connect every action to a patient or conversation. From daily to-dos to recurring workflows, Adit tasks ensures your team stays productive without juggling extra tools.
              </p>

              {/* CTA */}
              <div className="mt-7">
                <Link href="/schedule-a-demo"  className="btn-primary">
                    Schedule a Demo
                  </Link>
            </div>            </div>
            {/* RIGHT: main hero image placeholder */}
            <div className="flex-1">
              <div className="relative mx-auto max-w-md">
                {/* replace /hero-ui.png with your exported image */}
                <Image
                  src="http://localhost:1337/uploads/tasks_banner_img_v2_284ae46eae.png"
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


        </div>
      </div>
    </section>
  );
}



