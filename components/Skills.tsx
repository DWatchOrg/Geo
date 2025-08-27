
import React from 'react';

const skillsData = [
  {
    category: 'Product Leadership',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />,
    skills: ['Product Vision, Strategy & Roadmap', 'KPI Management & OKR Leadership', 'Team Building & Stakeholder MGMT']
  },
  {
    category: 'Product Management',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />,
    skills: ['Data-driven Product Vision & Strategy', 'Market Research, User Research', 'Go-to-Market (GTM), Product Analytics']
  },
  {
    category: 'Product Operations',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />,
    skills: ['Agile, Scrum, SAFe Frameworks', 'Product Lifecycle Planning', 'Risk Mitigation & Innovation Delivery']
  },
  {
    category: 'User Experience',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />,
    skills: ['User Journey Mapping, UX Research', 'Usability Testing, Platform Redesigns', 'Mobile, Web Experience Optimisation']
  },
  {
    category: 'AI/ML Specifics',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />,
    skills: ['Ethical AI & Bias Mitigation', 'Natural Language Processing (NLP)', 'Deep Learning & ML Models']
  },
  {
    category: 'Technical Acumen',
    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />,
    skills: ['API Design & Integration', 'System Architecture Understanding', 'SDLC & Cloud Platforms Management']
  },
];

const SkillCard = ({ category, icon, skills }: { category: string; icon: React.ReactNode; skills: string[] }) => (
    <div className="bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-6 border border-gray-200/80 dark:border-white/20 h-full">
        <div className="flex items-center gap-4 mb-4">
            <div className="p-2 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-lg">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">{icon}</svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{category}</h3>
        </div>
        <ul className="space-y-2">
            {skills.map((skill, i) => (
                <li key={i} className="flex items-center gap-3">
                    <svg className="w-4 h-4 text-purple-500 flex-shrink-0" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zM6.79 10.97a.75.75 0 0 0 1.06 1.06L12 8.53l-4.15-4.15a.75.75 0 0 0-1.06 1.06L9.88 8l-3.09 2.97z" /></svg>
                    <span className="text-sm text-gray-600 dark:text-gray-300">{skill}</span>
                </li>
            ))}
        </ul>
    </div>
);

export const Skills = () => {
    return (
        <section id="skills" className="motion-safe:animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">Skills & Expertise</h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mb-12">The tools and methodologies I use to build impactful products.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {skillsData.map((skillSet) => (
                    <SkillCard key={skillSet.category} {...skillSet} />
                ))}
            </div>
        </section>
    );
};