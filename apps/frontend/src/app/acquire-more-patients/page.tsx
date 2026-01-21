'use client';
import Integrations from "@/components/home/Integration";
import CentrazlieCommsServicesSection from "@/components/CentralizeComms/ServicesSection";
import BgBlueGlow from "@/components/common/BgBlueGlow";
import { DataForProduct } from "../../components/common/DemoData/DataArrayFromProduct";
import ProductSuiteHeroComponent from "@/components/ProductSuite/MainHeroComponent";
import FinalCtaSection from "@/components/common/FinalCtaSection";
import CaseStudyHighlight from "@/components/common/CaseStudyHighlight/CaseStudyHighlighted";

const AcquireMorePatient = () => {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white relative">
      <BgBlueGlow />
      <div>
        <ProductSuiteHeroComponent
          title="Data-driven marketing that grows your practice"
          description="Adit combines data, technology, and proven marketing strategies to attract more patients, boost revenue, and deliver measurable results-guaranteed."
          imageUrl="http://localhost:1337/uploads/acquire_more_patient_heroimg_ceb357258f.png"
        />
        <CentrazlieCommsServicesSection
          sectionKey={
            DataForProduct.AcquireMorePatient ? "AcquireMorePatient" : undefined
          }
        />
        <CaseStudyHighlight
          title="AVA Dental gained 25% more new patients with Adit"
          highlightedName="AVA Dental"
          highlightedStat="40%"
          description="RWithin just 90 days after switching Weave with Adit’s operational suite, including digital patient forms, reminders, online scheduling, insurance verifications and Adit’s mobile app, AVA Dental saw production soar to over $66K!."
          readMoreLink="/case-studies/w-stuart-dexter"
          stats={[
            { value: "50",unit:'%',  label: "No-Show reduction" },
            { value: "25",unit:'%', label: "Drop in no-shows" },
            { value: "66", unitSecondary:'$',unit:'K',label: "Production boost in first 3 months" },
          ]}
          imageUrl="http://localhost:1337/uploads/ava_dental_casestudy_inner_thumbnail_2ba8176a58.png"
          buttonText="Download Case Study"
          buttonLink="/case-study-download"
        />
        <Integrations />
        <FinalCtaSection
          title="Ready to streamline your operations?"
          description="Adit’s all-in-one platform brings together everything you need to simplify practice operations and keep your practice running efficiently."
          buttonText="Schedule a Demo"
          buttonLink="/schedule-a-demo"
        />
      </div>
    </section>
  );
};

export default AcquireMorePatient;
