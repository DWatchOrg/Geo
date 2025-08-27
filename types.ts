
export interface Project {
  id: string;
  title: string;
  type: string;
  description: string;
  keyImpacts: string[];
  technologies: string[];
  image?: string; // Base64 encoded string for the uploaded image
  logo?: string; // Base64 encoded string for the uploaded logo
  caseStudyPrompt?: string; // URL or text prompt
  caseStudy?: string; // The generated case study text
}