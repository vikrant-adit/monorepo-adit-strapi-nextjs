import { resolveImageUrl } from "@/lib/imageResolver";
import React from "react";
import Image from "next/image";
const WhyAditSection = () => {
  return (
    <section
     className="flex flex-col items-center justify-center py-16 px-5 bg-white"
    >
      {/* Heading */}
      <h2
        style={{
          fontSize: "36px",
          fontWeight: 800,
          color: "#021c39",
          marginBottom: "16px",
        }}
      >
       Here is what Adit’s Tasks does for your practice
      </h2>

      <Image
                  src="http://localhost:1337/uploads/tasks_content_dced89718a.png"
                  alt="task"
                  width={420}
                  height={420}
                  className="w-[1280px]"
                  loading="lazy"
                  unoptimized
                />
    </section>
  );
};

export default WhyAditSection;
