'use client';
import Integrations from "@/components/home/Integration";
import FinalCtaSection from "@/components/common/FinalCtaSection";
import BgBlueGlow from "@/components/common/BgBlueGlow";
import CentrazlieCommsServicesSection from "@/components/CentralizeComms/ServicesSection";
// import CaseStudyHighlight from "@/components/adit-voice/AditVoiceCaseStudy";
import { DataForProduct } from "../../components/common/DemoData/DataArrayFromProduct";
import ProductSuiteHeroComponent from "@/components/ProductSuite/MainHeroComponent";
import CaseStudyHighlight from "@/components/common/CaseStudyHighlight/CaseStudyHighlighted";

const CentralizeComms = () => {
 

  return (
    <section className="relative">
      <BgBlueGlow />

      {/* Main Patient Communication Section */}
      <ProductSuiteHeroComponent
        title="All Your Patient Communication in One Place"
        description="Patient communication is the secret to a smoother, more connected practice.
    Adit helps you run every call, text, and email through a single platform, so
    your team spends less time chasing information and more time caring for
    patients."
        imageUrl="http://localhost:1337/uploads/centralize_communication_heroimg_152e9d1abd.png"
      />
      {/* Other Components */}
      <CentrazlieCommsServicesSection
        sectionKey={DataForProduct.CentralComms ? "CentralComms" : undefined}
      />
      <CaseStudyHighlight
        title="See how W. Stuart Dexter, DDS boosted patient retention by"
        highlightedName="W. Stuart Dexter, DDS"
        highlightedStat="40%"
        description="Replacing Weave with Adit’s communication suite including VoIP phones and call tracking, texting, patient card, appointment reminders, digital forms and a seamless Eaglesoft integration helped W. Stuart Dexter, DDS grow."
        readMoreLink="/case-studies/w-stuart-dexter"
        stats={[
          { value: "4", unit: "hours", label: "Admin time weekly saved" },
          { value: "30",unit: "%", label: "Drop in no-shows" },
          { value: "40", unit: "%",label: "Boost in patient retention" },
        ]}
        imageUrl="http://localhost:1337/uploads/w_stuart_dexter_dds_case_study_be4c4724f6.png"
        buttonText="Download Case Study"
        buttonLink="/case-study-download"
      />

      <Integrations />

      <FinalCtaSection
        title="Ready to simplify and grow your practice?"
        description="Adit’s all-in-one platform brings together the tools you need to simplify patient communication and reduce busywork. Book a demo today!"
        buttonText="Schedule a Demo"
        buttonLink="/schedule-a-demo"
      />
    </section>
  );
};

export default CentralizeComms;
