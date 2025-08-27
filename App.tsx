
import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { Login } from './components/Login';
import { Project } from './types';
import { initialProjectsData, initialProfileImage } from './initialData';


function App() {
  const [theme, setTheme] = useState('light');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [profileImage, setProfileImage] = useState('');

  useEffect(() => {
    // Load projects from localStorage or use initial data
    const storedProjects = localStorage.getItem('portfolioProjects');
    setProjects(storedProjects ? JSON.parse(storedProjects) : initialProjectsData);

    // Load profile image from localStorage or use initial data
    const storedImage = localStorage.getItem('portfolioProfileImage');
    setProfileImage(storedImage || initialProfileImage);
  }, []);

  useEffect(() => {
    document.title = "Meet Godspower Eseurhobo";
    
    const setMeta = (nameOrProperty: string, content: string, isProperty = false) => {
        let element = document.querySelector(isProperty ? `meta[property='${nameOrProperty}']` : `meta[name='${nameOrProperty}']`) as HTMLMetaElement | null;
        if (!element) {
            element = document.createElement('meta');
            if (isProperty) {
                element.setAttribute('property', nameOrProperty);
            } else {
                element.setAttribute('name', nameOrProperty);
            }
            document.head.appendChild(element);
        }
        element.setAttribute('content', content);
    };

    const description = "Product leader and AI innovator with over a decade of experience driving strategy, discovery, and delivery of impactful digital solutions. He builds ethical, data-driven products that power growth, fairness, and inclusion across global markets.";
    
    setMeta('description', description);
    setMeta('og:title', "Meet Godspower Eseurhobo", true);
    setMeta('og:description', description, true);
    setMeta('og:image', initialProfileImage, true);

  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleAdminOpen = () => {
    if (isLoggedIn) {
      setIsAdminOpen(true);
    } else {
      setIsLoginOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setIsLoginOpen(false);
    setIsAdminOpen(true);
  };
  
  const handleSaveChanges = (updatedProjects: Project[], updatedImage: string) => {
    setProjects(updatedProjects);
    setProfileImage(updatedImage);
    localStorage.setItem('portfolioProjects', JSON.stringify(updatedProjects));
    localStorage.setItem('portfolioProfileImage', updatedImage);
  };

  return (
    <div className="min-h-screen font-sans antialiased text-gray-800 dark:text-gray-200 relative overflow-x-hidden transition-colors duration-300 bg-gray-50 dark:bg-[#1a1a2e]">
      <div className="fixed top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-500/10 dark:bg-purple-600/30 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute top-[20%] right-[-5%] w-[500px] h-[500px] bg-pink-500/10 dark:bg-pink-600/30 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[300px] h-[300px] bg-blue-500/10 dark:bg-blue-600/30 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>
      <div className="relative z-10">
        <Hero theme={theme} toggleTheme={toggleTheme} />
        <main className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 py-16 sm:py-24 space-y-24">
            <About profileImage={profileImage} />
            <Skills />
            <Experience />
            <Projects projects={projects} />
            <Contact />
        </main>
        <Footer onAdminOpen={handleAdminOpen} />
      </div>

      {isLoginOpen && <Login onLoginSuccess={handleLoginSuccess} onClose={() => setIsLoginOpen(false)} />}

      {isAdminOpen && (
        <AdminDashboard
          projects={projects}
          profileImage={profileImage}
          onSaveChanges={handleSaveChanges}
          onClose={() => setIsAdminOpen(false)}
        />
      )}
    </div>
  );
}

export default App;