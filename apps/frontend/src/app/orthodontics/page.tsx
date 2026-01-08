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
        <ResultsWithAdit />
        <AllStepsSection />
        <AditMakeSwitch />
        <OnboardingSection />
      </main>
    </>
  );
}
