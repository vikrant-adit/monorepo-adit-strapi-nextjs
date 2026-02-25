/* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";
// import React from "react";
// import Link from "next/link";
// import { Mail, Clock, Phone } from "lucide-react";
// import Image from "next/image";

// const Footer: React.FC = () => {
//   const aditLinks = [
//     { label: "Integrations", route: "/integrations" },
//     { label: "Pricing", route: "/pricing" },
//     { label: "About Adit", route: "/about-us" },
//     { label: "Case Studies", route: "/case-studies" },
//     { label: "Reviews", route: "/reviews" },
//     { label: "Testimonials", route: "/testimonials" },
//     { label: "Video Reel", route: "/video-reel" },
//     { label: "Blog", route: "/blog" },
//     { label: "Careers", route: "/careers" },
//     { label: "Contact", route: "/contact-us" },
//     { label: "Refer a Friend", route: "/referral-program-dental-practices" },
//   ];

//   const products = [
//     {
//       title: "Centralize Communications",
//       route: "/dental-patient-communication-software",
//       items: [
//         { label: "Adit Voice", route: "/dental-voip-phone-system" },
//         { label: "Patient Texting", route: "/hipaa-compliant-texting-dentists" },
//         { label: "Email Campaigns", route: "/email-marketing-dentist" },
//         { label: "Call Tracking", route: "/call-tracking" },
//         { label: "Internal Chat", route: "/instant-dental-office-messaging" },
//         { label: "eFax", route: "/efaxes" },
//         { label: "Mobile App", route: "/dental-practice-management-mobile-app" },
//       ],
//     },
//     {
//       title: "Streamline Operations",
//       route: "/dental-office-operations-system",
//       items: [
//         { label: "Digital Forms", route: "/online-dental-patient-forms" },
//         { label: "Online Scheduling", route: "/dental-appointment-scheduling-software" },
//           { label: "Reminders", route: "/dental-appointment-reminder-software" },
//           { label: "Insurance Verifications", route: "/insurance-verification" },
//         { label: "Pozative Reviews", route: "/dental-reputation-management-software" },

//         { label: "Tasks", route: "/tasks" },
//       ],
//     },
//     {
//       title: "Boost Production",
//       route: "/boost-production",
//       items: [
//         { label: "Practice Analytics", route: "/dental-practice-analytics-software" },
//         { label: "Treatment Plans", route: "/treatment-plans" },
//         { label: "CareCredit", route: "/carecredit" },
//         { label: "Patient Recall", route: "/dental-recall-system" },
//         { label: "Adit Pay", route: "/dental-billing-software" },
//       ],
//     },
//     {
//       title: "Acquire More Patients",
//       route: "/acquire-more-patients",
//       items: [
//         { label: "Website Design", route: "/dental-marketing-company" },
//         { label: "SEO", route: "/dental-marketing-company" },
//         { label: "Email Marketing", route: "/dental-marketing-company" },
//         { label: "Google Ads", route: "/dental-marketing-company" },
//         { label: "Meta Ads", route: "/dental-marketing-company" },
//         { label: "Advanced Reporting", route: "/dental-marketing-company" },
//       ],
//     },
//   ];

//   const industries = [
//     { label: "Dental", route: "/dental" },
//     { label: "Optometry", route: "/optometry" },
//     { label: "Chiropractic", route: "/chiropractic" },
//     { label: "Orthodontics", route: "/orthodontics" },
//   ];
//   const enterprise = ["DSO", "OSO"];

//   return (
//     <footer className="bg-[#F5FCFF] text-[#06263a] text-sm py-12 z-10 position-relative">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
//           {/* Left: Logo, contact, download */}
//           <div className="md:col-span-4">
//             <div className="mb-6">
//               <Image
//                 src="http://localhost:1337/uploads/logo_9fe8b06174.svg"
//                 width={100}
//                 height={100}
//                 alt="Adit"
//                 className="w-36"
//                 loading="lazy"
//               />
//               <p className="text-[0.95rem] text-slate-600 mt-3">
//                 The All In One AI-Powered Platform
//               </p>
//             </div>

//             <div className="grid grid-cols-3 items-center bg-white rounded-xl border border-slate-200 overflow-hidden">
//               <div className="p-4 text-center border-r border-slate-100">
//                 <Mail className="text-orange-500 mx-auto" />
//                 <p className="text-xs text-slate-600 mt-2">Email</p>
//                 <a href="mailto:info@adit.com" className="block text-blue-600">
//                   info@adit.com
//                 </a>
//               </div>
//               <div className="p-4 text-center border-r border-slate-100">
//                 <Clock className="text-orange-500 mx-auto" />
//                 <p className="text-xs text-slate-600 mt-2">Support Hours</p>
//                 <p className="text-xs font-semibold">7 AM CST to 7 PM CST</p>
//               </div>
//               <div className="p-4 text-center">
//                 <Phone className="text-orange-500 mx-auto" />
//                 <p className="text-xs text-slate-600 mt-2">Call</p>
//                 <p className="text-xs font-semibold">(832) 225-8865</p>
//               </div>
//             </div>

//             <div className="mt-6">
//               <h4 className="font-semibold mb-3">Download our App on</h4>

//               <div className="flex gap-3 items-center">
//                 <a
//                   href="https://play.google.com/store/apps/details?id=com.adit.app"
//                   className="inline-flex items-center gap-3 bg-orange-500 text-white px-5 py-3 rounded-full shadow hover:bg-orange-600 transition"
//                 >
//                   <svg
//                     width="18"
//                     height="18"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     className="opacity-90"
//                   >
//                     <path
//                       d="M4 12c0-4 3-6 8-6s8 2 8 6-3 6-8 6S4 16 4 12z"
//                       fill="currentColor"
//                     />
//                   </svg>
//                   <span className="font-semibold">Google Play</span>
//                 </a>

//                 <a
//                   href="#"
//                   className="inline-flex items-center gap-3 border border-orange-400 text-orange-600 px-5 py-3 rounded-full hover:bg-orange-50 transition"
//                 >
//                   <svg
//                     width="18"
//                     height="18"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     className="opacity-90"
//                   >
//                     <path
//                       d="M12 3c-1.6 0-3 1.3-3 3 0 1.5 1.2 3 3 3s3-1.5 3-3c0-1.7-1.4-3-3-3z"
//                       fill="currentColor"
//                     />
//                   </svg>
//                   <span className="font-semibold">App Store</span>
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* Middle: Adit links & Industries/Enterprise */}
//           <div className="md:col-span-4">
//             <div className="grid grid-cols-2 gap-6">
//               <div>
//                 <h4 className="text-[#0890d2] font-semibold mb-3">Adit</h4>
//                 <ul className="space-y-2">
//                   {aditLinks.map((item, i) => (
//                     <li key={i}>
//                       <Link
//                         href={item.route}
//                         className="cursor-pointer text-slate-700 hover:text-[#0890d2]"
//                       >
//                         {item.label}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <div>
//                 <h4 className="text-[#0890d2] font-semibold mb-3">
//                   Industries
//                 </h4>
//                 <ul className="space-y-2">
//                   {industries.map((it, idx) => (
//                     <li key={idx}>
//                       <Link
//                         href={it.route}
//                         className="cursor-pointer text-slate-700 hover:text-[#0890d2]"
//                       >
//                         {it.label}
//                       </Link>
//                     </li>
//                   ))}

//                   <li className="mt-3">
//                      <Link
//                         href='/enterprise'
//                         className="cursor-pointer text-slate-700 hover:text-[#0890d2]"
//                       >
//                     <h4 className="text-[black] font-semibold mb-3">
//                       Enterprise
//                     </h4>
//                     </Link>
//                     {/* <ul className="mt-2 space-y-1 text-slate-700">
//                       {enterprise.map((e, idx) => (
//                         <li
//                           key={idx}
//                           className="cursor-pointer hover:text-[#0890d2]"
//                         >
//                           {e}
//                         </li>
//                       ))}
//                     </ul> */}
//                   </li>
//                 </ul>
//                  <Link
//                         href='/call-intelligence'
//                         className="cursor-pointer text-slate-700 hover:text-[#0890d2]"
//                       >
//                           <h4 className="text-[black] cursor-pointer font-semibold mt-2">
//                   Adit AI
//                 </h4>
//                       </Link>

//                 {/* <h4 className="text-[black] cursor-pointer font-semibold mt-2">
//                   ROI Calculator
//                 </h4> */}
//                  <Link
//                         href='/local-rank-checker'
//                         className="cursor-pointer text-slate-700 hover:text-[#0890d2]"
//                       >
//                 <h4 className="text-[black] cursor-pointer font-semibold mt-2">
//                   Rank Checker
//                 </h4>
//                 </Link>
//               </div>
//             </div>
//           </div>

//           {/* Right: Products (4 columns stacked) */}
//           <div className="md:col-span-4">
//             <h1 className="text-[#0890d2] font-semibold mb-3"> Products</h1>
//             <div className="grid grid-cols-2  gap-6">
//               {products.map((col, idx) => (
//                 <div key={idx}>
//                   <Link href={col.route}>
//                     <h4 className="text-[black] cursor-pointer font-semibold mb-3">
//                       {col.title}
//                     </h4>
//                   </Link>
//                   <ul className="space-y-2">
//                     {col.items.map((it, i) => (
//                       <Link key={i} href={it.route}>
//                         <li
//                           key={i}
//                           className="cursor-pointer text-slate-700 hover:text-[#0890d2]"
//                         >
//                           {it.label}
//                         </li>
//                       </Link>
//                     ))}
//                   </ul>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Bottom bar */}
//         <div className="mt-10 border-t border-slate-200 pt-6 flex flex-col md:flex-row items-center md:justify-between gap-4">
//           <div className="text-slate-700">
//             © 2025 Adit. All Rights Reserved.
//           </div>

//           <div className="flex flex-wrap items-center gap-4 text-slate-700">
//             <Link href="/" className="hover:text-[#0890d2]">
//               Terms of Use
//             </Link>
//             <span className="opacity-40">|</span>
//             <Link href="/" className="hover:text-[#0890d2]">
//               Privacy Policy
//             </Link>
//             <span className="opacity-40">|</span>
//             <Link href="/" className="hover:text-[#0890d2]">
//               Cookie Policy
//             </Link>
//             <span className="opacity-40">|</span>
//             <Link href="/" className="hover:text-[#0890d2]">
//               Return Policy
//             </Link>
//           </div>

//           <div className="flex items-center gap-3">
//             {[
//               ["https://www.facebook.com/aditadv", "fa-facebook-f"],
//               ["https://x.com/aditadv", "fa-x-twitter"],
//               ["https://www.instagram.com/adit_adv/", "fa-instagram"],
//               [
//                 "https://www.linkedin.com/company/dental-software",
//                 "fa-linkedin-in",
//               ],
//               [
//                 "https://www.youtube.com/channel/UCht4NnnAAZXk6Y6CbpHmOJg",
//                 "fa-youtube",
//               ],
//             ].map(([href, icon], idx) => (
//               <a
//                 key={idx}
//                 href={href}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="bg-[#f57c00] text-white w-7 h-7 flex items-center justify-center rounded-full text-[0.8rem] hover:bg-[#25A8E0] transition"
//               >
//                 <i className={`fa-brands ${icon}`}></i>
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
"use client";
import { Mail, Clock, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { resolveImageUrl } from "@/lib/imageResolver";

export default function Footer({ footer }: any) {
  if (!footer) return null;

  const productColumn = footer.columns?.find(
    (col: any) => col.title === "Product",
  );

  const otherColumns = footer.columns?.filter(
    (col: any) => col.title !== "Product",
  );

  return (
    <footer className="bg-[#eef3f7] text-[#0f172a]">
      {/* MAIN SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16">
        {/* LEFT BRAND SECTION */}
        <div>
          {/* Logo */}
          {footer.logo?.url && (
            <Image
              src={resolveImageUrl(footer.logo.url)}
              alt="Logo"
              width={140}
              height={40}
            />
          )}

          {/* Tagline */}
          <p className="mt-4 text-gray-600 text-sm leading-relaxed">
            {footer.tagline}
          </p>

          {/* CONTACT BOX */}

          {/* CONTACT BOX */}
          <div className="mt-6 border border-[#25A8E0]/30 rounded-xl overflow-hidden">
            <div className="grid grid-cols-3 text-center divide-x">
              <div className="py-4 px-2 flex flex-col items-center">
                <Mail className="text-orange-500 mb-2" size={18} />
                <div className="text-xs text-gray-500">Email:</div>
                <div className="text-sm font-medium">info@adit.com</div>
              </div>

              <div className="py-4 px-2 flex flex-col items-center">
                <Clock className="text-orange-500 mb-2" size={18} />
                <div className="text-xs text-gray-500">Support Hours:</div>
                <div className="text-sm font-medium">7 AM CST to 7 PM CST</div>
              </div>

              <div className="py-4 px-2 flex flex-col items-center">
                <Phone className="text-orange-500 mb-2" size={18} />
                <div className="text-xs text-gray-500">Call:</div>
                <div className="text-sm font-medium">(832) 225-8865</div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT LINKS SECTION */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
  {/* COLUMN 1 */}
  <div className="flex flex-col gap-10">
    {footer.columns
      ?.filter(
        (col: any) =>
          col.title === "Adit" 
      )
      .map((column: any) => (
        <div key={column.id}>
          <h3 className="font-semibold mb-4">{column.title}</h3>

          <div className="flex flex-col gap-2">
            {column.links?.map((link: any) => (
              <Link key={link.id} href={link.href || "#"} className="text-gray-600 hover:text-orange-500 text-sm">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ))}
  </div>


  {/* COLUMN 2 */}
  <div className="flex flex-col gap-10">
    {footer.columns
      ?.filter(
        (col: any) =>
          col.title === "Adit AI" || col.title === "Industry" || col.title === null
      )
      .map((column: any) => (
        <div key={column.id}>
          <h3 className="font-semibold mb-4">{column.title}</h3>

          <div className="flex flex-col gap-2">
            {column.links?.map((link: any) => (
              <Link key={link.id} href={link.href || "#"} className="text-gray-600 hover:text-orange-500 text-sm">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ))}
  </div>


  {/* COLUMN 3 — PRODUCT */}
  {footer.columns
    ?.filter((col: any) => col.title === "Product")
    .map((productColumn: any) => (
      <div key={productColumn.id}>

        <h3 className="font-semibold mb-4">{productColumn.title}</h3>

        <div className="grid grid-cols-2 gap-x-12 gap-y-8">

          {productColumn.links?.map((group: any) => (
            <div key={group.id}>

              <Link
                href={group.href || "#"}
                className="font-semibold text-sm hover:text-orange-500 block mb-2"
              >
                {group.label}
              </Link>

              <div className="flex flex-col gap-1">
                {group.children?.map((child: any) => (
                  <Link
                    key={child.id}
                    href={child.href || "#"}
                    className="text-gray-600 hover:text-orange-500 text-sm"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>
    ))}

</div>
      </div>

      {/* BOTTOM BAR */}
      {/* BOTTOM BAR */}
      <div className="border-t border-gray-300 mt-10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* COPYRIGHT */}
          <div className="text-sm text-gray-500">
            © 2026 Adit. All Rights Reserved.
          </div>

          {/* LEGAL LINKS */}
          <div className="flex gap-4 text-sm text-gray-600">
            <Link href="/terms-of-use" className="hover:text-orange-500">
              Terms of Use
            </Link>

            <span className="text-gray-400">|</span>

            <Link href="/privacy-policy" className="hover:text-orange-500">
              Privacy Policy
            </Link>

            <span className="text-gray-400">|</span>

            <Link href="/return-policy" className="hover:text-orange-500">
              Return Policy
            </Link>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-3">
            {/* Facebook */}
            <Link href="https://facebook.com">
              <div className="w-9 h-9 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                f
              </div>
            </Link>

            {/* X */}
            <Link href="https://x.com">
              <div className="w-9 h-9 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                X
              </div>
            </Link>

            {/* Instagram */}
            <Link href="https://instagram.com">
              <div className="w-9 h-9 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                ig
              </div>
            </Link>

            {/* LinkedIn */}
            <Link href="https://linkedin.com">
              <div className="w-9 h-9 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                in
              </div>
            </Link>

            {/* YouTube */}
            <Link href="https://youtube.com">
              <div className="w-9 h-9 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                ▶
              </div>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
