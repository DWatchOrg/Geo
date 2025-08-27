
import React from 'react';

const SkillIcon = ({ icon, positionClass }: { icon: React.ReactNode, positionClass: string }) => (
    <div className={`absolute w-12 h-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border border-white/20 ${positionClass}`}>
        {icon}
    </div>
);

export const About = ({ profileImage }: { profileImage: string }) => {
    const skills = [
        { icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V3m0 18v-3" /></svg>, positionClass: 'top-0 left-1/2 -translate-x-1/2' },
        { icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>, positionClass: 'top-1/4 -right-4' },
        { icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>, positionClass: 'bottom-1/4 -right-4' },
        { icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>, positionClass: 'bottom-0 left-1/2 -translate-x-1/2' },
        { icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" /></svg>, positionClass: 'bottom-1/4 -left-4' },
        { icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" /></svg>, positionClass: 'top-1/4 -left-4' },
    ];

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="about" className="motion-safe:animate-fade-in-up relative overflow-hidden py-12">
             <div className="absolute left-[45%] top-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-500/10 dark:text-white/5 text-[10rem] font-black pointer-events-none -z-10 transform -rotate-12" style={{ fontFamily: "'Brush Script MT', cursive" }}>
                Godspower
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="lg:pr-12 text-center lg:text-left">
                     <p className="text-lg font-semibold text-purple-500 dark:text-purple-400 mb-4">Hi Future Ally...</p>
                     <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                         <span className="inline-block animate-wave-hand mr-2">👋</span>
                         I'm GEO
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                       A data-driven and user-centric product leader with over a decade of experience building impactful web and mobile experiences. My expertise lies in leveraging AI/ML innovation, leading cross-functional teams, and driving the full product lifecycle from ideation to post-launch optimization to achieve customer and business success.
                    </p>
                     <a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="inline-block text-white font-semibold px-8 py-3 rounded-xl transition-all transform hover:scale-105 shadow-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                        Contact Me
                    </a>
                </div>

                <div className="flex justify-center items-center">
                    <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                        <div className="absolute inset-0 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-full animate-spin-slow"></div>
                        <div className="relative w-full h-full flex items-center justify-center">
                            {skills.map((skill, i) => (
                               <SkillIcon key={i} icon={skill.icon} positionClass={
                                   i === 0 ? 'top-0 left-1/2 -translate-x-1/2' :
                                   i === 1 ? 'top-1/4 right-0 translate-x-1/4' :
                                   i === 2 ? 'bottom-1/4 right-0 translate-x-1/4' :
                                   i === 3 ? 'bottom-0 left-1/2 -translate-x-1/2' :
                                   i === 4 ? 'bottom-1/4 left-0 -translate-x-1/4' :
                                   'top-1/4 left-0 -translate-x-1/4'
                               } />
                            ))}
                            <div className="relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800">
                                <img 
                                    src={profileImage}
                                    alt="Godspower Eseurhobo" 
                                    className="w-full h-full object-cover" 
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};