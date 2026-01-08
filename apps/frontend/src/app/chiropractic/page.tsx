import Hero from "./components/sectionFirstHero";
import SectionTwo from "./components/sectionTwo";
import SectionThree from "./components/sectionThree";
import SectionFour from "./components/sectionFour";
import SectionSix from "./components/sectionSix";
import SectionFive from "./components/sectionFive";
export default function Page() {
  return (
    <>
      <main className="flex-1">
        <Hero />        {/* hero */}
        <SectionTwo />
        <SectionThree />
        <SectionFour />
        <SectionFive />
        <SectionSix />
      </main>
    </>
  );
}
