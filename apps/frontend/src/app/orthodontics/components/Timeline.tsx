'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const timelineData = [
	{
		year: '2012',
		text: 'Ali Jhaver starts a digital marketing agency in hopes of solving problems for a few friends',
	},
	{
		year: '2013',
		text: 'Ali secures his first 5 customers (2 dental practices, 1 optometry clinic in Calgary, 1 daycare, and 1 real estate agent)',
	},
	{
		year: '2014',
		text: 'The name Adit comes to fruition with a focus on advertising (ad) and technology (it)',
	},
	{
		year: '2015',
		text: 'Adit begins to specialize in Dental and Optometry and launches the Patient Booking Guarantee. A marketing program for doctors that includes a booked patient guarantee!',
	},
	{
		year: '2016',
		text: 'Adit reaches the first milestone of 100 practices (dental and optometry)',
	},
	{
		year: '2017',
		text: 'Seeing the problems doctors are facing with review management, Adit launches Pozative (a Review Generation platform) in Dentistry. Adit reaches the second milestone of 250 practices.',
	},
	{
		year: '2018',
		text: 'Adit begins to specialize in strictly Dental by launching an integrated Online Scheduling platform that allows patients to book appointments online that directly feed into the Dental EHR/PMS.',
	},
	{
		year: '2019',
		text: 'Adit launches texting capabilities, which includes Appointment Reminders, Scheduled Confirmations, Recall Reminders, etc. Adit reaches the milestone of 500 practices.',
	},
	{
		year: '2020',
		text: 'Covid Hits! Adit realizes the need to go touchless in dentistry, and launches Digital Patient Forms and TeleMed.',
	},
	{
		year: '2021',
		text: 'Adit launches Adit Voice & Adit Pay! The all-in-one communication platform that includes phones, visual voicemails, texting, eFax, payments, and more! Adit continues to grow to 750 practices!',
	},
	{
		year: '2022',
		text: 'Realizing that more than 94% of practices do not have access to reporting necessary to run their practice, Adit launched Practice Analytics! Adit continues to grow to 1000 practices!',
	},
	{
		year: '2023',
		text: 'Adit continues to grow by making daily-workflow enhancements including Payment Plans, Treatment Plans, ASAP Lists, Mass Texting, and more! Adit continues to grow to 2000 practices!',
	},
	{
		year: '2024',
		text: 'Seeing the lack of innovation in Optometry, Adit roles out integrations into the Optometry industry. Adit also strives to solve problems in insurance eligibility by launching a robust RCM platform. Adit grows to 3500 practices!',
	},
];

export default function Timeline() {
	const [currentIndex, setCurrentIndex] = useState(
		timelineData.findIndex((item) => item.year === '2017')
	);

	const goToPrevious = () => {
		setCurrentIndex((prev) => (prev - 1 + timelineData.length) % timelineData.length);
	};

	const goToNext = () => {
		setCurrentIndex((prev) => (prev + 1) % timelineData.length);
	};

	const current = timelineData[currentIndex];
	const prevYear = timelineData[(currentIndex - 1 + timelineData.length) % timelineData.length];
	const nextYear = timelineData[(currentIndex + 1) % timelineData.length];

	return (
		<section className="bg-[#e8f9ff] py-16">
			<div className="mx-auto max-w-6xl px-4">
				<div className="max-w-2xl mb-12">
					<h2 className="text-3xl font-bold text-[#08344a]">
						The Adit story – heroes rarely do it alone
					</h2>
					<p className="mt-3 text-base text-[#08344a]/70">
						Built over a decade alongside doctors, Adit focuses on removing
						operational friction so providers can focus on patient care.
					</p>
				</div>

				{/* Timeline visualization with circles and connecting line */}
				<div className="relative mb-12 flex items-center justify-center gap-8">
					{/* Left arrow button */}
					<button
						onClick={goToPrevious}
						className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0687BE] text-white hover:bg-[#0a5c9b] transition-colors flex-shrink-0"
						aria-label="Previous year"
					>
						<ChevronLeft size={24} />
					</button>

					{/* Timeline track - show prev, current, next */}
					<div className="flex items-center justify-center gap-6">
						{/* Previous year (small, faded) */}
						<div className="flex flex-col items-center">
							<div className="w-12 h-12 rounded-full bg-white border-2 border-[#b3d9f2] text-[#0687BE] flex items-center justify-center text-sm font-semibold opacity-50">
								{prevYear.year}
							</div>
						</div>

						{/* Connecting line */}
						<div className="w-8 h-1 bg-[#b3d9f2]" />

						{/* Current year (large, centered) */}
						<div className="flex flex-col items-center">
							<div className="w-28 h-28 rounded-full bg-[#0687BE] text-white flex items-center justify-center text-3xl font-bold">
								{current.year}
							</div>
						</div>

						{/* Connecting line */}
						<div className="w-8 h-1 bg-[#b3d9f2]" />

						{/* Next year (small, faded) */}
						<div className="flex flex-col items-center">
							<div className="w-12 h-12 rounded-full bg-white border-2 border-[#b3d9f2] text-[#0687BE] flex items-center justify-center text-sm font-semibold opacity-50">
								{nextYear.year}
							</div>
						</div>
					</div>

					{/* Right arrow button */}
					<button
						onClick={goToNext}
						className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0687BE] text-white hover:bg-[#0a5c9b] transition-colors flex-shrink-0"
						aria-label="Next year"
					>
						<ChevronRight size={24} />
					</button>
				</div>

				{/* Year description */}
				<div className="mt-12 bg-white rounded-lg p-8 shadow-sm">
					<p className="text-center text-lg text-[#08344a]">{current.text}</p>
				</div>
			</div>
		</section>
	);
}
