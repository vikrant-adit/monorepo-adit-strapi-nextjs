"use client";
import React from "react";
import joinUsImg from "../../assets/careers/career-join-us.png";
import mapImg from "../../assets/careers/adit-location-map-image.png";
import bgImg from "../../assets/careers/bg.png";
import Image from "next/image";
const Careers: React.FC = () => {
  return (
    <main className="bg-white" aria-label="Careers page main">
      <section
        className="max-w-7xl mx-auto px-6 py-16"
        aria-label="Careers hero section"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Text content */}
          <div className="max-w-2xl">
            <h1
              className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4"
              aria-label="We're hiring heading"
            >
              We&apos;re Hiring!
            </h1>

            <h2 className="text-lg font-semibold text-slate-700 mb-6">
              Ready to have a budding career in a growing industry? Join the
              Adit team!
            </h2>

            <p className="text-slate-700 mb-6">
              Your potential is limitless! Why not focus your energy on an
              industry that is seeing nothing but growth with unmitigated
              possibility?
            </p>

            <p className="text-slate-700 mb-6">
              Here at Adit, we value our team members and always strive to
              incorporate a spirit of camaraderie in every project we undertake.
              Voices are heard, and every opinion and suggestion is taken into
              account. With the internet marketing industry being what it is -
              the fresher and more diverse the material, the better a campaign
              will run.
            </p>

            <p className="text-slate-700 mb-6">
              We&apos;re looking for go-getting self-starters to help our
              company continue in our pursuit to give our clients the very best
              in internet marketing. So if you have a knack for writing,
              programming, or digital design, there&apos;s a spot on our team
              for you!
            </p>

            <p className="text-slate-700">
              Just email{" "}
              <a
                href="mailto:hr@adit.com"
                className="text-orange-500"
                aria-label="Email hr at adit"
              >
                hr@adit.com
              </a>{" "}
              with your resume and cover letter, and we&apos;ll take it from
              there.
            </p>
          </div>

          {/* Right: Illustration */}
          <div
            className="flex justify-center"
            aria-label="Careers illustration container"
          >
            <Image
              src={joinUsImg}
              alt="Join us illustration"
              loading="lazy"
              width={100}
              height={100}
              className="w-full max-w-md object-contain"
              aria-label="Careers illustration image"
            />
          </div>
        </div>
      </section>
      <section
        className="bg-[#F7FCFF] w-full before:content-[''] before:block before:h-1 before: bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImg})` }}
        aria-label="Careers map section"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Join Our Growing Team
          </h2>
          <p>
            The sun never sets on Adit. Our fully remote team and the clients
            they serve span the globe from North America to India.
          </p>
          <Image
            src={mapImg}
            loading="lazy"
            alt="Map image"
            className="w-full "
            unoptimized
          />
        </div>
      </section>
    </main>
  );
};

export default Careers;
