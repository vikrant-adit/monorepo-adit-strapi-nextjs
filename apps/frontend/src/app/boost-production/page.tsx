'use client';
import Integrations from "@/components/home/Integration";
import CentrazlieCommsServicesSection from "@/components/CentralizeComms/ServicesSection";
// import CaseStudyHighlight from "@/components/adit-voice/AditVoiceCaseStudy";
import CaseStudyHighlight from "@/components/common/CaseStudyHighlight/CaseStudyHighlighted";
import BgBlueGlow from "@/components/common/BgBlueGlow";
import { DataForProduct } from "../../components/common/DemoData/DataArrayFromProduct";
import ProductSuiteHeroComponent from "@/components/ProductSuite/MainHeroComponent";
import FinalCtaSection from "@/components/common/FinalCtaSection";
const BoostProduction = () => {

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white  relative">
      <BgBlueGlow />
      <div>
       <ProductSuiteHeroComponent
       title="Where data and technology boost production"
       description="Adit gives you the data to make smarter decisions, uncover hidden revenue, and the tools - like mass texting, patient recall, payments, and treatment plans - to take action."
          imageUrl="http://localhost:1337/uploads/boosts_production_heroimg_11729af580.png"
       />
        <CentrazlieCommsServicesSection
         sectionKey={DataForProduct.BoostProduction ? "BoostProduction" : undefined}
          />
       <CaseStudyHighlight
  title="Big Sky Smiles & Sedation achieved 106% revenue growth and a 4X jump in bookings in 3 months with Adit."
  highlightedName="Big Sky Smiles & Sedation"
  highlightedStat="40%"
  description="Big Sky Smiles & Sedation grew revenue by 106% and quadrupled bookings using Adit’s practice health score and analytics dashboard to track progress and uncover growth opportunities. Read the full story"
  readMoreLink="/case-studies/big-sky-smiles"
  stats={[
    { value: "4", unit: "X", label: "New patient growthin 6 months" },
    { value: "106", unit: "%",label: "Revenue growth in 1 month" },
    { value: "10", unit: "+",label: "Hours saved weekly" },
  ]}
  imageUrl="http://localhost:1337/uploads/big_sky_smiles_sedation_casestudy_inner_thumbnail_406475626a.png"
  buttonText="Download Case Study"
  buttonLink="/case-study-download"
/>

        <Integrations />
        <FinalCtaSection
          title="Ready to boost your production?"
          description="Adit’s all-in-one platform combines healthcare analytics, patient engagement, and practice management software to help you make data-driven decisions, increase treatment acceptance, and grow faster."
          buttonText="Schedule a Demo"
          buttonLink="/schedule-a-demo"
        />
      </div>
    </section>
  );
};

export default BoostProduction;
