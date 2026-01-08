"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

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
    title: "Manage tasks collaboratively",
    description: "",
    features: [
      "Assign tasks to teammates with due dates and priority",
      "Task-specific links let team jump straight to the item from chat, email, or the home page",
      "Add subtasks and attachments, including images and supporting files, for complete context",
    ],
    image:
      "http://localhost:1337/uploads/manage_tasks_collaboratively_toolsimg_a5262fb3e5.png",
  },

   {
    id: "tool2",
    title: "Tasks are patient-centered",
    description: "",
    features: [
      "Associate tasks with patients directly from the patient cards",
      "Link calls and messages to tasks for full visibility across practice teams",
    ],
    image:
      "http://localhost:1337/uploads/tasks_are_patient_centered_toolsimg_a3f72b6d63.png",
  },
  {
    id: "tool3",
    title: "Automate your workflows",
    description: "",
    features: [
     "Auto-create follow-up tasks after calls or messages, no manual entry needed",
      "Schedule recurring tasks for treatment reminders, insurance follow-ups, or post-op checks",
    ],
    image:
      "http://localhost:1337/uploads/automate_your_workflows_toolsimg_709b8ec2a1.png",
  },
  {
    id: "tool4",
    title: "Easy accessibility for teams",
    description: "",
    features: [
      "Find anything fast with searchable task lists and smart filters (by assignee, patient, due date, or status)",
      "Notifications and reminders keep everyone accountable and informed",
    ],
    image:
      "http://localhost:1337/uploads/easy_accessibility_for_teams_toolsimg_0fba4a820a.png",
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
        <div>
           <h2 className="text-[2.4rem] font-semibold text-center">
        Stay on top of every task, every time
        </h2>
        <p>No more sticky notes or spreadsheets. Adit’s tasks helps your team create, assign, and complete work all from a single, integrated platform.</p>
        </div>
        <h2 className="text-[2.4rem] font-semibold text-center">
      Bring clarity and accountability to every task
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
