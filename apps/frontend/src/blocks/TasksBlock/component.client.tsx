'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useEditorGlow } from '@/hooks/useEditorGlow';
import { resolveImageUrl } from '@/lib/imageResolver';
import Image from 'next/image';

export type TaskItem = {
  id: string;
  title: string;
  description: string;
  features: { value: string }[];
  image: string;
};

export interface TasksBlockProps {
  title?: string;
  subtitle?: string;
  items?: TaskItem[];
  ctaText?: string;
  ctaLink?: string;
  isGlobal?: boolean;
  globalKey?: string;
}

const TasksBlock: React.FC<TasksBlockProps> = ({
  title = 'Stay on top of every task, every time',
  subtitle = "No more sticky notes or spreadsheets. Adit's tasks helps your team create, assign, and complete work all from a single, integrated platform.",
  items,
  ctaText = 'Schedule a Demo',
  ctaLink = '/schedule-a-demo',
  isGlobal,
}) => {
  const safeItems = items && Array.isArray(items) ? items : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const { shouldGlow } = useEditorGlow(isGlobal);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const id = entry.target.getAttribute('data-id');
          if (!id) return;

          const index = safeItems.findIndex((t) => t.id === id);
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
  }, [safeItems]);

  if (!safeItems || safeItems.length === 0) return null;

  return (
    <section className={`${shouldGlow ? 'editor-global-glow' : ''} relative w-full z-[1]`}>
      <div className="relative flex flex-col items-center w-[95%] sm:w-[90%] mx-auto my-6 sm:my-12 px-3 sm:px-0">
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-center">{title}</h2>
          <p className="text-center text-[#666] mt-3 sm:mt-4 text-sm sm:text-base md:text-lg">{subtitle}</p>
        </div>

        <div className="w-full py-6 sm:py-12 md:py-16 px-3 sm:px-8">
          <div className="flex flex-col md:flex-row gap-4 sm:gap-6 md:gap-8 relative">
            {/* LEFT - Content */}
            <div className="flex-1 relative pl-4">
              <div className="absolute top-0 right-0 w-[4px] h-full bg-[#A4E4FF] rounded-[4px]" />

              <div className="flex flex-col gap-50">
                {safeItems.map((item) => (
                  <div
                    key={item.id}
                    data-id={item.id}
                    ref={(el) => {
                      sectionRefs.current[item.id] = el;
                    }}
                    className={`transition-all duration-300 ${
                      safeItems[activeIndex].id === item.id
                        ? 'opacity-100 translate-x-2'
                        : 'opacity-60'
                    }`}
                  >
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-2 sm:mb-4 text-[#002b5b]">
                      {item.title}
                    </h3>

                    {item.description && (
                      <p className="mb-4 text-[#444]">{item.description}</p>
                    )}

                    <ul className="pl-5 mb-4 space-y-2">
                      {item.features && item.features.length > 0 ? (
                        item.features.map((f, idx) => (
                          <li
                            key={idx}
                            className="relative text-[#333] pl-6"
                            style={{
                              backgroundImage:
                                "url('http://localhost:1337/uploads/blue_orange_check_icon_30fae48a20.svg')",
                              backgroundRepeat: 'no-repeat',
                              backgroundSize: '16px 18px',
                              backgroundPosition: '0 4px',
                            }}
                          >
                            {typeof f === 'string' ? f : f.value}
                          </li>
                        ))
                      ) : null}
                    </ul>

                    {ctaText && (
                      <Link
                        href={ctaLink}
                        className="inline-block bg-[#ff7a00] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#e56a00]"
                      >
                        {ctaText}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT - Image */}
            <div className="flex-1 sticky top-[100px] h-fit">
              {safeItems[activeIndex]?.image && (
                <Image
                 width={600}
                  height={600}
                  key={safeItems[activeIndex].id}
                  src={resolveImageUrl(safeItems[activeIndex].image)}
                  alt={safeItems[activeIndex].title}
                  loading="lazy"
                  className="max-w-full rounded-lg shadow-lg transition-opacity duration-300"
                  unoptimized
                 
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TasksBlock;
