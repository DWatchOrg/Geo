
import React from 'react';

const experienceData = [
  {
    company: 'Candexa AI (a Discrimination Watch Company)',
    role: 'Co-Founder & Product Innovator',
    dates: '02/2025 - Present',
    location: 'California, US (Remote)',
  },
  {
    company: 'CLEAR Global (Formerly TWB)',
    role: 'AI Program Tech Product Manager',
    dates: '02/2023 - 12/2024',
    location: 'Idaho, US (Remote)',
  },
  {
    company: 'AfriSplash Remotely',
    role: 'Product Lead & Founder',
    dates: '03/2021 - 02/2023',
    location: 'EU & Africa (Remote)',
  },
  {
    company: 'MBO Partners (Acquired by Beeline)',
    role: 'Associate Product Manager',
    dates: '12/2021 - 07/2022',
    location: 'Austin, US (Remote)',
  },
   {
    company: 'Reelin (Formerly Versuspay)',
    role: 'Product Management & Marketing Lead',
    dates: '03/2021 - 02/2022',
    location: 'London, UK (Remote)',
  },
  {
    company: 'Shortcastle Technologies',
    role: 'Founding Product Manager',
    dates: '11/2018 - 12/2021',
    location: 'Chennai, India (Remote)',
  },
];

const ExperienceCard = ({ company, role, dates, location }: {company: string; role: string; dates: string; location: string;}) => (
    <div className="pl-12 relative before:absolute before:top-2 before:left-0 before:w-px before:h-full before:bg-purple-200 dark:before:bg-purple-500/30">
        <div className="absolute left-[-8.5px] top-0.5 p-1 bg-white dark:bg-[#1a1a2e] rounded-full">
            <div className="w-3.5 h-3.5 bg-purple-500 rounded-full border-2 border-white dark:border-[#1a1a2e]"></div>
        </div>
        <div className="bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-gray-200/80 dark:border-white/20">
            <p className="text-xs text-purple-600 dark:text-purple-400 font-semibold">{dates}</p>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-1">{role}</h3>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{company} <span className="text-gray-500 dark:text-gray-400">· {location}</span></p>
        </div>
    </div>
);

export const Experience = () => {
    return (
        <section id="experience" className="motion-safe:animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">Experience</h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mb-12">A timeline of my professional roles and accomplishments.</p>
            <div className="space-y-12">
                {experienceData.map((exp, index) => (
                    <ExperienceCard key={index} {...exp} />
                ))}
            </div>
        </section>
    );
};