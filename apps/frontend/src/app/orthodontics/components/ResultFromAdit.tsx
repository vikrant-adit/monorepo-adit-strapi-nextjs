"use client";
import { useEffect, useRef, useState } from "react";
import Integrations from "@/components/home/Integration";
import CaseStudyHighlight from "@/components/common/CaseStudyHighlight/CaseStudyHighlighted";
import FinalCtaSection from "@/components/common/FinalCtaSection";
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
    title: "Boost your bottom line with practice analytics",
    description: "",
    features: [
      "Practice analytics dashboard with custom metrics",
      "Custom lists for efficient patient communications",
      "Generate reports across custom timeframes",
      "Direct reports without EHR dependence",
      "Collections, production, visits and more in one view",
    ],
    image:
      "http://localhost:1337/uploads/boost_your_bottom_line_with_practice_analytics_075412c650.png",
  },
  {
    id: "tool2",
    title: "Communicate with patients better using Adit voice",
    description: ":",
    features: [
      "VoIP phones softphone (mobile, web, desktop)",
      "All communications post to patient logs",
      "Take calls, check voicemails and eFax on the go",
      "Visual voicemails and call recording",
      "Integrated caller ID and eFax",
      "Missed call texts and insights",
    ],
    image:
      "http://localhost:1337/uploads/communicate_with_patients_better_using_adit_voice_ff58f8ed51.png",
  },
  {
    id: "tool3",
    title: "Engage patients effortlessly with automated reminders",
    description: "",
    features: [
      "Appointments reminders and auto confirmations",
      "Patient recall and mass texting",
      "Multilingual reminders and ASAP lists",
    ],
    image:
      "http://localhost:1337/uploads/engage_patients_effortlessly_with_automated_reminders_f986f1f79e.png",
  },
  {
    id: "tool4",
    title: "Streamline workflows with online scheduling",
    description: "",
    features: [
      "Real-time online scheduling",
      "Appointments book directly into PMS",
      "Dynamic and bulk appointment requests supported",
    ],
    image:
      "http://localhost:1337/uploads/streamline_workflows_with_online_scheduling_d35674aea4.png",
  },
  {
    id: "tool5",
    title: "Simplify operations with digital forms",
    description: "",
    features: [
      "Auto assign forms that integrate with PMS",
      "Incomplete form reminders",
      "Two-way sync forms that post PDF direct to PMS",
      "Manage allergies, medical histories and medications",
    ],
    image:
      "http://localhost:1337/uploads/simplify_operations_with_digital_forms_121432bff4.png",
  },
   {
    id: "tool6",
    title: "Receive payments seamlessly with Adit Pay",
    description: "",
    features: [
      "Text to pay",
      "Payments post in ledger",
      "In-house membership plans",
      "Payment plans",
      "Payment reminders",
      "Credit card terminal provided",
    ],
    image:
      "http://localhost:1337/uploads/receive_payments_seamlessly_with_adit_pay_97b14fa12b.png",
  },
  {
    id: "tool7",
    title: "Build practice reach with email marketing",
    description: "",
    features: [
     "Drip campaigns",
      "Multi-location emails",
    ],
    image:
      "http://localhost:1337/uploads/build_practice_reach_with_email_marketing_new_e49cbd066d.png",
  },
  {
    id: "tool8",
    title: "Manage your reputation with Pozative reviews",
    description: "",
    features: [
      "Chiropractic reputation management software that integrates with your PMS",
      "Generate more reviews for your practice",
      "Filter patients by sentiment",
      "Respond to reviews on-the-go",
    ],
    image:
      "http://localhost:1337/uploads/manage_your_reputation_with_pozative_reviews_new_2362babad2.png",
  },
];


const AditVoice = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const id = entry.target.getAttribute("data-id");
          if (!id) return;

          const index = toolItems.findIndex((t) => t.id === id);
          if (index !== -1) {
            setActiveIndex(index);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full z-[1]">
      <div className="relative flex flex-col items-center w-[90%] mx-auto my-12">
        <h2 className="text-[2.4rem] font-semibold text-center">
         Elevate Your Practice by Making the
Switch to Adit
        </h2>

        <div className="w-full py-16 px-8">
          <div className="flex gap-8 relative">
            {/* LEFT */}
            <div className="flex-1 relative pl-4">
              <div className="absolute top-0 right-0 w-[4px] h-full bg-[#A4E4FF] rounded-[4px]" />

              <div className="flex flex-col gap-20">
                {toolItems.map((item) => (
                  <div
                    key={item.id}
                    data-id={item.id}
                    ref={(el) => {
                      sectionRefs.current[item.id] = el;
                    }}
                    className={`transition-all duration-300 ${
                      toolItems[activeIndex].id === item.id
                        ? "opacity-100 translate-x-2"
                        : "opacity-60"
                    }`}
                  >
                    <h3 className="text-[1.6rem] font-semibold mb-4 text-[#002b5b]">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="mb-4 text-[#444]">{item.description}</p>
                    )}

                    <ul className="pl-5 mb-4 space-y-2">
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
                      className="inline-block bg-[#ff7a00] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#e56a00]"
                    >
                      Schedule a Demo
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex-1 sticky top-[100px] h-fit">
              <img
                key={toolItems[activeIndex].id}
                src={toolItems[activeIndex].image}
                alt={toolItems[activeIndex].title}
                loading="lazy"
                className="max-w-full rounded-lg shadow-lg transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AditVoice;
