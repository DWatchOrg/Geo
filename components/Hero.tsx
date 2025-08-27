import React, { useState, useEffect } from 'react';

const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
    }
};

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} onClick={(e) => handleScroll(e, href)} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors">
      {children}
    </a>
);

const StatCard = ({ title, person, imageUrl, customClass, style }: { title: string, person: string, imageUrl: string, customClass: string, style?: React.CSSProperties }) => (
    <div style={style} className={`absolute bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-xl shadow-2xl p-3 items-center gap-3 w-max border border-gray-200/80 dark:border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 hover:border-purple-300 dark:hover:border-purple-500/50 ${customClass}`}>
        <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center bg-white/80 dark:bg-white/20 border-2 border-white/80 dark:border-white/50">
            <img src={imageUrl} alt={person} className="w-full h-full object-cover" />
        </div>
        <div>
            <p className="font-bold text-gray-900 dark:text-white text-sm">{title}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{person}</p>
        </div>
    </div>
);


const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
);

const ConnectingArrows = () => (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-purple-400/50 dark:text-purple-500/50" preserveAspectRatio="none">
        <defs>
            <marker id="arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
            </marker>
            <filter id="arrowGlow">
                <feGaussianBlur stdDeviation="1" result="coloredBlur" />
                <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                </feMerge>
            </filter>
        </defs>

        <path
            d="M 40 12 C 65 5, 85 20, 88 40"
            stroke="currentColor" strokeWidth="0.8" fill="none" filter="url(#arrowGlow)" markerEnd="url(#arrowhead)"
            strokeDasharray="100" strokeDashoffset="100"
            className="motion-safe:animate-arrow-draw" style={{ animationDelay: '1.2s' }}
        />
        <path
            d="M 88 50 C 60 90, 30 95, 17 78"
            stroke="currentColor" strokeWidth="0.8" fill="none" filter="url(#arrowGlow)" markerEnd="url(#arrowhead)"
            strokeDasharray="120" strokeDashoffset="120"
            className="motion-safe:animate-arrow-draw" style={{ animationDelay: '1.4s' }}
        />
        <path
            d="M 17 70 C -5 50, 10 15, 30 12"
            stroke="currentColor" strokeWidth="0.8" fill="none" filter="url(#arrowGlow)" markerEnd="url(#arrowhead)"
            strokeDasharray="100" strokeDashoffset="100"
            className="motion-safe:animate-arrow-draw" style={{ animationDelay: '1.6s' }}
        />
    </svg>
);

const companyNames = ['Candexa AI', 'GIZ', 'Cisco', 'Twilio', 'SDC', 'CLEAR Global', 'MBO Partners', 'Softdroom AI', 'Chesslang', 'Sirch'];
const repeatedCompanyNames = [...companyNames, ...companyNames, ...companyNames, ...companyNames];


interface HeroProps {
  theme: string;
  toggleTheme: () => void;
}

export const Hero = ({ theme, toggleTheme }: HeroProps) => {
  const [animatedText, setAnimatedText] = useState('Product Delivery');
  const words = ['Product Delivery', 'Program Delivery', 'Project Delivery'];

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = words[wordIndex].length;
    let isDeleting = true;
    let timeout: number;

    const type = () => {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Don't delete the first character 'P'
            if (charIndex > 1) {
                setAnimatedText(currentWord.substring(0, charIndex - 1));
                charIndex--;
            } else {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                charIndex = 1; // Keep 'P'
                timeout = window.setTimeout(type, 500);
                return;
            }
        } else { // Typing
            setAnimatedText(words[wordIndex].substring(0, charIndex + 1));
            charIndex++;
        }

        if (!isDeleting && charIndex === words[wordIndex].length) {
            isDeleting = true;
            timeout = window.setTimeout(type, 2200); 
        } else {
            const typingSpeed = isDeleting ? 100 : 200;
            timeout = window.setTimeout(type, typingSpeed);
        }
    };
    
    timeout = window.setTimeout(type, 2000);

    return () => clearTimeout(timeout);
  }, []);


  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-20 dark:opacity-[0.1]">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="pattern-hex" width="52" height="30" patternUnits="userSpaceOnUse">
                        <path d="M26 30L0 15L0 0L26 15L52 0L52 15z" fill="none" stroke="currentColor" className="stroke-purple-500/30 dark:stroke-white/10" strokeWidth="0.5"/>
                        <path d="M26 30L52 15" fill="none" stroke="currentColor" className="stroke-purple-500/30 dark:stroke-white/10" strokeWidth="0.5"/>
                    </pattern>
                </defs>
                <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-hex)"></rect>
            </svg>
        </div>
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8">
            <nav className="flex justify-between items-center py-6 pt-8">
                <div className="flex items-center gap-1 text-2xl font-bold text-gray-900 dark:text-white">
                    <span>G</span>
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span>O</span>
                </div>
                <div className="hidden md:flex items-center space-x-8">
                    <NavLink href="#about">About</NavLink>
                    <NavLink href="#skills">Skills</NavLink>
                    <NavLink href="#experience">Experience</NavLink>
                    <NavLink href="#projects">Projects</NavLink>
                    <NavLink href="#contact">Contact</NavLink>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={toggleTheme} className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                        {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                    </button>
                    <a href="https://cal.com/godspower-eseurhobo/15min" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white bg-gray-900 dark:text-gray-900 dark:bg-white px-4 py-2 rounded-lg hover:bg-gray-700 dark:hover:bg-gray-200 transition-colors">
                        Book a Call
                    </a>
                </div>
            </nav>
        </div>

        <section className="flex-grow flex items-center w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Text Content */}
                    <div className="text-left">

                        <div className="mb-4 flex gap-2 justify-start motion-safe:animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                            <span className="text-[10px] font-semibold text-purple-800 bg-purple-100 dark:text-purple-300 dark:bg-purple-500/20 px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-500/30">Fractional Leadership</span>
                            <span className="text-[10px] font-semibold text-cyan-800 bg-cyan-100 dark:text-cyan-300 dark:bg-cyan-500/20 px-2 py-0.5 rounded-full border border-cyan-200 dark:border-cyan-500/30">10+ years experience</span>
                            <span className="text-[10px] font-semibold text-green-800 bg-green-100 dark:text-green-300 dark:bg-green-500/20 px-2 py-0.5 rounded-full border border-green-200 dark:border-green-500/30">Global Remote Experience</span>
                            <span className="text-[10px] font-semibold text-amber-800 bg-amber-100 dark:text-amber-300 dark:bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-500/30">AI Automation</span>
                        </div>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white leading-tight motion-safe:animate-fade-in-up text-left" style={{ animationDelay: '200ms' }}>
                             <div>
                                <span className="relative inline-block">
                                    {/* Invisible placeholder for max width */}
                                    <span className="invisible whitespace-nowrap">Program Delivery</span>
                                    {/* Absolutely positioned animated text with cursor */}
                                    <span className="absolute left-0 top-0 flex items-center h-full whitespace-nowrap">
                                        <span>{animatedText}</span>
                                        <span className="inline-block border-r-4 border-current animate-blink-caret h-8 md:h-10 lg:h-12 align-bottom ml-1" aria-hidden="true"></span>
                                    </span>
                                </span>
                            </div>
                            <div>
                                <span>and </span>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">AI Innovation</span>
                                <span> for </span>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Explosive Growth</span>
                            </div>
                        </h1>


                        <h2 className="mt-6 text-lg font-light text-gray-600 dark:text-gray-300 max-w-xl motion-safe:animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                           From bold ideas to market-leading products with lasting impact, Geo accelerates market fit, de-risk execution, and unlocks scalable growth with hands-on product execution and leadership without the overhead.
                        </h2>

                        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-start motion-safe:animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                           <a href="https://cal.com/godspower-eseurhobo/15min" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center text-white font-semibold px-8 py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                                Book Discovery Call
                            </a>
                            <div className="p-0.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 transition-all transform hover:scale-105 shadow-lg">
                                <a href="#projects" onClick={(e) => handleScroll(e, '#projects')} className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-800 dark:bg-[#1a1a2e] dark:text-white font-semibold px-8 py-[14px] rounded-[10px] hover:bg-transparent hover:text-white dark:hover:bg-transparent transition-all">
                                View My Work
                                </a>
                            </div>
                        </div>
                    </div>
                    
                    {/* Right Column: Rocket Animation */}
                    <div className="relative w-full h-96 lg:h-[32rem] motion-safe:animate-fade-in-right flex items-center justify-center" style={{ animationDelay: '200ms' }}>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-px h-full bg-gradient-to-b from-transparent via-purple-500/30 to-transparent"></div>
                        </div>

                        {/* Clouds */}
                        <div className="absolute w-40 h-10 bg-purple-400/30 dark:bg-purple-500/20 rounded-full blur-xl animate-[cloud-drift_10s_ease-in-out_infinite]" style={{ top: '20%', animationDelay: '0s' }}></div>
                        <div className="absolute w-48 h-12 bg-purple-400/30 dark:bg-purple-500/20 rounded-full blur-2xl animate-[cloud-drift_8s_ease-in-out_infinite]" style={{ top: '40%', animationDelay: '2s' }}></div>
                        <div className="absolute w-32 h-8 bg-purple-400/30 dark:bg-purple-500/20 rounded-full blur-lg animate-[cloud-drift_12s_ease-in-out_infinite]" style={{ top: '60%', animationDelay: '4s' }}></div>
                        
                        {/* Connecting Arrows */}
                        <div className="absolute inset-0 z-0">
                            <ConnectingArrows />
                        </div>

                        <div className="relative w-28 h-full animate-rocket-launch opacity-0 group z-30 transform -translate-x-3 -translate-y-4">
                            <svg viewBox="0 0 100 200" className="w-full h-auto absolute bottom-0 transition-transform duration-200 ease-in-out group-hover:-translate-y-3">
                                <defs>
                                    <linearGradient id="rocketBody" x1="0" y1="0" x2="1" y2="1">
                                        <stop offset="0%" stopColor="#a78bfa" />
                                        <stop offset="100%" stopColor="#6366f1" />
                                    </linearGradient>
                                     <filter id="glow">
                                        <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                                        <feMerge>
                                            <feMergeNode in="coloredBlur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>
                                
                                {/* Rocket Body */}
                                <path d="M 50 0 L 70 50 L 70 150 C 70 160 60 160 60 150 L 60 50 L 50 20 L 40 50 L 40 150 C 40 160 30 160 30 150 L 30 50 Z" fill="url(#rocketBody)" filter="url(#glow)" />
                                {/* Window */}
                                <circle cx="50" cy="70" r="10" fill="#c7d2fe" stroke="#4338ca" strokeWidth="2" />
                                {/* Fins */}
                                <path d="M 30 150 L 10 180 L 30 160 Z" fill="#6366f1" />
                                <path d="M 70 150 L 90 180 L 70 160 Z" fill="#6366f1" />
                                 {/* Flame */}
                                <path d="M 40 160 C 40 180, 60 180, 60 160 Q 50 200, 40 160 Z" fill="#f59e0b" className="animate-rocket-flame origin-bottom group-hover:animate-rocket-flame-burst" />
                            </svg>
                        </div>
                        
                        <StatCard 
                            title="Growth"
                            person="Scale Acceleration"
                            imageUrl="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=80&q=80"
                            customClass="hidden lg:flex z-10"
                            style={{ bottom: '25%', left: '5%' }}
                        />
                        <StatCard 
                            title="Introduction" 
                            person="Market Fit"
                            imageUrl="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=80&q=80"
                            customClass="hidden lg:flex z-10"
                            style={{ top: '45%', right: '0%' }}
                        />
                         <StatCard 
                            title="Maturity"
                            person="Optimization Efficiency"
                            imageUrl="https://images.unsplash.com/photo-1600486913747-55e5470d6f40?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=80&q=80"
                            customClass="hidden lg:flex z-10"
                            style={{ top: '2%', left: '35%', transform: 'translateX(-50%)' }}
                        />
                    </div>
                </div>

                {/* Company Scroller */}
                <div className="mt-24 motion-safe:animate-fade-in-up" style={{ animationDelay: '600ms' }}>
                    <p className="text-center text-sm font-semibold tracking-widest text-gray-500 dark:text-gray-400 uppercase">
                        Trusted by the world's most innovative companies
                    </p>
                    <div className="relative mt-8 w-full overflow-hidden">
                        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-gray-50 to-transparent dark:from-[#1a1a2e] z-10"></div>
                        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-gray-50 to-transparent dark:from-[#1a1a2e] z-10"></div>
                        <div className="flex animate-scroll-left">
                            {repeatedCompanyNames.map((name, index) => (
                                <span key={index} className="mx-16 flex-shrink-0 text-gray-500 dark:text-gray-400 text-2xl font-bold whitespace-nowrap">
                                    {name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
};