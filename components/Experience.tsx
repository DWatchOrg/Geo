import React from 'react';

const experienceData = [
  {
    company: 'Candexa AI (a Discrimination Watch Company)',
    role: 'Co-Founder & Product Innovator',
    dates: '02/2025 - Present',
    location: 'California, US',
    flag: '🇺🇸',
    year: '2025',
    coords: { top: '25%', left: '2%' },
  },
  {
    company: 'CLEAR Global (Formerly TWB)',
    role: 'AI Program Tech Product Manager',
    dates: '02/2023 - 12/2024',
    location: 'Idaho, US',
    flag: '🇺🇸',
    year: '2023',
    coords: { top: '55%', left: '12%' },
  },
  {
    company: 'AfriSplash Remotely',
    role: 'Product Lead & Founder',
    dates: '03/2021 - 02/2023',
    location: 'Lagos, Nigeria',
    flag: '🇳🇬',
    year: '2021',
    coords: { top: '25%', left: '22%' },
  },
  {
    company: 'MBO Partners (Acquired by Beeline)',
    role: 'Associate Product Manager',
    dates: '12/2021 - 07/2022',
    location: 'Austin, US',
    flag: '🇺🇸',
    year: '2021',
    coords: { top: '55%', left: '32%' },
  },
  {
    company: 'Reelin (Formerly Versuspay)',
    role: 'Fractional Product Lead',
    dates: '03/2021 - 02/2022',
    location: 'London, UK',
    flag: '🇬🇧',
    year: '2021',
    coords: { top: '25%', left: '42%' },
  },
  {
    company: 'Sirch',
    role: 'Fractional Product Marketing Manager',
    dates: '05/2020 - 03/2021',
    location: 'Dublin, Ireland',
    flag: '🇮🇪',
    year: '2020',
    coords: { top: '55%', left: '52%' },
  },
  {
    company: 'Shortcastle Technologies',
    role: 'Founding Product Manager',
    dates: '11/2018 - 12/2021',
    location: 'Chennai, India',
    flag: '🇮🇳',
    year: '2018',
    coords: { top: '25%', left: '67%' },
  },
  {
    company: 'PHED',
    role: 'Product Support | Accounts',
    dates: '01/2016 - 10/2018',
    location: 'Lagos, Nigeria',
    flag: '🇳🇬',
    year: '2016',
    coords: { top: '55%', left: '82%' },
  },
];


const WorldMapSvg = () => (
    <svg className="absolute inset-0 w-full h-full text-gray-300/40 dark:text-white/10" viewBox="0 0 800 400" preserveAspectRatio="none">
        <defs>
            <pattern id="hex-pattern" width="20" height="23" patternUnits="userSpaceOnUse">
                <path d="M10 0 L20 5.77 L20 17.23 L10 23 L0 17.23 L0 5.77 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex-pattern)" />
        <path fill="currentColor" opacity="0.3" d="M784.8,170.8c-2.4-1.6-5-2.8-7.7-3.7c-3.1-1-6.4-1.2-9.6-0.7c-7.2,1.2-13.6,5-18.4,10.5l-10,11.5l-4.1-3.2c-5.7-4.5-12.7-7-20-7c-5.7,0-11.2,1.5-16,4.3c-2.8,1.6-5.4,3.6-7.8,5.8l-13.4,12.7c-1.3,1.2-2.7,2.2-4.1,3.2c-5.7,3.9-12.2,6-18.9,6c-9,0-17.6-4.2-23.7-11.5l-12.9-15.5c-3.3-4-7.4-7.3-11.9-9.8c-8-4.4-17-5.9-25.9-4.3c-7.3,1.3-14.2,4.8-20,10.1l-14.1,13.1l-2.4-2.1c-1.1-1-2.3-1.9-3.5-2.7c-2.2-1.5-4.5-2.8-6.9-3.9c-4.9-2.2-10-3.3-15.1-3.3c-4.9,0-9.8,1-14.5,2.9l-26.6,10.6c-1.8,0.7-3.6,1.5-5.3,2.4l-11.1,5.6l-3.3-3.6c-4.1-4.5-9.4-7.7-15.1-9.2c-7.4-2-15-1.5-22.1,1.5c-2,0.8-3.9,1.8-5.8,2.9c-4,2.3-7.5,5.1-10.6,8.4c-4.8,5-8.4,11-10.5,17.7c-2.1,6.5-2.6,13.4-1.5,20.1l1.5,8.9l-4.1,1.1c-4.9,1.3-9.5,3.6-13.6,6.6l-14,10.4c-3.7,2.8-6.9,6-9.6,9.6c-2.7,3.6-4.8,7.5-6.2,11.6c-2.6,7.5-3.1,15.4-1.6,23.1c1.2,6.1,3.6,11.9,7,17.3c4,6.2,9.3,11.5,15.6,15.6c9.3,6,20.3,9,31.5,8.5c5.3-0.2,10.5-1.3,15.5-3.1l21.4-7.9c1.9-0.7,3.7-1.5,5.5-2.3c2-0.9,4-1.9,6-2.9c3.2-1.6,6.3-3.4,9.4-5.4l2.1-1.4l5.3,2.7c3.9,2,8,3.5,12.2,4.4c5.1,1.1,10.3,1.3,15.4,0.6c7.7-1.1,15.1-4.2,21.5-8.8l20.4-14.6l5.7,2.1c8.7,3.2,17.9,3.7,26.8,1.7c7.1-1.6,13.9-5.1,19.6-9.9l11.7-9.8c3.2-2.7,6.2-5.6,8.9-8.7l13.7-15.6c2.8-3.2,5.2-6.5,7.3-10c2.8-4.6,4.6-9.6,5.4-14.8c1.3-8.1,0.4-16.3-2.5-24.1c-1.2-3.1-2.7-6.1-4.4-9c-2.1-3.5-4.4-6.8-7-9.8l-10-11.5c-1.3-1.5-2.7-2.9-4.1-4.2c-2.3-2.1-4.7-4-7.2-5.7l-7-4.7l3.8-3.9c1.9-2,3.7-4.1,5.3-6.2c3.5-4.8,6-10,7.3-15.6c1.3-5.4,1.4-11,0.2-16.4c-1.1-4.8-3.2-9.4-6.1-13.6c-3.1-4.4-6.9-8.3-11.4-11.4l-4.5-3.1l5.4-4.8c1.8-1.6,3.6-3.2,5.3-4.9c3.8-3.7,7-7.8,9.5-12.3c3.8-6.7,6.1-14.1,6.8-21.7c0.8-8.8-0.3-17.7-3.4-26c-1.3-3.6-2.9-7-4.8-10.3c-2.3-4-5-7.8-8.1-11.2l-5.6-6.2c-2-2.2-4.1-4.3-6.2-6.3l-1.9-1.8l3-2.1c5.2-3.6,9.8-7.9,13.8-12.8c4.3-5.3,7.6-11.2,9.9-17.6c3.4-9.5,4.7-19.6,3.9-29.6l-0.7-8.2l4.9-0.1c5.5-0.1,10.9,0.8,16.2,2.7c4.7,1.7,9.2,4.1,13.4,7.2c2.9,2.1,5.7,4.4,8.3,6.8c5.4,5,9.7,10.8,12.7,17.2c3.9,8.2,5.7,17.1,5.4,26.1c-0.1,2.9-0.5,5.7-1.1,8.5c-1.2,5.1-3.2,10-6.1,14.5l-7.4,11.5l3.2,1.6c6.2,3.1,11.8,7.2,16.5,12c6,6,10.9,12.9,14.4,20.4c4.6,9.7,7,20.1,7.2,30.5c0.1,5-0.7,10-2.3,14.8c-2,6-5.1,11.6-9.1,16.7L784.8,170.8z"/>
    </svg>
);

const ExperienceCard = ({ role, location, flag, company, year, customClass, style }: { role: string, location: string, flag: string, company: string, year: string, customClass: string, style: React.CSSProperties }) => (
    <div style={{...style, perspective: '1000px'}} className={`absolute motion-safe:animate-fade-in-up group ${customClass}`}>
        <div className="relative w-max h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
            {/* Front Face */}
            <div className="bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-xl shadow-lg p-3 flex items-center gap-3 w-max border border-gray-200/80 dark:border-white/20 [backface-visibility:hidden]">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-2xl bg-white/20 dark:bg-black/10">
                    <span>{flag}</span>
                </div>
                <div>
                    <p className="font-bold text-gray-900 dark:text-white text-xs">{role}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{location}</p>
                </div>
            </div>
            {/* Back Face */}
            <div className="absolute top-0 left-0 w-full h-full bg-purple-600 dark:bg-indigo-700 text-white rounded-xl shadow-lg p-3 flex flex-col items-center justify-center border border-purple-400 dark:border-purple-500 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <p className="font-bold text-xs text-center">{company}</p>
                <p className="text-xs text-purple-200 dark:text-indigo-200 mt-1">{year}</p>
            </div>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-4px] w-2 h-2 bg-purple-500 rounded-full animate-pulse-dot"></div>
    </div>
);


const ConnectingLines = ({ experiences }: { experiences: typeof experienceData }) => {
    const pathRef = React.useRef<SVGPathElement>(null);
    const [pathLength, setPathLength] = React.useState(0);

    const points = experiences.map(exp => {
        const x = (parseInt(exp.coords.left.replace('%', '')) / 100) * 800 + 75; // Approx center X
        const y = (parseInt(exp.coords.top.replace('%', '')) / 100) * 400 + 25;  // Approx center Y
        return { x, y };
    });

    const createSmoothPath = (points: {x: number, y: number}[]) => {
        if (points.length < 2) return "";
        let path = `M ${points[0].x} ${points[0].y}`;
        for (let i = 0; i < points.length - 1; i++) {
            const p1 = points[i];
            const p2 = points[i + 1];
            const midX = (p1.x + p2.x) / 2;
            path += ` C ${midX},${p1.y} ${midX},${p2.y} ${p2.x},${p2.y}`;
        }
        return path;
    };

    const pathData = createSmoothPath(points);

    React.useEffect(() => {
        if (pathRef.current) {
            setPathLength(pathRef.current.getTotalLength());
        }
    }, [pathData]);

    const animationStyle: React.CSSProperties = {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
        animationName: 'draw-line',
        animationDuration: '4s',
        animationTimingFunction: 'ease-out',
        animationFillMode: 'forwards',
        animationDelay: '0.8s'
    };

    return (
        <svg className="absolute inset-0 w-full h-full text-purple-400/50 dark:text-purple-500/30" preserveAspectRatio="xMidYMid meet">
            <defs>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
            <path d={pathData} stroke="currentColor" strokeWidth="1.5" fill="none" filter="url(#glow)" ref={pathRef} style={animationStyle} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
    );
};


export const Experience = () => {
    return (
        <section id="experience" className="motion-safe:animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">Professional Journey</h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mb-12 max-w-2xl mx-auto">A timeline of my professional roles and accomplishments across the globe.</p>
            
            <div className="flex flex-col items-center gap-12">
                <div className="w-full relative h-96 lg:h-[28rem] motion-safe:animate-fade-in-right" style={{ animationDelay: '300ms' }}>
                    <WorldMapSvg />
                    <ConnectingLines experiences={experienceData} />
                    {experienceData.map((exp, index) => (
                        <ExperienceCard 
                            key={index} 
                            role={exp.role} 
                            location={exp.location} 
                            flag={exp.flag}
                            company={exp.company}
                            year={exp.year}
                            style={{ 
                                top: exp.coords.top, 
                                left: exp.coords.left, 
                                zIndex: index % 2 === 0 ? 20 : 10,
                                animationDelay: `${500 + index * 100}ms` 
                            }}
                            customClass="opacity-0"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};
            </div>
        </section>
    );
};
