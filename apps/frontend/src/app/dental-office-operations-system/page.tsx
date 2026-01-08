'use client';
import Integrations from "@/components/home/Integration";
import CentrazlieCommsServicesSection from "@/components/CentralizeComms/ServicesSection";
// import CaseStudyHighlight from "@/components/adit-voice/AditVoiceCaseStudy";
import BgBlueGlow from "@/components/common/BgBlueGlow";
import { DataForProduct } from "../../components/common/DemoData/DataArrayFromProduct";
import ProductSuiteHeroComponent from "@/components/ProductSuite/MainHeroComponent";
import CaseStudyHighlight from "@/components/common/CaseStudyHighlight/CaseStudyHighlighted";
import Image from "next/image";
import FinalCtaSection from "@/components/common/FinalCtaSection";
const StreamlineOperations = () => {
  

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white  relative">
      <BgBlueGlow />
      <div>
        <ProductSuiteHeroComponent
        title="Streamline workflows with Adit’s operations suite"
        description="From intake to follow-up, Adit reduces the manual tasks that slow
            your team down. Manage patients more efficiently, cut back on admin
            time, and keep your schedule running on autopilot."
        imageUrl="http://localhost:1337/uploads/streamline_operation_heroimg_64979cd067.png" />
        <CentrazlieCommsServicesSection
         sectionKey={DataForProduct.StreamlineOperation ? "StreamlineOperation" : undefined}
          />
       <CaseStudyHighlight
          title="Switching from Mango and Sesame to Adit saved Peace Garden Dental 22 hours/ week"
          highlightedName="Peace Garden Dental"
          highlightedStat="40%"
          description="Peace Garden Dental dropped Sesame and Mango, switched to Adit, and now saves 20+ hours a week while getting more from one system than they ever did from three, without looking back"
          readMoreLink="/case-studies/w-stuart-dexter"
          stats={[
            { value: "2", unit:"X", label: "Review volume increase" },
            { value: "22", unit:"", label: "Hours saved weekly" },
            { value: "50", unit:"%", label: "Reduction in no-shows" },
          ]}
          imageUrl="http://localhost:1337/uploads/peace_garden_dental_casestudy_inner_thumbnail_6936142701.png"
          buttonText="Download Case Study"
          buttonLink="/case-study-download"
        />
        <Integrations />
         <FinalCtaSection
        title="Ready to streamline your operations?"
        description="Adit’s all-in-one platform brings together everything you need to simplify practice operations and keep your practice running efficiently."
        buttonText="Schedule a Demo"
        buttonLink="/schedule-demo"
      />
    
      </div>
    </section>
  );
};

export default StreamlineOperations;
