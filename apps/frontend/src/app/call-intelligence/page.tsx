"use client";
import { useEffect, useState } from "react";
import { MoveDown } from "lucide-react";
import config from "@/lib/config";
import FinalCtaSection from "@/components/common/FinalCtaSection";
import Image from "next/image";
import aditAiBg from "../../assets/adit-ai/adit-ai-hero-bg-video-ezgif.com-video-to-gif-converter.gif";
import SiteLayout from "@/components/layout/SiteLayout";

interface ContentItem {
  image: string;
  description: string;
}

interface AditAiItem {
  id: number;
  title: string;
  benefit: string;
  subTitle: string;
  content: ContentItem[];
  index: number;
}

const AditAi = () => {
  const [data, setData] = useState<AditAiItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAditAiData = async () => {
      try {
        const res = await fetch(
          `${config.localApi.baseUrl}adit-ai-call-intelligences`,
          {
            headers: {
              Authorization: `Bearer ${config.localApi.token}`, // <-- Add your API token here
            },
          }
        );
        if (!res.ok) throw new Error("Failed to fetch Adit AI data");
        const json = await res.json();
        setData(json.data);
      } catch (err: unknown) {
        const error = err as Error;
        setError(error?.message || "");
      } finally {
        setLoading(false);
      }
    };

    fetchAditAiData();
  }, []);

  if (loading)
    return (
      <section className="bg-[#f5fbff] py-16 px-5 font-[Inter] text-center">
        <p>Loading...</p>
      </section>
    );

  if (error)
    return (
      <section className="bg-[#f5fbff] py-16 px-5 font-[Inter] text-center text-red-500">
        <p>{error}</p>
      </section>
    );

  return (
      <SiteLayout>
    <section className="bg-[#f5fbff] font-[Inter]">
      <style>
        {`
        .hero{
            background: url('${aditAiBg.src}');
            background-size: cover;
            padding-top: 80px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            position: relative;
            overflow: hidden;
            height: 100vh;
            z-index: 1;
        }
          .hero:after{
            content: "";
            background: linear-gradient(180deg, rgba(0, 15, 28, 0) 9.36%, #00141F 53.84%);
            position: absolute;
            bottom: -40px;
            left: 0;
            width: 100%;
            height: 270px;
            z-index: -1;
          }
         h1{
             font-weight: 600;
              line-height: 1.35;
              text-transform: inherit;
              letter-spacing: inherit;
              background: linear-gradient(90deg, #F28820 0%, #25A8E0 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
              color: transparent;
              font-family: 'Poppins', sans-serif;
              margin-bottom: 8px;
           }
        `}
      </style>
      <div className="hero max-w-full mx-auto justify-center text-center flex flex-col items-center h-[90vh] bg-[#00141F]">
        <h1 className="text-5xl font-bold mb-4 leading-[2]">
          Supercharge your front desk with call intelligence
        </h1>
        <p className="text-white mb-6 max-w-3xl w-3xl text-center text-lg ">
          Every call counts! Adit AI recovers missed bookings, automates
          follow-ups, flags unhappy patients, and scores staff performance so
          you capture every opportunity and deliver better patient experiences
        </p>
<button
  className="
    group
    mx-auto
    flex items-center justify-between gap-4
    px-6 py-2
    rounded-full
    border border-sky-400
    text-white
    bg-transparent
    transition-all duration-300
    hover:bg-sky-400
    hover:text-white
  "
>
  <span className="text-sm font-medium">
    Discover More
  </span>

  {/* Arrow circle */}
  <span
    className="
      flex items-center justify-center
      w-9 h-9
      rounded-full
      border border-sky-400
      transition-all duration-300
      group-hover:bg-white
      group-hover:border-white
    "
  >
    <MoveDown
      className="
        text-sky-400
        transition-colors duration-300
        group-hover:text-[#0a4a6d]
      "
    />
  </span>
</button>


      </div>

      {/* Render fetched data */}
      <div className="w-full p-10 flex flex-col gap-8 bg-[#00141F] bg-[url('http://localhost:1337/uploads/ai_page_sections_pattern_ab38eb98be.png')] bg-cover bg-center">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-transparent rounded-2xl  px-8 py-6
             hover:shadow-2xl transition border border-[#25A8E0]"
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="flex-shrink-0">
                <h2 className="text-8xl font-semibold text-white">
                  0{item.index}
                </h2>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-white mb-2">
                  {item.title}
                </h2>
                <p className="text-lg text-gray-300">{item.subTitle}</p>
              </div>
            </div>

            <div className="bg-[#00131F]/50 p-6">
              {" "}
              <p className="text-white text-lg text-center bg-[linear-gradient(90deg,_rgba(223,246,255,0)_0%,_#25A8E0_51.44%,_rgba(223,246,255,0)_100%)]">
                <span className="text-orange-500 font-bold">Benefit: </span>
                {item.benefit}
              </p>
              <div className="grid grid-cols-3 gap-4">
                {item.content.map((c, i) => (
                  <div key={i} className=" rounded-xl p-5 shadow-md">
                    <Image
                      src={c.image}
                      alt={c.description || 'Image'}
                      width={1200} // <-- Choose a realistic width for your image
                      height={600} // <-- Choose a realistic height for your image
                      className="w-full h-48 object-contain mb-3" // This will stretch to container
                      style={{ width: "100%", height: "auto" }} // CSS can also force 100% width
                      unoptimized
                    />
                    <p className="text-[white] text-m font-medium text-center">
                      {c.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
        <FinalCtaSection
        title="Ready to turn calls into conversions?"
        description="With Adit’s AI Call Intelligence, every conversation becomes an opportunity to grow revenue, improve patient experience, and coach your team smarter. Don’t leave outcomes to chance. Get complete visibility and control over every call."
        buttonText="Schedule a Demo"
        buttonLink="/schedule-a-demo"
      />
      </div>

      
    </section>
    </SiteLayout>
  );
};

export default AditAi;
