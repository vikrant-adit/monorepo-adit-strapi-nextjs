import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import MorningHuddleSection from "./components/MorningHuddle";
import ResultsWithAdit from "./components/ResultFromAdit";
import AllStepsSection from "./components/AllStepSection";
import OnboardingSection from "./components/OnboardingSection";
import AditMakeSwitch from "./components/AditMakeSwitch";
export default function Page() {
  return (
    <>
      <main className="flex-1">
        <Hero />
              <MorningHuddleSection />
    <ResultsWithAdit/>
    <AllStepsSection/>
    <AditMakeSwitch/>
    <OnboardingSection/>
        <section className="bg-[#e8f9ff] py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#08344a] leading-tight">
                  The Adit Story - “Heroes Rarely Do It Alone”
                </h1>
                <p className="mt-6 text-lg text-[#08344a]/80 max-w-2xl">
                  It all started more than a decade ago with the mission of solving
                  business problems for our doctors (humanity’s greatest heroes) so
                  that they can focus on care!
                  <span className="ml-1 text-orange-500 font-semibold">
                    Read more about Adit&apos;s Vision...
                  </span>
                </p>
              </div>

              <div className="flex justify-center md:justify-end">
                {/* Replace the src below with the correct image path in your public/assets */}
                <img
                  src="http://localhost:1337/uploads/the_adit_story_heroes_rarely_do_it_alone_179146a90e.png"
                  alt="Doctors illustration"
                  className="w-full max-w-[560px] h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>
        <Timeline />
      </main>
    </>
  );
}
