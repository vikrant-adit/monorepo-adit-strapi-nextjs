/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState, useEffect, useRef } from "react";
import "../../styles/Navbar.css";
import { Menu, X } from "lucide-react";
import MenuDropdown from "./MenuDropdown";
import MobileDrawerSection from "./MobileDrawerSection";
import aditLogo from "../../assets/logo.png";
import aiAditLogo from "../../assets/adit-ai/adit-ai-logo.svg";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import GlobalPromo from "@/blocks/GlobalPromo/component.client";
import ClientOnly from "@/components/ClientOnly";
import Link from "next/link";

// import config from "@/lib/config";
type DropdownMenu =
  | "industry"
  | "products"
  | "enterprise"
  | "resources"
  | "aboutus"
  | "roiCalculator"
  | "aditai"
  | null;
const apiUrl = (process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL ?? "").replace(/\/$/, "");

export default function Navbar() {
  const isClient = typeof window !== "undefined";
  const lastScrollY = useRef<number>(isClient ? window.scrollY : 0);
  const ticking = useRef(false);
  const showRef = useRef<boolean>(true);
  const router = useRouter();
  const [activeDropdown, setActiveDropdown] = useState<DropdownMenu>(null);
  const [showNavbar, setShowNavbar] = useState<boolean>(true);
  const [sideMenuOpen, setSideMenuOpen] = useState<boolean>(false);
  const [promos, setPromos] = useState<any[]>([]);

  const pathname = usePathname();
  const isAiRoute = pathname?.startsWith("/call-intelligence") ?? false;

  // Mobile drawer accordion states (grouped)
  const [drawerOpen, setDrawerOpen] = useState<Record<string, boolean>>({
    industry: false,
    product: false,
    enterprise: false,
    resources: false,
    about: false,
  });

  // keep a ref of showNavbar so scroll handler doesn't re-subscribe on every change
  useEffect(() => {
    showRef.current = showNavbar;
  }, [showNavbar]);

  // throttle scroll listener
  useEffect(() => {
    if (!isClient) return;

    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      window.requestAnimationFrame(() => {
        const scY = window.scrollY;
        if (scY < 50) {
          if (!showRef.current) setShowNavbar(true);
        } else if (scY > lastScrollY.current) {
          if (showRef.current) setShowNavbar(false);
        } else {
          if (!showRef.current) setShowNavbar(true);
        }
        lastScrollY.current = scY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isClient]);

  // close drawer on Escape
  useEffect(() => {
    if (!isClient) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && sideMenuOpen) setSideMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sideMenuOpen, isClient]);

  // lock body scroll when drawer is open
  useEffect(() => {
    if (!isClient) return;
    document.body.style.overflow = sideMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sideMenuOpen, isClient]);

  useEffect(() => {
    if (!apiUrl) {
      console.warn("NEXT_PUBLIC_LOCAL_API_BASE_URL is not set; skipping promos fetch");
      return;
    }
    let mounted = true;

    const fetchPromos = async () => {
      try {
      
         const headers: Record<string, string> = {
      "Accept": "application/json",
      "Content-Type": "application/json",
    };
          headers["Authorization"] = `Bearer ${process.env.NEXT_PUBLIC_LOCAL_AUTH_TOKEN}`;
  const resp = await fetch(
          `${apiUrl}/global-promos?filters[active][$eq]=true&populate=*`,
          { method: "GET",
            headers
           }
        );
        if (resp.ok) {
          const json = await resp.json();
          if (mounted) setPromos(json?.data ?? []);
        } else if (resp.status === 403) {
          console.warn("GlobalPromos fetch returned 403 Forbidden — skipping promos");
          if (mounted) setPromos([]);
        } else {
          const text = await resp.text().catch(() => "");
          console.warn("GlobalPromos fetch returned", resp.status, text);
          if (mounted) setPromos([]);
        }
      } catch (err) {
        console.warn("Failed to fetch global-promos:", err);
        if (mounted) setPromos([]);
      }
    };
    fetchPromos();
    return () => {
      mounted = false;
    };
  }, []);

  const promo = promos?.[0];
  const isActive = promo?.active;

  type DropdownItem = { label: string; path?: string };
  type DropdownCategory = {
    title: string;
    path?: string;
    items: DropdownItem[];
  };

  const DropdownOptions: Record<string, DropdownCategory> = {
    "Centralize Communications": {
      title: "Centralize Communications",
      path: "/dental-patient-communication-software",
      items: [
        { label: "Adit Voice", path: "/dental-voip-phone-system" },
        { label: "Texting", path: "/hipaa-compliant-texting-dentists" },
        { label: "Email", path: "/email-marketing-dentists" },
        // { label: "Call Tracking", path: "/call-tracking" },
        { label: "Internal Chat", path: "/instant-dental-office-messaging" },
        { label: "eFax", path: "/efaxes" },
        {
          label: "Mobile App",
          path: "/dental-practice-management-mobile-app",
        },
      ],
    },
    "Streamline Operations": {
      title: "Streamline Operations",
      path: "/dental-office-operations-system",
      items: [
        { label: "Digital Forms", path: "/online-dental-patient-form" },
        {
          label: "Online Scheduling",
          path: "/dental-appointment-scheduling-softwares",
        },
        { label: "Reminders", path: "/dental-appointment-reminder-software" },
        { label: "Insurance Verification", path: "/insurance-verification" },
        {
          label: "Pozative Reviews",
          path: "/dental-reputation-management-software",
        },
        {
          label: "Tasks",
          path: "/tasks",
        },
      ],
    },
    "Boost Production": {
      title: "Boost Production",
      path: "/boost-production",
      items: [
        {
          label: "Practice Analytics",
          path: "/dental-practice-analytics-software",
        },
        { label: "Treatment Plans", path: "/treatment-plan" },
        { label: "CareCredit", path: "/carecredit" },
        { label: "Patient Recall", path: "/dental-recall-system" },
        { label: "Adit Pay", path: "/dental-billing-software" },
      ],
    },
    "Acquire More Patients": {
      title: "Acquire More Patients",
      path: "/acquire-more-patients",
      items: [
        {
          label: "Website Design",
          path: "/dental-marketing-company#website-design",
        },
        { label: "SEO", path: "/dental-marketing-company#seo" },
        {
          label: "Email Marketing",
          path: "/dental-marketing-company#email-marketing",
        },
        { label: "Google Ads", path: "/dental-marketing-company#google-ads" },
        { label: "Meta Ads", path: "/dental-marketing-company#meta-ads" },
      ],
    },
  };

  return (
    // <header
    // className={`navbar ${showNavbar ? "nav--main" : "navbar--hidden"} ${
    //isAiRoute ? "navbar--ai" : ""
    //}`}
    //> */}

    <header
      className={`navbar ${showNavbar ? "nav--main" : "navbar--hidden"} 
      ${isAiRoute ? "navbar--ai" : ""}`}
    >
      {promo && isActive && (
        <ClientOnly>
          <GlobalPromo
            title={promo.title}
            message={promo.subtitle}
            countdownDays={promo.showOfferDuration ? promo.countdownDays : 0}
            backgroundColor={
              promo.backgroundColor == null
                ? promo.backgroundImg?.url
                : promo.backgroundColor
            }
            promoImage={promo.promoImage?.url}
            colorSubTitle={promo.colorSubTitle}
            colorTitle={promo.colorTitle}
            ctaText={promo.ctaText}
          />
        </ClientOnly>
      )}
      <div className="flex flex-row justify-between py-2 px-4">

<h1 className="logo">
  <Link href="/" aria-label="Go to homepage">
    <Image
      src={isAiRoute ? aiAditLogo : aditLogo}
      width={isAiRoute ? 40 : 80}
      height={isAiRoute ? 40 : 80}
      alt="Adit Logo"
      priority={false}
    />
  </Link>
</h1>


        <div className="nav-background">
          <nav className="nav-links" aria-label="Primary navigation">
            <MenuDropdown
              id="products"
              label="Product"
              isOpen={activeDropdown === "products"}
              onOpen={(id) => setActiveDropdown(id as DropdownMenu)}
              className="product-suite"
              ariaLabel="Open Product Suite menu"
            >
              <div className="product-suite-grid">
                {Object.entries(DropdownOptions).map(
                  ([categoryKey, category]) => (
                    <div
                      key={categoryKey}
                      className={`product-suite-column ${categoryKey
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      <h4
                        className={`category-title category-${categoryKey
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        onClick={() => {
                          if (category.path) router.push(category.path);
                        }}
                        role={category.path ? "link" : undefined}
                        style={{
                          cursor: category.path ? "pointer" : undefined,
                        }}
                      >
                        {category.title}
                      </h4>
                      <ul>
                        {category.items.map((item, i) => (
                          <li
                            key={i}
                            className={`item-li item-${item.label
                              .toLowerCase()
                              .replace(/\s+/g, "-")}`}
                            onClick={() => {
                              if (item.path) router.push(item.path);
                            }}
                            role={item.path ? "link" : undefined}
                            style={{
                              cursor: item.path ? "pointer" : undefined,
                            }}
                          >
                            {item.label}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                )}
              </div>
            </MenuDropdown>
            <MenuDropdown
              id="aditai"
              label="Adit AI"
              isOpen={activeDropdown === "aditai"}
              onOpen={(id) => setActiveDropdown(id as DropdownMenu)}
              ariaLabel="Open aditai menu"
            >
              <a
                onClick={() => router.push("/call-intelligence")}
                aria-label="aditai - AICall"
              >
                <div className="flex flex-col w-[500px]">
                  <h1 className="font-bold "> AI Call Intelligence</h1>
                  <p className="text-[black]">
                    AI Call Intelligence Adit AI listens to your calls and
                    recovers missed bookings, automates follow-ups, flags
                    unhappy patients, and scores staff performance so you
                    capture every opportunity and deliver better patient
                    experiences.
                  </p>
                </div>
              </a>
              <a
                className="no-hover pointer-events-none cursor-default "
                aria-label="aditai - AIFrontDesk"
              >
                <div className="flex flex-col w-[500px]">
                  <h1 className="font-bold">
                    {" "}
                    AI Front Desk{" "}
                    <span className="text-[8px] font-semibold relative bg-[#F4891F] rounded-l-[2px] text-white inline-block align-top ml-[3px] px-[3px] pr-[6px] leading-[13px] h-[13px]">
                      Coming Soon
                    </span>
                  </h1>
                  <p className="text-[black]">
                    Leverage Adit AI to handle inbound calls by talking to your
                    patients, understanding their needs, and delivering patient
                    care consistent with your standards.
                  </p>
                </div>
              </a>
              <a
                className="no-hover pointer-events-none cursor-default "
                aria-label="aditai - AIRecare"
              >
                <div className="flex flex-col w-[500px]">
                  <h1 className="font-bold">
                    {" "}
                    AI Recare
                    <span className="text-[8px] font-semibold relative bg-[#F4891F] rounded-l-[2px] text-white inline-block align-top ml-[3px] px-[3px] pr-[6px] leading-[13px] h-[13px]">
                      Coming Soon
                    </span>
                  </h1>
                  <p className="text-[black]">
                    Adit AI fills your schedule by outbound reach via voice and
                    text with your patients with intent to schedule them and
                    deliver a superior patient experience.
                  </p>
                </div>
              </a>
            </MenuDropdown>

            <MenuDropdown
              id="industry"
              label="Industry"
              isOpen={activeDropdown === "industry"}
              onOpen={(id) => setActiveDropdown(id as DropdownMenu)}
              ariaLabel="Open Industry menu"
            >
              <a href="dental" aria-label="Industry - Dental">
                Dental
              </a>
              <a href="optometry" aria-label="Industry - Optometry">
                Optometry
              </a>
              <a href="chiropractic" aria-label="Industry - Chiropractic">
                Chiropractic
              </a>
              <a href="orthodontics" aria-label="Industry - Orthodontics">
                Orthodontics
              </a>
            </MenuDropdown>
            {/* <MenuDropdown
            id="enterprise"
            label="Enterprise"
            isOpen={activeDropdown === "enterprise"}
            onOpen={(id) => setActiveDropdown(id as DropdownMenu)}
            ariaLabel="Open Enterprise menu"
          >
            <a href="#" aria-label="Enterprise - DSO">
              DSO
            </a>
            <a href="#" aria-label="Enterprise - OSO">
              OSO
            </a>
          </MenuDropdown> */}
            <a
              onClick={() => router.push("/enterprise")}
              className="cursor-pointer"
              aria-label="Enterprise"
            >
              Enterprise
            </a>
            {/* Pricing */}
            <a
              onClick={() => router.push("/pricing")}
              className="cursor-pointer"
              aria-label="Pricing"
            >
              Pricing
            </a>

            <MenuDropdown
              id="resources"
              label="Resources"
              isOpen={activeDropdown === "resources"}
              onOpen={(id) => setActiveDropdown(id as DropdownMenu)}
              ariaLabel="Open Resources menu"
            >
               <a
                onClick={() => router.push("/welcome-to-the-new-adit")}
                aria-label="Resources - The New Adit"
              >
                The New Adit
              </a>
              <a
                onClick={() => router.push("/case-studies")}
                aria-label="Resources - Case Studies"
              >
                Case Studies
              </a>
                <a
                href="#"
                onClick={() => router.push("/testimonials")}
                aria-label="About Us - Testimonials"
              >
                Testimonials
              </a>
              {/* <a
                onClick={() => router.push("/roi-calculator")}
                aria-label="Pricing"
                className="cursor-pointer"
              >
                ROI Calculator
              </a> */}
              <a
                onClick={() => router.push("/video-reel")}
                aria-label="Resources - Video Reel"
              >
                Video Reel
              </a>
              <a
                onClick={() => router.push("/blog")}
                aria-label="Resources - Blog"
              >
                Blog
              </a>
              <a
                onClick={() => router.push("/dental-success-ebooks")}
                aria-label="Resources - E-books"
              >
                E-books
              </a>
              <a
                onClick={() => router.push("/stories")}
                aria-label="Resources - Stories"
              >
                Stories
              </a>
              <a aria-label="Resources - Webinars">Webinars</a>
              <a
                onClick={() => router.push("/podcast")}
                aria-label="Resources - Podcasts"
              >
                Podcasts
              </a>
              <a
                onClick={() => router.push("/press-release")}
                aria-label="Resources - Press Releases"
              >
                Press Releases
              </a>
              <a
                onClick={() =>
                  router.push("/free-dental-business-name-generator-tool")
                }
                aria-label="Resources - Practice Name Generator"
              >
                Practice Name Generator
              </a>
            </MenuDropdown>

            <MenuDropdown
              id="aboutus"
              label="About Us"
              isOpen={activeDropdown === "aboutus"}
              onOpen={(id) => setActiveDropdown(id as DropdownMenu)}
              ariaLabel="Open About Us menu"
            >
              <a
                onClick={() => router.push("/about-us")}
                aria-label="About Us - Our Story"
              >
                Our Story
              </a>

              <a
                href="#"
                onClick={() => router.push("/dental-practice-management-tools")}
                aria-label="About Us - Adit Platform"
              >
                Adit Platform
              </a>

              <a
                onClick={() => router.push("/integrations")}
                aria-label="About Us - Integrations"
              >
                Integrations
              </a>
              <a
                onClick={() => router.push("/reviews")}
                aria-label="About Us - Reviews"
              >
                Reviews
              </a>
              {/* <a
                href="#"
                onClick={() => router.push("/testimonials")}
                aria-label="About Us - Testimonials"
              >
                Testimonials
              </a> */}
              <a
                onClick={() => router.push("/careers")}
                aria-label="About Us - Careers"
              >
                Careers
              </a>
              <a
                href="#"
                onClick={() =>
                  router.push("/referral-program-dental-practices")
                }
                aria-label="About Us - Refer A Friend"
              >
                Refer A Friend
              </a>
              <a
                onClick={() => router.push("/contact-us")}
                aria-label="About Us - Contact"
              >
                Contact
              </a>
            </MenuDropdown>
          </nav>
        </div>

        <div className="sign-in-btn-menu">
          <Link href={'https://app.adit.com/auth/login'} className="signin-btn" aria-label="Sign in">
            Sign In
          </Link>
          <div className="nav-background-right">
            <button
              className="menu-icon"
              aria-label="Open menu"
              onClick={() => setSideMenuOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>

        {/* overlay */}
        <div
          className={`side-overlay ${sideMenuOpen ? "open" : ""}`}
          onClick={() => setSideMenuOpen(false)}
          role="button"
          tabIndex={0}
          aria-label="Close menu overlay"
        />

        {/* Side Drawer */}
        <aside
          className={`side-drawer ${sideMenuOpen ? "open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
        >
          <button
            className="close-btn"
            aria-label="Close menu"
            onClick={() => setSideMenuOpen(false)}
          >
            <X />
          </button>

          <nav className="drawer-nav">
            <MobileDrawerSection
              label="Industry"
              isOpen={!!drawerOpen.industry}
              toggle={() =>
                setDrawerOpen((s) => ({ ...s, industry: !s.industry }))
              }
              ariaId="drawer-industry-sub"
            >
              <a href="#" aria-label="Drawer - Dental">
                Dental
              </a>
              <a href="#" aria-label="Drawer - Optometry">
                Optometry
              </a>
              <a href="#" aria-label="Drawer - Chiropractic">
                Chiropractic
              </a>
              <a href="#" aria-label="Drawer - Orthodontics">
                Orthodontics
              </a>
            </MobileDrawerSection>

            <MobileDrawerSection
              label="Product Suite"
              isOpen={!!drawerOpen.product}
              toggle={() =>
                setDrawerOpen((s) => ({ ...s, product: !s.product }))
              }
              ariaId="drawer-product-sub"
            >
              {Object.entries(DropdownOptions).map(
                ([categoryKey, category]) => (
                  <div key={categoryKey} style={{ marginBottom: 8 }}>
                    <strong
                      onClick={() => {
                        if (category.path) router.push(category.path);
                      }}
                      style={{ cursor: category.path ? "pointer" : undefined }}
                    >
                      {category.title}
                    </strong>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        marginTop: 6,
                      }}
                    >
                      {category.items.map((item) => (
                        <a
                          key={item.label}
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            if (item.path) router.push(item.path);
                          }}
                        >
                          {item.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )
              )}
            </MobileDrawerSection>

            <MobileDrawerSection
              label="Enterprise"
              isOpen={!!drawerOpen.enterprise}
              toggle={() =>
                setDrawerOpen((s) => ({ ...s, enterprise: !s.enterprise }))
              }
              ariaId="drawer-enterprise-sub"
            >
              <a href="#" aria-label="Drawer - DSO">
                DSO
              </a>
              <a href="#" aria-label="Drawer - OSO">
                OSO
              </a>
            </MobileDrawerSection>

            <a className="drawer-link" href="#" aria-label="Drawer - Pricing">
              Pricing
            </a>

            <MobileDrawerSection
              label="Resources"
              isOpen={!!drawerOpen.resources}
              toggle={() =>
                setDrawerOpen((s) => ({ ...s, resources: !s.resources }))
              }
              ariaId="drawer-resources-sub"
            >
              <a href="#" aria-label="Drawer - Case Studies">
                Case Studies
              </a>
              <a href="#" aria-label="Drawer - Video Reel">
                Video Reel
              </a>
              <a href="#" aria-label="Drawer - Blog">
                Blog
              </a>
              <a href="#" aria-label="Drawer - E-books">
                E-books
              </a>
              <a href="#" aria-label="Drawer - Stories">
                Stories
              </a>
              <a href="#" aria-label="Drawer - Webinars">
                Webinars
              </a>
              <a href="#" aria-label="Drawer - Podcasts">
                Podcasts
              </a>
              <a href="#" aria-label="Drawer - Press Releases">
                Press Releases
              </a>
              <a href="#" aria-label="Drawer - Practice Name Generator">
                Practice Name Generator
              </a>
            </MobileDrawerSection>

            <MobileDrawerSection
              label="About Us"
              isOpen={!!drawerOpen.about}
              toggle={() => setDrawerOpen((s) => ({ ...s, about: !s.about }))}
              ariaId="drawer-about-sub"
            >
              <a href="#" aria-label="Drawer - Our Story">
                Our Story
              </a>
              <a href="#" aria-label="Drawer - Adit Platform">
                Adit Platform
              </a>
              <a href="#" aria-label="Drawer - Integrations">
                Integrations
              </a>
              <a
                onClick={() => router.push("/reviews")}
                aria-label="Drawer - Reviews"
              >
                Reviews
              </a>
              <a href="#" aria-label="Drawer - Testimonials">
                Testimonials
              </a>
              <a href="#" aria-label="Drawer - Careers">
                Careers
              </a>
              <a href="#" aria-label="Drawer - Refer A Friend">
                Refer A Friend
              </a>
              <a href="#" aria-label="Drawer - Contact">
                Contact
              </a>
            </MobileDrawerSection>
          </nav>
        </aside>
      </div>
    </header>
  );
}
