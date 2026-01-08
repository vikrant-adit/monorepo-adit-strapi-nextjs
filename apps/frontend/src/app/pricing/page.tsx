import Faq from "@/components/common/FAQ";
// import PricingOnboard from "@/components/Pricing/pricingOnboard";
import aditLogo from '../../assets/logo.png'
import Link from "next/link";
import Image from "next/image";
import OnboardingSection from "../optometry/components/OnboardingSection";
const features = [
  "Adit Voice & VoIP Phones",
  "Practice Analytics",
  "Health Score Report",
  "Patient Texting",
  "Email",
  "Patient Forms",
  "Reminders",
  "Payment Processing",
  "Patient Recall",
  "Online Scheduling",
  "TeleMed",
  "Call Tracking",
  "Internal Chat",
  "eFax",
  "Pozative Reviews",
  "Mobile App for Apple & Android",
];

const Pricing = () => {

  const bgUrl = "http://localhost:1337/uploads/pricing_page_banner_bgimg_ab03454266.png";

  return (
    <main className=" ">
      <div className="py-6"
       style={{
          backgroundImage: `url("${bgUrl}")`,
          minHeight: "400px",
        }}>
        <div>
        <ul className="list-disc flex justify-center gap-6 text-lg font-semibold text-gray-600 mb-4">
          <li>Guided Onboarding</li>
          <li>No Contracts</li>
        </ul>
      </div>
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-4 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Features list - left (spans two columns on md) */}

            <div className="md:col-span-2">
              <div className="rounded-2xl p-6 bg-white">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {features.map((f) => (
                    <div
                      key={f}
                      className="flex items-start gap-4 border rounded-2xl py-1"
                    >
                      <span className="flex-none w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-lg font-bold">
                        ✓
                      </span>
                      <p className="text-gray-800 font-medium">{f}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA card - right */}
            <aside className="flex items-center justify-center">
              <div className="w-full max-w-lg bg-[rgba(240,249,255,0.9)] rounded-2xl p-2 shadow-lg">
                <div className="flex justify-center mb-6">
                  <div className="w-[100px]">
                    <Image src={aditLogo} alt="" width={200} height={200} />
                  </div>
                </div>
                <h3 className="text-center text-2xl md:text-3xl font-bold text-blue-700 mb-6 leading-tight">
                  CUT YOUR SOFTWARE COSTS BY UP TO
                  <span className="block text-4xl md:text-5xl text-blue-600">60%</span>
                </h3>
                <Link
                  href="/optimize-your-practice"
                  className="block text-center bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-full transition"
                >
                  Optimize Your Practice
                </Link>
              </div>
            </aside>
          </div>
        </div>
          <div className="text-center my-10 ">
                  <h1 className="text-5xl font-semibold">See Adit In Action</h1>
                  <p className="my-2">Save Your Practice $12,000/year + 15 hours/week</p>
               <Link href="/schedule-a-demo">   <button className="btn-primary" >Schedule Demo</button> </Link>
                  <p className="italic">20 minutes is all we need</p>
          </div>
      </div>
      </div>
      {/* <PricingOnboard /> */}
     <div className="bg-[#002E42]">
       <OnboardingSection />
       <p className="text-white text-center">*Timelines are approximate and training sessions vary based on the type of tech bundle you're implementing and your team's unique needs.</p>
     </div>
       <div className="mt-10">
          <Faq />
        </div>
    </main>
  );
};

export default Pricing;
