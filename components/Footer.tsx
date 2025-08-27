
import React from 'react';

const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
    }
};

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} onClick={(e) => handleScroll(e, href)} className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
      {children}
    </a>
);

export const Footer = ({ onAdminOpen }: { onAdminOpen: () => void }) => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 py-8 border-t border-gray-200 dark:border-white/10">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    &copy; {currentYear} Godspower Eseurhobo. All rights reserved.
                </p>
                <div className="flex items-center space-x-6">
                    <NavLink href="#about">About</NavLink>
                    <NavLink href="#skills">Skills</NavLink>
                    <NavLink href="#experience">Experience</NavLink>
                    <NavLink href="#projects">Projects</NavLink>
                    <button onClick={onAdminOpen} className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                        Admin Panel
                    </button>
                </div>
            </div>
        </footer>
    );
};