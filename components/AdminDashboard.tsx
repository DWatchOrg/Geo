
import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { generateCaseStudy, generateProjectDetailsFromUrl } from '../services/geminiService';

interface AdminDashboardProps {
  projects: Project[];
  onSaveChanges: (updatedProjects: Project[], updatedImage: string) => void;
  onClose: () => void;
  profileImage: string;
}

const initialFormState: Omit<Project, 'id'> = {
  title: '',
  type: '',
  description: '',
  keyImpacts: [],
  technologies: [],
  image: '',
  logo: '',
  caseStudyPrompt: ''
};

export const AdminDashboard = ({ projects, onSaveChanges, onClose, profileImage }: AdminDashboardProps) => {
  const [localProjects, setLocalProjects] = useState<Project[]>([]);
  const [localProfileImage, setLocalProfileImage] = useState('');
  
  useEffect(() => {
    // Deep copy to avoid mutating original state
    setLocalProjects(JSON.parse(JSON.stringify(projects)));
    setLocalProfileImage(profileImage);
  }, [projects, profileImage]);

  const [url, setUrl] = useState('');
  const [isGeneratingInfo, setIsGeneratingInfo] = useState(false);
  const [isFormVisible, setIsFormVisible] = useState(false);

  const [formData, setFormData] = useState<Omit<Project, 'id'>>(initialFormState);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [generatingId, setGeneratingId] = useState<string | null>(null);

  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleArrayChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value.split(',').map(item => item.trim()) }));
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'image' | 'logo') => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleProfileImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLocalProfileImage(reader.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  
  const resetForm = () => {
      setFormData(initialFormState);
      setEditingId(null);
      setUrl('');
      setIsFormVisible(false);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setLocalProjects(localProjects.map(p => p.id === editingId ? { ...formData, id: editingId, caseStudy: p.caseStudy } : p));
    } else {
      setLocalProjects([...localProjects, { ...formData, id: Date.now().toString() }]);
    }
    resetForm();
  };
  
  const handleEdit = (project: Project) => {
    setEditingId(project.id);
    setFormData({
        ...project,
        keyImpacts: project.keyImpacts,
        technologies: project.technologies,
    });
    setIsFormVisible(true);
    setUrl(project.caseStudyPrompt || '');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
        setLocalProjects(localProjects.filter(p => p.id !== id));
    }
  };
  
  const handleCancelEdit = () => {
      resetForm();
  }

  const handleGenerateCaseStudy = async (project: Project) => {
    setGeneratingId(project.id);
    const caseStudyText = await generateCaseStudy(project);
    setLocalProjects(localProjects.map(p => p.id === project.id ? { ...p, caseStudy: caseStudyText } : p));
    setGeneratingId(null);
  };
  
  const handleGenerateInfoFromUrl = async () => {
      if(!url) return alert("Please enter a URL.");
      setIsGeneratingInfo(true);
      try {
          const projectDetails = await generateProjectDetailsFromUrl(url);
          setFormData(prev => ({...prev, ...projectDetails}));
          setIsFormVisible(true);
      } catch (error) {
          alert("Could not generate project info. Please check the URL and try again.");
          console.error(error);
      }
      setIsGeneratingInfo(false);
  }

  const handleSave = () => {
      onSaveChanges(localProjects, localProfileImage);
      onClose();
  }

  const handleExport = () => {
    setIsExportModalOpen(true);
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code).then(() => {
        setCopySuccess('Copied to clipboard!');
        setTimeout(() => setCopySuccess(''), 2000);
    }, (err) => {
        setCopySuccess('Failed to copy!');
        console.error('Could not copy text: ', err);
        setTimeout(() => setCopySuccess(''), 2000);
    });
};

  const fileContent = `import { Project } from './types';

export const initialProjectsData: Project[] = ${JSON.stringify(localProjects, null, 2)};

export const initialProfileImage = '${localProfileImage}';
`;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4" onClick={onClose}>
        <div className="bg-gray-100/90 dark:bg-[#1a1a2e]/90 backdrop-blur-lg w-full max-w-6xl h-[90vh] rounded-2xl border border-gray-300 dark:border-white/20 shadow-2xl flex flex-col motion-safe:animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-center p-6 border-b border-gray-300 dark:border-white/20">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h2>
              <div className="flex items-center gap-4">
                  <button onClick={handleExport} className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700">
                      Export for Deployment
                  </button>
                  <button onClick={handleSave} className="bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700">
                      Save Changes
                  </button>
                  <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-white/20">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
              </div>
          </div>
          <div className="flex-grow p-8 overflow-y-auto modal-scrollbar grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section & Site Settings */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white/60 dark:bg-white/10 p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-4">{editingId ? 'Edit Project' : 'Add New Project'}</h3>
                
                {!isFormVisible && !editingId ? (
                  <div className="space-y-4">
                    <p className="text-sm">Enter a project URL to automatically generate project information.</p>
                    <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Project URL" required className="w-full p-2 rounded bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"/>
                    <button onClick={handleGenerateInfoFromUrl} disabled={isGeneratingInfo} className="w-full bg-green-500 text-white p-2 rounded-lg font-semibold hover:bg-green-600 disabled:opacity-50">
                      {isGeneratingInfo ? 'Generating...' : 'Generate Project Info'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input name="title" value={formData.title} onChange={handleInputChange} placeholder="Title" required className="w-full p-2 rounded bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"/>
                    <input name="type" value={formData.type} onChange={handleInputChange} placeholder="Type (e.g., AI/ML Product)" required className="w-full p-2 rounded bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"/>
                    <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Description" required className="w-full p-2 rounded bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 h-24"/>
                    <textarea name="keyImpacts" value={Array.isArray(formData.keyImpacts) ? formData.keyImpacts.join(', ') : ''} onChange={handleArrayChange} placeholder="Key Impacts (comma-separated)" required className="w-full p-2 rounded bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 h-20"/>
                    <textarea name="technologies" value={Array.isArray(formData.technologies) ? formData.technologies.join(', ') : ''} onChange={handleArrayChange} placeholder="Technologies (comma-separated)" required className="w-full p-2 rounded bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 h-20"/>
                    <textarea name="caseStudyPrompt" value={formData.caseStudyPrompt} onChange={handleInputChange} placeholder="Case Study Prompt (URL or text)" className="w-full p-2 rounded bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 h-24"/>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-1">Project Image (for modal)</label>
                        <input type="file" onChange={(e) => handleFileUpload(e, 'image')} accept="image/*" className="w-full text-sm"/>
                        {formData.image && <img src={formData.image} alt="Preview" className="mt-2 h-20 w-auto rounded"/>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Project Logo (for card)</label>
                        <input type="file" onChange={(e) => handleFileUpload(e, 'logo')} accept="image/*" className="w-full text-sm"/>
                        {formData.logo && <img src={formData.logo} alt="Logo Preview" className="mt-2 h-20 w-auto rounded"/>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button type="submit" className="w-full bg-purple-600 text-white p-2 rounded-lg font-semibold hover:bg-purple-700">{editingId ? 'Update Project' : 'Add Project'}</button>
                      <button type="button" onClick={handleCancelEdit} className="w-full bg-gray-500 text-white p-2 rounded-lg font-semibold hover:bg-gray-600">Cancel</button>
                    </div>
                  </form>
                )}
              </div>
              <div className="bg-white/60 dark:bg-white/10 p-6 rounded-lg">
                <h3 className="font-bold text-lg mb-4">Site Settings</h3>
                <div>
                  <label className="block text-sm font-medium mb-1">"Hi Future Ally" Profile Image</label>
                  <input type="file" onChange={handleProfileImageUpload} accept="image/*" className="w-full text-sm"/>
                  {localProfileImage && <img src={localProfileImage} alt="Profile Preview" className="mt-2 h-20 w-auto rounded-full"/>}
                </div>
                <div className="mt-6 border-t border-gray-300 dark:border-white/20 pt-4">
                  <h4 className="font-bold text-md mb-2">Making Changes Live</h4>
                  <div className="text-xs text-gray-600 dark:text-gray-400 space-y-2">
                      <p>To update the live site for all visitors, you must update the source code.</p>
                      <ol className="list-decimal list-inside space-y-1">
                        <li>Click <strong>Save Changes</strong> to save your work to this browser.</li>
                        <li>Click <strong>Export for Deployment</strong> to get the updated configuration code.</li>
                        <li>Copy the code and paste it into the <code className="text-xs bg-gray-200 dark:bg-gray-700 p-1 rounded">initialData.ts</code> file in your project.</li>
                        <li>Redeploy your site to make the changes live.</li>
                      </ol>
                  </div>
                </div>
              </div>
            </div>
            {/* Projects List */}
            <div className="lg:col-span-2 space-y-4">
              {localProjects.map(project => (
                  <div key={project.id} className="bg-white/60 dark:bg-white/10 p-4 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div className="flex items-center gap-4 flex-grow">
                          {project.logo && <img src={project.logo} alt="" className="w-10 h-10 rounded-md object-contain" />}
                          <div>
                              <h4 className="font-bold">{project.title}</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{project.type}</p>
                          </div>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                          <button onClick={() => handleGenerateCaseStudy(project)} disabled={generatingId === project.id} className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 disabled:opacity-50">
                              {generatingId === project.id ? 'Generating...' : project.caseStudy ? 'Regenerate' : 'Generate Case Study'}
                          </button>
                          <button onClick={() => handleEdit(project)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">Edit</button>
                          <button onClick={() => handleDelete(project.id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">Delete</button>
                      </div>
                  </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {isExportModalOpen && (
          <div className="fixed inset-0 bg-black/70 z-[60] flex justify-center items-center p-4" onClick={() => setIsExportModalOpen(false)}>
              <div className="bg-gray-100/95 dark:bg-[#1a1a2e]/95 w-full max-w-2xl h-[70vh] rounded-2xl border border-gray-300 dark:border-white/20 shadow-2xl flex flex-col motion-safe:animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
                  <div className="flex justify-between items-center p-6 border-b border-gray-300 dark:border-white/20">
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Export Configuration</h2>
                      <button onClick={() => setIsExportModalOpen(false)} className="p-2 rounded-full hover:bg-gray-300 dark:hover:bg-white/20">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                  </div>
                  <div className="p-6 flex-grow flex flex-col min-h-0">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Copy this code and replace the entire content of your <code className="text-xs bg-gray-200 dark:bg-gray-700 p-1 rounded">initialData.ts</code> file.</p>
                      <textarea
                          readOnly
                          className="w-full flex-grow bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 p-4 rounded-lg font-mono text-xs border border-gray-300 dark:border-gray-600 resize-none"
                          value={fileContent}
                      />
                      <div className="mt-4 flex justify-end items-center gap-4">
                          <span className="text-sm text-green-600 dark:text-green-400 transition-opacity duration-300">{copySuccess}</span>
                          <button onClick={() => handleCopyCode(fileContent)} className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700">
                              Copy to Clipboard
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      )}
    </>
  );
};
