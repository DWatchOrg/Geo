
import React, { useState } from 'react';
import { Project } from '../types';

const defaultIcon = <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />;

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-green-500 dark:text-green-400">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
    </svg>
);


const ProjectCard = ({ project, onViewDetails }: { project: Project, onViewDetails: () => void }) => (
    <div className="bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-2xl shadow-lg p-6 sm:p-8 border border-gray-200/80 dark:border-white/20 h-full flex flex-col">
        <div className="flex items-center gap-4 mb-4">
             <div className={`p-2 h-12 w-12 flex items-center justify-center rounded-lg bg-gradient-to-br ${project.logo ? 'bg-transparent p-0' : 'from-purple-500/80 to-indigo-500/80'}`}>
                {project.logo ? (
                  <img src={project.logo} alt={`${project.title} logo`} className="w-full h-full object-contain rounded-lg" />
                ) : (
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>{defaultIcon}</svg>
                )}
            </div>
            <div>
                 <h3 className="text-lg font-bold text-gray-900 dark:text-white">{project.title}</h3>
                 <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{project.type}</p>
            </div>
        </div>
      
        <p className="text-sm text-gray-600 dark:text-gray-300 flex-grow mb-6 mt-2">{project.description}</p>
        
        <div className="mb-6">
            <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-200 mb-3">Key Impact</h4>
            <ul className="space-y-2">
                {project.keyImpacts.map((impact, i) => (
                    <li key={i} className="flex items-center gap-3">
                        <CheckIcon />
                        <span className="text-sm text-gray-600 dark:text-gray-300">{impact}</span>
                    </li>
                ))}
            </ul>
        </div>
        
        <div className="mb-6">
            <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-200 mb-3">Technologies Used</h4>
             <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                    <span key={tech} className="text-xs font-semibold text-gray-700 bg-gray-200/80 dark:text-gray-300 dark:bg-white/20 px-3 py-1 rounded-full">{tech}</span>
                ))}
            </div>
        </div>
       
        <div className="mt-auto pt-6 border-t border-gray-200 dark:border-white/20 flex items-center gap-4">
            <button onClick={onViewDetails} className="text-sm font-semibold text-gray-800 dark:text-white bg-gray-200/80 dark:bg-white/20 px-4 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-white/30 transition-colors flex items-center gap-2">
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4"><path d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.665l3-3z" /><path d="M8.603 16.103a4 4 0 005.656-5.656l-1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a2.5 2.5 0 01-3.536-3.536l3-3a2.5 2.5 0 013.665.142.75.75 0 001.138-.977 4 4 0 00-5.865-.225l-3 3a4 4 0 005.656 5.656z" /></svg>
                View Details
            </button>
        </div>
    </div>
);


const ProjectModal = ({ project, onClose }: { project: Project, onClose: () => void }) => {
    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4" onClick={onClose}>
            <div className="bg-gray-100/80 dark:bg-[#1a1a2e]/80 backdrop-blur-lg w-full max-w-4xl max-h-[90vh] rounded-2xl border border-gray-300 dark:border-white/20 shadow-2xl flex flex-col motion-safe:animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 border-b border-gray-300 dark:border-white/20">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{project.title}</h2>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-white/20">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                <div className="p-8 overflow-y-auto modal-scrollbar flex-grow">
                    {project.image && <img src={project.image} alt={project.title} className="w-full h-64 object-cover rounded-lg mb-6" />}
                    <p className="text-gray-600 dark:text-gray-300 mb-6">{project.description}</p>
                    {/* Details in two columns */}
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        <div>
                            <h4 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-3">Key Impact</h4>
                            <ul className="space-y-2">
                                {project.keyImpacts.map((impact, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckIcon />
                                        <span className="text-sm text-gray-600 dark:text-gray-300">{impact}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-3">Technologies Used</h4>
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                    <span key={tech} className="text-xs font-semibold text-gray-700 bg-gray-200/80 dark:text-gray-300 dark:bg-white/20 px-3 py-1 rounded-full">{tech}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/* Case Study Section */}
                    <div>
                         <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Case Study</h3>
                         {project.caseStudy ? (
                             <div className="prose prose-sm dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: project.caseStudy.replace(/### (.*?)\n/g, '<h3 class="font-bold text-lg mt-4 mb-2">$1</h3>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/^- (.*?)\n/gm, '<li class="ml-4 list-disc">$1</li>') }}></div>
                         ) : (
                             <div className="text-center p-6 border-2 border-dashed border-gray-300 dark:border-white/20 rounded-lg">
                                <p className="mb-4 text-gray-500 dark:text-gray-400">A detailed case study for this project has not been generated yet.</p>
                             </div>
                         )}
                    </div>
                </div>
            </div>
        </div>
    );
};


export const Projects = ({ projects }: { projects: Project[] }) => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const projectsPerPage = 4;

    const indexOfLastProject = currentPage * projectsPerPage;
    const indexOfFirstProject = indexOfLastProject - projectsPerPage;
    const currentProjects = projects.slice(indexOfFirstProject, indexOfLastProject);
    const totalPages = Math.ceil(projects.length / projectsPerPage);

    const paginate = (pageNumber: number) => {
        if (pageNumber > 0 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
        }
    };

    return (
        <section id="projects" className="motion-safe:animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">Projects</h2>
            <p className="text-center text-gray-500 dark:text-gray-400 mb-12">A selection of initiatives and products I've driven.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 min-h-[780px]">
                {currentProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} onViewDetails={() => setSelectedProject(project)} />
                ))}
            </div>
            
            {totalPages > 1 && (
                <div className="flex justify-center items-center mt-12 space-x-2">
                    <button 
                        onClick={() => paginate(currentPage - 1)} 
                        disabled={currentPage === 1}
                        className="px-4 py-2 rounded-lg bg-gray-200/80 dark:bg-white/20 hover:bg-gray-300 dark:hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
                        <button 
                            key={number} 
                            onClick={() => paginate(number)}
                            className={`px-4 py-2 rounded-lg transition-colors ${currentPage === number ? 'bg-purple-600 text-white' : 'bg-gray-200/80 dark:bg-white/20 hover:bg-gray-300 dark:hover:bg-white/30'}`}
                        >
                            {number}
                        </button>
                    ))}
                    <button 
                        onClick={() => paginate(currentPage + 1)} 
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 rounded-lg bg-gray-200/80 dark:bg-white/20 hover:bg-gray-300 dark:hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                    </button>
                </div>
            )}

            {selectedProject && (
              <ProjectModal 
                project={selectedProject} 
                onClose={() => setSelectedProject(null)}
              />
            )}
        </section>
    );
};
