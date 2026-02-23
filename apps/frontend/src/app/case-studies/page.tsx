"use client";
import { useEffect, useState, useRef, useCallback, useMemo } from "react";

import Link from "next/link";
import { Search } from "lucide-react";
import bgImage from "../../assets/casestudy-listing-heroimg.jpg";
import CaseStudyCard from "@/components/CaseStudies/CaseStudyCard";
import { apiUrl } from "../../lib/config";
import SiteLayout from "@/components/layout/SiteLayout";

type Categoreis = {
  id: number;
  title: { en: string };
  slug: { en: string };
  author: string;
  date: string;
  category: string;
  body: { en: string };
  summary: { en: string };
  image: { url: string; alt_attribute_translated?: string };
};

const CaseStudies = () => {
  const [allStudies, setAllStudies] = useState<Categoreis[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [loadingMore, setLoadingMore] = useState(false);
  const [nextPageUrl, setNextPageUrl] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastCardRef = useRef<HTMLDivElement | null>(null);

  // Debounce search term
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const extractCategoryFromHtml = (html: string): string => {
    const match = html.match(/data-category="([^"]+)"/);
    return match ? match[1] : "General";
  };

  // Fetch studies (handles initial + pagination)
  const fetchStudies = useCallback(
    async (url?: string, reset = false) => {
      try {
        setLoadingMore(true);
        let fetchUrl = url ?? apiUrl("casestudies");
        const params: string[] = [];

        if (debouncedSearch)
          params.push(`search=${encodeURIComponent(debouncedSearch)}`);
        if (params.length > 0 && !url) fetchUrl += `?${params.join("&")}`;

        console.log("Fetching:", fetchUrl);

        const res = await fetch(fetchUrl);
        const data = await res.json();
        const fetchedArticles: Categoreis[] = data.data || [];

        setAllStudies((prev) =>
          reset ? fetchedArticles : [...prev, ...fetchedArticles]
        );

        // Store next page URL (or null if none)
        setNextPageUrl(data.next_page_url || null);
        setHasMore(!!data.next_page_url);
      } catch (err) {
        console.error("Failed to fetch studies:", err);
      } finally {
        setLoadingMore(false);
      }
    },
    [debouncedSearch]
  );

  // When search changes → reset and fetch first page
  useEffect(() => {
    setAllStudies([]);
    setNextPageUrl(null);
    setHasMore(true);
    fetchStudies(undefined, true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [debouncedSearch, fetchStudies]);

  // Observe last card for infinite scroll
  useEffect(() => {
    if (!hasMore || !nextPageUrl) return;

    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loadingMore) {
          console.log("Reached bottom → fetching next page:", nextPageUrl);
          fetchStudies(nextPageUrl);
        }
      },
      { threshold: 1 }
    );

    if (lastCardRef.current) {
      observerRef.current.observe(lastCardRef.current);
    }

    return () => observerRef.current?.disconnect();
  }, [nextPageUrl, hasMore, fetchStudies, loadingMore]);

  // Compute unique categories
  const uniqueCategories = useMemo(() => {
    const set = new Set<string>();
    allStudies.forEach((study) => {
      const cat = extractCategoryFromHtml(study.summary.en);
      if (cat) set.add(cat);
    });
    return Array.from(set);
  }, [allStudies]);

  // Filtered list
  const filteredStudies = useMemo(() => {
    if (!selectedCategory) return allStudies;
    return allStudies.filter(
      (study) => extractCategoryFromHtml(study.summary.en) === selectedCategory
    );
  }, [allStudies, selectedCategory]);

  return (
    <div className="max-w-full flex gap-7 flex-col justify-center">
      {/* Hero section */}
      <div
        className="w-full bg-cover flex flex-row bg-center p-8 h-auto pl-12"
        // style={{ backgroundImage: `url(${bgImage.src})` }}
      >
       <div className="flex gap-7 flex-col justify-center">
         <h1 className="text-4xl w-[90%] ml-5 font-semibold text-black">
         What would your day look like with smarter workflows?
        </h1>
        <p className="text-black w-[90%] ml-5 mt-4">
         Discover how Dr. Kevin Gee transformed his practice by replacing multiple tools, automating processes, and letting Adit do the heavy lifting.
        </p>
        <Link href={`/case-studies/petaluma-dental-group`}>
          <button className="rounded-sm ml-5 btn-primary mt-6 p-6">
            Read More
          </button>
        </Link>
       </div>
       <div>
         <iframe
           src="https://player.vimeo.com/video/1138155836?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479&amp;autoplay=1&amp;muted=1"
           className="w-[600px] h-[300px] rounded-md mt-5 ml-10"
           allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
           title="Kevin_gee_optometry_testimonial"
           data-ready="true"
         />
       </div>
      </div>

      {/* Case studies with categories and search */}
      <div className="w-full">
        <div className="mb-6 flex items-center justify-between p-5">
          {/* Categories */}
          <div className="flex flex-wrap gap-3 mt-4 ml-5">
            Categories:
            <span
              className={`flex items-center cursor-pointer px-3 py-1 rounded-md border ${
                selectedCategory === null ? "bg-[rgba(37,168,224,0.25)]" : ""
              }`}
              onClick={() => setSelectedCategory(null)}
            >
              All
            </span>
            {uniqueCategories.map((cat) => (
              <span
                key={cat}
                className={`flex items-center cursor-pointer px-3 py-1 rounded-md border ${
                  selectedCategory === cat ? "bg-[rgba(37,168,224,0.25)]" : ""
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Search */}
          <div className="flex items-center p-2 border rounded bg-white">
            <Search className="h-5 w-5 text-gray-400 mr-2" />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search"
              className="p-0 border-none outline-none flex-grow"
            />
          </div>
        </div>

        {/* Grid of case studies */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 w-[90%] m-auto">
          {filteredStudies.map((study, index) => {
            const isLast = index === filteredStudies.length - 1;
            return (
              <div
                key={`${study.id}-${index}`}
                ref={isLast ? lastCardRef : null}
              >
                <CaseStudyCard
                  image={
                    "https://media.istockphoto.com/id/1392500126/vector/label-with-demo-megaphone-marketing-announcement-online-marketing-concept-vector-stock.jpg?s=612x612&w=0&k=20&c=Uan70WpF-eW464PXXdLhobaJ_EfhSMZu3ETPx1W8yIw="
                  }
                  title={study.title.en}
                  category={extractCategoryFromHtml(study.summary.en)}
                  description={study.summary.en.replace(/<[^>]+>/g, "")}
                  stats={[
                    { value: "6-8", label: "Hours/week saved" },
                    {
                      value: "30%",
                      label: "Increase in confirmed appointments",
                    },
                    { value: "75%", label: "Increase in online reviews" },
                  ]}
                  link={`${study.slug.en}`}
                />
              </div>
            );
          })}
        </div>

        {/* Loading spinner */}
        {loadingMore && (
          <div className="flex justify-center items-center py-6">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}

        {/* No more results message */}
        {!hasMore && filteredStudies.length > 0 && (
          <p className="text-center text-gray-500 my-4">No more case studies</p>
        )}
      </div>
    </div>
  );
};

export default CaseStudies;
