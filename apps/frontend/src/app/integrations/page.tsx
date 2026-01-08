'use client';
import heroImage from "../../assets/seamless-integrations-for-your-practice.png";
import bgSeamless from "../../assets/the-best-all-in-one-software-now-in-chiropractic-bgimg.png";
import Integration from "@/components/home/Integration";
import aditIntegration from '../../assets/integrations/what-can-you-do-with-adit-integrations-new.svg'
import Image from "next/image";
const Integrations=()=> {
  return (
    <main className="bg-white" aria-label="Integrations page main">
      <section
        className="max-w-full mx-auto px-8 py-16 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgSeamless})` }}
        aria-label="Integrations hero section"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left content: heading + copy + CTA */}
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight" aria-label="Seamless Integrations heading">
              Seamless Integrations
              <br />
              for Your Practice
            </h1>

            <p className="mt-6 text-lg text-slate-600 max-w-xl">
              Our platform integrates effortlessly with most PMS, ensuring a
              smooth, efficient workflow without the headaches of complex setups
              or disconnected tools.
            </p>

            <div className="mt-8">
              <a
                href="#"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-full px-6 py-3 shadow-md"
                aria-label="Get Started Now"
                role="button"
              >
                Get Started Now
              </a>
            </div>
          </div>

          {/* Right content: illustration/image */}
          <div className="flex justify-center md:justify-end" aria-label="Integrations illustration container">
            <Image
              src={heroImage}
              alt="Integrations illustration"
              loading="lazy"
              width={600}
              height={600}
              className="w-full max-w-lg object-contain rounded-lg shadow-lg"
              aria-label="Integrations illustration image"
            />
          </div>
        </div>
      </section>
      <section className="flex flex-col items-center text-center max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold">Adit Integrations: All Your Tools in One Place</h1>
        <p className="mt-6 text-lg">Adit has developed custom, direct integrations with each of the below EHRs/PMS, bypassing third-party developer programs. This approach eliminates additional vendor-imposed fees, keeping costs lower for our customers. Moreover, third-party programs often come with restrictions that limit functionality. </p>
        <p className="mt-6 text-lg">By avoiding these constraints, we deliver enhanced capabilities that wouldn’t be possible within those frameworks. Many DSOs already leverage our integrations successfully, and with a 99.9% uptime guarantee, we ensure a seamless experience for your practice.</ p>
      </section>
      <Integration/>
      <section className="flex flex-col items-center text-center max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold">What Can You Do with Adit Integrations?</h1>
        <p className="mt-6 text-lg">By developing our own integrations, we are able to offer enhanced features and deeper functionality, including:</p>
        <Image src={aditIntegration} alt="What Can You Do with Adit Integrations?" width={700} height={700} loading="lazy" />
      </section>
      <section className="flex flex-col items-center text-center max-w-full mx-auto px-10 py-16  bg-[#E8F7FE]">
          <h1 className="text-4xl font-bold">Getting Started with Adit Integrations</h1>
          <p className="mt-6 w-[60vw] text-lg">Integrating Adit with your existing practice management software is quick and easy. Our team provides hands-on support to ensure a seamless setup, so you can start benefiting from automation and efficiency right away.</p>
          <p className="mt-6 font-bold text-lg">Contact us today to learn how Adit can integrate with your PMS and transform your practice.</p>
          <span>
            <button className="btn-primary">Get Started Now</button>
          </span>
      </section>
    </main>
  );
};

export default Integrations;
