import Hero from "./components/Hero";
import ResultsWithAdit from "./components/ResultFromAdit";
import AllStepsSection from "./components/AllStepSection";
import CaseStudyHighlight from "@/components/common/CaseStudyHighlight/CaseStudyHighlighted";
import FinalCtaSection from "@/components/common/FinalCtaSection";
const caseStudyData= {
      title: "Big Sky Smiles & Sedation saved over 10+hours per week with Adit",
      highlightedName: "Big Sky Smiles & Sedation",
    //   highlightedStat: "40%",
      description:
        "Big Sky needed a scalable solution to streamline operations and support business growth. With Adit, they achieved a 106% revenue increase in the first month alone.",
      readMoreLink: "/case-studies/big-sky-smiles",
      stats: [
        { value: "4", unit: "X", label: "New patient growth in 6 months" },
        { value: "106", unit: "%", label: "Revenue growth in 1 month" },
        {
          value: "10",
        //   unitSecondary: "+",
          unit: "+",
          label: "Hours saved weekly",
        },
      ],
      imageUrl:
        "http://localhost:1337/uploads/big_sky_smiles_sedation_casestudy_inner_thumbnail_4d7dd6cd2c.png",
      buttonText: "Download Case Study",
      buttonLink:
        "https://adit.com/storage/files/dedicated-dentistry-case-study-adit.pdf",
    }
export default function Page() {
  return (
    <>
      <main className="flex-1">
        <Hero />
        <ResultsWithAdit />
        {/* add more sections here */}

        <AllStepsSection />
        <CaseStudyHighlight
          title={caseStudyData.title}
          highlightedName={caseStudyData.highlightedName}
        //   highlightedStat={caseStudyData.highlightedStat}
          description={caseStudyData.description}
          readMoreLink={caseStudyData.readMoreLink}
          stats={caseStudyData.stats}
          imageUrl={caseStudyData.imageUrl}
          buttonText={caseStudyData.buttonText}
          buttonLink={caseStudyData.buttonLink}
        />
   <FinalCtaSection
          title="Turn to-do lists into seamless automated workflows"
          description="Adit tasks brings everything your team needs to stay organized, accountable, and connected in one place. Start using a smarter way to manage your workflow and deliver a better patient experience."
          buttonText="Schedule a Demo"
          buttonLink="/schedule-a-demo"
        />
      </main>
    </>
  );
}
