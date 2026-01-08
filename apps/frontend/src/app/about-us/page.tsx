'use client';
import heroImage from "../../assets/our-story/heroes-rarely-do-it-alone.png";
import Profile from "../../assets/our-story/ali-jhaver-profile.png";
import firstImage from "../../assets/our-story/partner-practice-slide-img1.png";
import secondImage from "../../assets/our-story/partner-practice-slide-img2.png";
import thirdImage from "../../assets/our-story/partner-practice-slide-img3.png";
import fourthImage from "../../assets/our-story/partner-practice-slide-img4.png";
import fifthImage from "../../assets/our-story/partner-practice-slide-img5.png";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from 'next/navigation'
import ourVisionSvg from "../../assets/our-story/our-vision-icon.svg";
import visionImage from "../../assets/our-story/our-vision.png";
import ourMissionSvg from "../../assets/our-story/our-mission-icon.svg";
import missionImage from "../../assets/our-story/our-misson.png";
import ourCoreValueSvg from "../../assets/our-story/our-core-values-icon.svg";

import trustSvg from "../../assets/our-story/trust-icon.svg";
import careSvg from "../../assets/our-story/care-icon.svg";
import learnSvg from "../../assets/our-story/learn-icon.svg";

import supportSvg from "../../assets/our-story/spiritsvgs/support-icon.svg";
import peopleSvg from "../../assets/our-story/spiritsvgs/people-icon.svg";
import innovationSvg from "../../assets/our-story/spiritsvgs/innovation-icon.svg";
import resultsSvg from "../../assets/our-story/spiritsvgs/results-icon.svg";
import integritySvg from "../../assets/our-story/spiritsvgs/integrity-icon.svg";
import transparencySvg from "../../assets/our-story/spiritsvgs/transparency-icon.svg";
import ourPeopleImg from "../../assets/our-story/adit-locations-map.png";
import Image from "next/image";
import Link from "next/link";
export default function OurStory() {
  const navigate = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: firstImage,
      title:
        "Most parents want their kids to grow up to become doctors. Why? Because doctors are heroes. Respected, beloved, influential, smart, devilishly good-looking pioneers of medicine who make it their life's work to improve the human condition.",
      description: "",
    },
    {
      image: secondImage,
      title:
        "Our parents wanted us to become doctors too, but we are the wiz kids who geeked out over numbers, programs and bad puns in school.",
      description:
        "You know us, the super loyal and slightly obsessive outside-the-box thinkers who were voted most likely to start tech companies or make elaborate plots for world domination. Well, we sort of grew up to do both.",
    },
    {
      image: thirdImage,
      title:
        "Ten years ago, a group of us got together and decided we wanted to use our tech-savvy, creative problem solving minds to find solutions to real-world troubles that plagued humanity.",
      description:
        "We wanted to be heroes, so we scanned the globe for real-world heroes to see what they were working on. We found dentists, physicians, and people in healthcare answering the call to find solutions and treatments for the things ailing their communities.",
    },
    {
      image: fourthImage,
      title:
        "We quickly realized that we don't need to save the world, because doctors, and the people who support them, are already doing that.",
      description:
        "However, so many practices are overrun with manual systems, dated software, and people pushing paperwork around when they should be doing what they set out to do in the first place - serve their patients.",
    },
    {
      image: fifthImage,
      title:
        "So we did what geeks do best, and engineered a software that automates many of those tasks and makes it easier for the heroes at the heart of humanity to do what they do best. Over time, we became the sidekicks to the heroes who are making the world a better, healthier place. Our cutting-edge software opens the doorway to growth and prosperity and gives doctors the tools they need to succeed, when they need them.  Our all-in-one platform is now the home base for thousands of doctors who want to simplify the time-consuming, painstaking business of running a practice, so they can get back to saving the world.",
      description: "",
    },
  ];

  const trustCareLearn = [
    {
      image: trustSvg,
      title: "Trust",
      description:
        "Our foundation is built on open communication and fueled by an unwavering commitment to earning the trust of everyone we encounter.",
      bgColor: "bg-[#F2FDFF]",
    },
    {
      image: careSvg,
      title: "Care",
      description:
        "We show up every day because, at our core, we care about making a positive impact on each other, our customers, our partnerships, and the world.",
      bgColor: "bg-[#FFF9F3]",
    },
    {
      image: learnSvg,
      title: "Learn",
      description:
        "We don't adapt, we lead the change. As lifelong learners, we crave knowledge that keeps us at the forefront of our industry and nurtures our established expertise.",
      bgColor: "bg-[#EFFFF9]",
    },
  ];

  const spiritTabs = [
    {
      alphabet: "S",
      image: supportSvg,
      title: "Support",
      description:
        "We answer the call when we're needed. We are helpers at our core and we want to leave the world a better place than we found it.",
      iconBgColor: "bg-[#25A8E0]",
      textColor: "#25A8E0",
      bgColor: "bg-[#F2FDFF]",
    },
    {
      alphabet: "P",
      image: peopleSvg,
      title: "People",
      description:
        "We are humans who leverage technology for the betterment of other humans and we have a responsibility to treat each other and our customers with respect and compassion.",
      iconBgColor: "bg-[#FDB913]",
      textColor: "#FDB913",
      bgColor: "bg-[#FFFAEF]",
    },
    {
      alphabet: "I",
      image: innovationSvg,
      title: "Innovation",
      description:
        "We contribute to breakthroughs in our industry. We crave knowledge, feedback and collaboration and are always seeking opportunities to experiment and test our limits.",
      iconBgColor: "bg-[#7348BC]",
      textColor: "#7348BC",
      bgColor: "bg-[#F4EEFF]",
    },
    {
      alphabet: "R",
      image: resultsSvg,
      title: "Results",
      description:
        "We are results-driven, process-oriented, and make data-backed decisions. We hold ourselves accountable and measure success by the success of those we serve.",
      iconBgColor: "bg-[#42C1C7]",
      textColor: "#42C1C7",
      bgColor: "bg-[#F2FDFF]",
    },
    {
      alphabet: "I",
      image: integritySvg,
      title: "Integrity",
      description:
        "We are admired and respected because of our commitment to always do the right thing, even when it's hard, even when no one is watching.",
      iconBgColor: "bg-[#2DDC96]",
      textColor: "#2DDC96",
      bgColor: "bg-[#E6FEFF]",
    },
    {
      alphabet: "T",
      image: transparencySvg,
      title: "Transparency",
      description:
        "We don't cut corners or take short cuts. Our culture is rooted in inclusiveness, diversity, and open communication.",
      iconBgColor: "bg-[#F28820]",
      textColor: "#F28820",
      bgColor: "bg-[#EFFFF9]",
    },
  ];
  const testimonials = [
    {
      name: "Dr. Grant Smith",
      title: "Dentist, Owner",
      practice: "Prairie Village Dental",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
      quote:
        "Adlt offers so many services all under one roof, all managed with one interface. So the second that I saw that it would replace 2, 3, even 4 of our existing systems and put them all together, I was hooked. The notion that is it is as inexpensive as it is was a slam dunk!",
    },
    {
      name: "Jazlyn N.",
      title: "Office Manager",
      practice: "Daily Dental & Braces Bar",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      quote:
        "Adlt goes above and beyond to help our office communicate with our patients from online appointments, appointment reminders, accessible texting communication, online paperwork, and so much more!",
    },
    {
      name: "Dr. Joshua Gascoyne",
      title: "Pediatric Dentist, Owner",
      practice: "Molar Bear Pediatric Dentistry",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
      quote:
        "The positive of working with the Adlt team is that they get things done very efficiently and very effectively and whenever we have a question it gets handled really fast.",
    },
    {
      name: "Allen Sage",
      title: "Director Of Operations",
      practice: "Jackson Square Dental Centre",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
      quote:
        "Overall we love that we went with Adlt. The software is very user friendly and helps up monitor and grow our business. 5 Stars!",
    },
  ];
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen bg-[#E3F7FF] p-4 sm:p-6 md:p-8 lg:p-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Heroes Rarely Do It Alone
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed">
              &quot;We are a melting pot of talented problem solvers dedicated to
              answering the call of humanity&apos;s greatest heroes.&quot;
            </p>

            {/* CEO Info */}
            <div className="flex items-center gap-4 pt-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 overflow-hidden flex items-center justify-center flex-shrink-0">
                <div className="w-full h-full bg-gray-300 rounded-full flex items-center justify-center">
                  <Image
                    src={Profile}
                    alt="Ali Jhaver"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"

                  />
                </div>
              </div>
              <div>
                <p className="text-base sm:text-lg font-semibold text-gray-900">
                  - Ali Jhaver,
                </p>
                <p className="text-base sm:text-lg text-gray-700">
                  CEO of Adlt
                </p>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative flex justify-center items-center mt-8 md:mt-0">
            <Image
              src={heroImage}
              alt="Heroes Rarely Do It Alone"
              loading="lazy"
              width={600}
              height={600}
              className="max-w-full h-auto"
            />
          </div>
        </div>
      </div>

      <div className="min-h-screen m-auto mt-8 flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-center">
          Your Partner In Practice
        </h1>
        <p className="mb-4 text-base sm:text-lg md:text-xl text-center max-w-3xl">
          We are proud to be heroes by association, your trusty sidekick, your
          partner in practice.
        </p>

        <div className="max-w-6xl w-full bg-gradient-to-br from-slate-800 to-teal-900 rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 relative shadow-2xl">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-cyan-400 bg-slate-800/50 backdrop-blur-sm flex items-center justify-center hover:bg-cyan-400/20 transition-all duration-300"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-cyan-400 bg-slate-800/50 backdrop-blur-sm flex items-center justify-center hover:bg-cyan-400/20 transition-all duration-300"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
          </button>

          {/* Content Container */}
          <div className="relative px-8 sm:px-12">
            {/* Image Container */}
            <div className="relative mx-auto mb-6 sm:mb-8 max-w-3xl">
              <Image
                src={slides[currentSlide].image}
                alt=""
                loading="lazy"
                width={600}
                height={600}
                className="w-full h-auto"
              />
            </div>

            {/* Text Content */}
            <div className="text-center text-white space-y-3 sm:space-y-4 px-2">
              <p className="text-base sm:text-lg md:text-xl leading-relaxed max-w-4xl mx-auto">
                {slides[currentSlide].title}
              </p>
              <p className="text-sm sm:text-base md:text-lg leading-relaxed max-w-4xl mx-auto opacity-90">
                {slides[currentSlide].description}
              </p>
            </div>

            {/* Progress Indicator */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
              <div className="flex-1 max-w-xs h-0.5 bg-cyan-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-400 transition-all duration-300 rounded-full"
                  style={{
                    width: `${((currentSlide + 1) / slides.length) * 100}%`,
                  }}
                ></div>
              </div>
              <span className="text-cyan-400 font-medium text-base sm:text-lg">
                {currentSlide + 1}/{slides.length}
              </span>
            </div>

            {/* Dot Indicators */}
            <div className="flex justify-center gap-2 mt-4 sm:mt-6">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "bg-cyan-400 w-6 sm:w-8"
                      : "bg-cyan-800 hover:bg-cyan-600"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Vision */}
        <div className="flex flex-col items-center justify-center mt-12 w-full max-w-4xl">
          <img
            src={ourVisionSvg.src}
            alt="Our Vision"
            loading="lazy"
            className="w-16 h-16 sm:w-20 sm:h-20"
          />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold my-4 text-center">
            Our Vision
          </h1>
          <p className="mb-5 text-center px-4 text-base sm:text-lg">
            To simplify the business of medicine, so doctors and their teams can
            focus on saving the world.
          </p>
          <Image
            src={visionImage}
            alt="Our Vision"
            loading="lazy"
            width={600}
            height={600}
            className="w-full max-w-2xl h-auto"
          />

          {/* Mission */}
          <Image
            src={ourMissionSvg}
            alt="Our Mission"
            loading="lazy"
              width={600}
            height={600}
            className="mt-12 w-16 h-16 sm:w-20 sm:h-20"
          />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold my-4 text-center">
            Our Mission
          </h1>
          <p className="mb-5 text-center px-4 text-base sm:text-lg">
            To tackle the tiresome tasks of running a practice and give the
            heroes of medicine the clarity, resources they need to work smarter,
            not harder.
          </p>
          <Image
            src={missionImage}
            alt="Our Mission"
            loading="lazy"
              width={600}
            height={600}
            className="w-full max-w-2xl h-auto"
          />

          {/* Core Values */}
          <Image
            src={ourCoreValueSvg}
            alt="Our Core Values"
            loading="lazy"
              width={600}
            height={600}
            className="mt-12 w-16 h-16 sm:w-20 sm:h-20"
          />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold my-4 text-center">
            Our Core Values
          </h1>
          <p className="mb-5 text-center px-4 text-base sm:text-lg">
            We&apos;re not doctors, but we have a lot in common with them!
          </p>
        </div>
        {/* Trust Care Learn */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full px-4">
          {trustCareLearn.map((item, index) => (
            <div
              key={index}
              className={`text-center p-6 rounded-2xl md:rounded-3xl shadow-lg ${item.bgColor}`}
            >
              <Image
                src={item.image}
                alt={`${item.title} svg`}
                loading="lazy"
                  width={600}
            height={600}
                className="mx-auto mb-4 w-16 h-16 sm:w-20 sm:h-20"
              />
              <h2 className="text-2xl sm:text-3xl font-semibold mb-2">
                {item.title}
              </h2>
              <p className="text-sm sm:text-base">{item.description}</p>
            </div>
          ))}
        </div>

        {/* SPIRIT Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 w-full mt-8 px-4">
          {spiritTabs.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col items-center text-center p-6 rounded-2xl md:rounded-3xl shadow-lg ${item.bgColor}`}
            >
              {/* Icon Circle */}
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-full ${item.iconBgColor} mb-4`}
              >
                <Image
                  src={item.image}
                  alt={`${item.title} svg`}
                  loading="lazy"
                    width={600}
            height={600}
                  className="w-8 h-8 sm:w-10 sm:h-10"
                />
              </div>

              {/* Alphabet */}
              <span
                className="text-3xl sm:text-4xl font-bold mb-2"
                style={{ color: item.textColor }}
              >
                {item.alphabet}
              </span>

              {/* Title */}
              <h2 className="text-lg sm:text-xl font-bold mb-2">
                {item.title}
              </h2>

              {/* Description */}
              <p className="text-xs sm:text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* our people */}
      <div className="flex flex-col items-center justify-center mt-12 w-full  m-auto px-4">
        <h1 className="text-3xl font-bold my-2">Our People</h1>
        <p>The sun never sets on Adit.</p>
        <p>
          Our growing team of fully remote sidekicks span the globe from North
          America to India.
        </p>
        <Image
          src={ourPeopleImg}
            width={1000}
            height={800}
          alt="Map showing Adit's global presence"
          loading="lazy"
        />
      </div>
      <div className="bg-gradient-to-b from-gray-50 to-white py-10 px-4 sm:px-6 lg:px-8">
        <div className="w-full mx-auto text-center">
          <h1 className="text-3xl font-bold my-2">Our Heroes</h1>
          <p className="max-w-4xl mx-auto">
            Meet the respected, beloved, influential, smart, devilishly
            good-looking pioneers of medicine who make it their life’s work to
            improve the human condition.
          </p>
          <p>It is our honor to serve them!</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 flex flex-col items-center text-center"
              >
                {/* Profile Image */}
                <div className="mb-6">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                      width={600}
            height={600}
                    className="w-32 h-32 rounded-full object-cover border-4 border-gray-100 shadow-md"
                    loading="lazy"
                  />
                </div>

                {/* Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {testimonial.name}
                </h3>

                {/* Title */}
                <p className="text-sm font-semibold text-gray-700 mb-1">
                  {testimonial.title}
                </p>

                {/* Practice Name */}
                <p className="text-sm font-medium text-gray-600 mb-6">
                  {testimonial.practice}
                </p>

                {/* Quote */}
                <p className="text-sm text-gray-700 leading-relaxed">
                  {testimonial.quote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full flex justify-center mt-8">
        <Link href="/reviews">
         <button
          className="bg-orange hover:bg-primary/80 text-white font-bold py-4 px-6 rounded-full"
        >
          More Reviews
        </button>
        </Link>
       
      </div>
    </div>
  );
}
