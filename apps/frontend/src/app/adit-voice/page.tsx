"use client";
import { useEffect, useRef, useState } from "react";
import Integrations from "@/components/home/Integration";
import CaseStudyHighlight from "@/components/common/CaseStudyHighlight/CaseStudyHighlighted";
import FinalCtaSection from "@/components/common/FinalCtaSection";
import AditVoiceHomeComponent from "@/components/adit-voice/AditVoiceHome";
import BgBlueGlow from "@/components/common/BgBlueGlow";
import Image from "next/image";
import Link from "next/link";

type ToolItem = {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
};

const toolItems: ToolItem[] = [
  {
    id: "tool1",
    title: "Calls that build patient trust",
    description:
      "Adit’s reliable, flexible VoIP phone system keeps your team connected wherever they are, ensuring every patient call is clear, tracked, and handled with confidence. It includes:",
    features: [
      "VoIP phones",
      "Softphone (Mobile, Web, Desktop)",
      "Integrated caller ID",
      "Call recording",
      "One main number",
      "Easy call override",
    ],
    image:
      "http://localhost:1337/uploads/integrated_with_patient_records_toolsimg_44118f23e2.png",
  },
  {
    id: "tool2",
    title: "Never miss a patient touchpoint",
    description:
      "Instantly follow up, recover missed opportunities, and keep patients informed without adding manual work for your team. It includes:",
    features: [
      "Missed Call Text",
      "Missed Call Insights",
      "Text from Office Number",
      "Visual Voicemails",
      "Integrated eFax",
    ],
    image:
      "http://localhost:1337/uploads/never_miss_a_patient_touchpoint_toolsimg_f6d8c0036f.png",
  },
  {
    id: "tool3",
    title: "Stay connected, anywhere",
    description:
      "Maintain complete control over calls, messages, and faxes, whether you’re in the office or on the go all with secure, compliant access. It includes:",
    features: [
      "Take calls on mobile",
      "Check voicemails and eFaxes",
      "IP address and geo restrictions",
    ],
    image:
      "http://localhost:1337/uploads/stay_connected_anywhere_toolsimg_7d6a86ae1e.png",
  },
  {
    id: "tool4",
    title: "Integrated with patient records",
    description:
      "Every patient interaction is logged automatically, keeping your records complete and your team in sync to deliver seamless care. It includes:",
    features: [
      "All communications post to patient logs",
      "Voice mail transcripts added to patient file",
      "Patient details pop up on incoming calls",
    ],
    image:
      "http://localhost:1337/uploads/integrated_with_patient_records_toolsimg_44118f23e2.png",
  },
];

const AditVoice = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.findIndex(
              (ref) => ref === entry.target
            );
            if (index !== -1) {
              setActiveIndex(index);
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full z-[1]">
      <BgBlueGlow />
      <AditVoiceHomeComponent />

      {/* Background line pattern */}
      <div
        className="fixed bottom-0 left-0 w-full h-full z-[-1] bg-no-repeat bg-center bg-contain"
        style={{
          backgroundImage:
            "url('http://localhost:1337/uploads/adit_voice_tools_bg_pattern_8d12a37deb.png')",
        }}
      ></div>

      <div className="relative flex flex-col justify-center items-center w-[90%] mx-auto my-12 z-[2]">
        <h2 className="text-[2.4rem] font-semibold">
          Streamlined Communications. Seamless Patient Care.
        </h2>
        <p className="text-[1.2rem] font-normal text-center">
          Every patient call is an opportunity. Adit’s VoIP phones bring calls,
          texts, and faxes into one platform, reducing missed calls and keeping
          your team aligned while delivering a seamless patient experience.
        </p>

        <div className="w-full relative py-16 px-8">
          <div className="flex max-w-full mx-auto gap-8 relative">
            {/* Left Side */}
            <div className="flex-1 relative pl-4">
              <div className="absolute top-0 right-[0%] w-[4px] h-full bg-[#A4E4FF] rounded-[4px]"></div>

              <div className="flex flex-col gap-16">
                {toolItems.map((item, i) => (
                  <div
                    key={item.id}
                    ref={(el) => {
                      sectionRefs.current[i] = el;
                      return;
                    }}
                    className={`transition-all duration-300 ${
                      activeIndex === i
                        ? "opacity-100 translate-x-[10px]"
                        : "opacity-60"
                    }`}
                  >
                    <h3 className="text-[1.6rem] font-semibold mb-4 text-[#002b5b]">
                      {item.title}
                    </h3>
                    <p className="mb-4 text-[#444] text-left">
                      {item.description}
                    </p>
                    <ul className="pl-5 mb-4 space-y-2 relative">
                      {item.features.map((f, idx) => (
                        <li
                          key={idx}
                          className="relative text-[#333] pl-6"
                          style={{
                            backgroundImage:
                              "url('http://localhost:1337/uploads/blue_orange_check_icon_30fae48a20.svg')",
                            backgroundRepeat: "no-repeat",
                            backgroundSize: "16px 18px",
                            backgroundPosition: "0 4px",
                          }}
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/schedule-a-demo"
                      className="inline-block bg-[#ff7a00] text-white px-6 py-2 rounded-full font-semibold no-underline transition hover:bg-[#e56a00]"
                    >
                      Schedule a Demo
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side */}
            <div className="flex-1 sticky top-[100px] h-fit">
              <Image
                src={toolItems[activeIndex].image}
                alt={toolItems[activeIndex].title}
                loading="lazy"
                width={600}
                height={400}
                className="max-w-full rounded-lg shadow-lg w-full max-w-[600px]"
              />
            </div>
          </div>
        </div>
      </div>

      <Integrations />
      <CaseStudyHighlight
        title="See how W. Stuart Dexter, DDS boosted patient retention by"
        highlightedName="W. Stuart Dexter, DDS"
        highlightedStat="40%"
        description="Replacing Weave with Adit’s communication suite including VoIP phones and call tracking, texting, patient card, appointment reminders, digital forms and a seamless Eaglesoft integration helped W. Stuart Dexter, DDS grow."
        readMoreLink="/case-studies/w-stuart-dexter"
        stats={[
          { value: "4", unit: "hours", label: "Admin time weekly saved" },
          { value: "30", unit: "%", label: "Drop in no-shows" },
          { value: "40", unit: "%", label: "Boost in patient retention" },
        ]}
        imageUrl="http://localhost:1337/uploads/w_stuart_dexter_dds_case_study_e6bc144a03.png"
        buttonText="Download Case Study"
        buttonLink="/case-study-download"
      />
      <FinalCtaSection
        title="Ready to simplify and grow your practice?"
        description="Adit’s all-in-one platform brings together the tools you need to simplify patient communication and reduce busywork. Book a demo today!"
        buttonText="Book a Demo"
        buttonLink="/demo"
      />
    </section>
  );
};

export default AditVoice;
