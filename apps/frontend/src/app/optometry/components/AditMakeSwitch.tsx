import Image from "next/image";
const topBenefits = [
  {
    icon: "http://localhost:1337/uploads/our_eye_is_on_results_icon_9b6a0b6c27.svg",
    title: "Dedicated Onboarding and Unlimited Trainings",
    text: "You have goals; our job is to help you reach them.",
  },
  {
    icon: "http://localhost:1337/uploads/our_support_team_focused_on_your_success_icon_7b05344278.svg",
    title: "Our Support Team Is Focused On Your Success",
    text: "Say goodbye to long wait times and hello to real-time assistance.",
  },
  {
    icon: "http://localhost:1337/uploads/no_contracts_no_squinting_at_fine_print_icon_4ef1a9bc51.svg",
    title: "No Contracts, No Squinting at Fine Print",
    text: "We achieve success when you achieve success, so no contracts!",
  },
  {
    icon: "http://localhost:1337/uploads/savings_you_can_see_fast_icon_aaa3443f5d.svg",
    title: "Save Time and Money!",
    text: "The average practice saves $7,200 annually and 15 hours per week.",
  },
];
export default function AditMakeSwitch() {
  return (
<section>
      <div className="mx-auto max-w-5xl px-4 text-center">
        {/* heading */}
        <h2 className="text-[2rem] font-extrabold leading-tight text-[#032B4B] md:text-[2.2rem]">
          Adit Makes Switching Simple And Easy!
        </h2>
        <p className="mt-3 text-[13px] leading-relaxed text-[#465A6B] md:text-[14px]">
          Our dedicated onboarding team will get your practice up to speed with
          perfect clarity, providing personalized support every step of the way.
          No headaches, no strain—just a seamless integration at your own pace.
        </p>
      </div>

      {/* top 4 benefit cards */}
      <div className="mx-auto mt-8 max-w-6xl px-4">
        <div className="grid gap-5 md:grid-cols-4">
          {topBenefits.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center rounded-[22px] bg-white px-5 py-6 text-center shadow-[0_10px_30px_rgba(0,55,90,0.08)]"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#00A6E8] text-white">
                {/* replace with real icons */}
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <h3 className="text-sm font-bold text-[#032B4B]">{item.title}</h3>
              <p className="mt-2 text-[12px] leading-snug text-[#506272]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

</section>
  );
}
