
import { GoogleGenAI } from "@google/genai";
import { Project } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // This is a fallback for development; in a real environment, the key should be set.
  console.warn("API_KEY environment variable not set. Using a placeholder. AI features will not work.");
}
const ai = new GoogleGenAI({ apiKey: API_KEY || "YOUR_API_KEY_HERE" });


export const generateCaseStudy = async (project: Project): Promise<string> => {
    if (!project.caseStudyPrompt) {
        return "No prompt was provided for this project to generate a case study.";
    }

    const prompt = `
        Generate a professional and robust case study for a software project.
        NEVER mention that this content is AI-generated or that you are an AI.
        Present it as a human-written analysis.
        The tone should be professional, confident, and focused on business impact and technical excellence.
        Use Markdown for formatting (e.g., headings with ###, bold with **, lists with -).

        Here are the project details:
        - Title: ${project.title}
        - Type: ${project.type}
        - Description: ${project.description}
        - Key Impacts: ${project.keyImpacts.join(', ')}
        - Technologies Used: ${project.technologies.join(', ')}

        Use the following context to expand on the case study. This could be a URL to the project or a detailed description of the challenge and solution:
        Context: "${project.caseStudyPrompt}"

        Structure the case study with the following sections using Markdown headings:
        ### Challenge
        Briefly describe the problem or opportunity the project addressed based on the context.

        ### Solution
        Detail the solution that was built. Describe the core features and the strategic approach.

        ### Process & Execution
        Explain the development process, mentioning key technologies and methodologies used.

        ### Results & Impact
        Quantify the success using the key impact metrics provided and expand on them. Conclude with the overall value delivered.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating case study:", error);
        return "An error occurred while generating the case study. Please check the console for more details. Ensure your API key is correctly configured.";
    }
};

export const generateProjectDetailsFromUrl = async (url: string): Promise<Partial<Omit<Project, 'id'>>> => {
    const prompt = `
        Analyze the website at this URL: ${url}
        Act as a senior product manager creating a portfolio entry for this project.
        Based on the website's content, generate the following details.
        If you cannot find specific information, make a reasonable, professional inference based on the context.

        Provide the output in the following format, and ONLY this format. Do not add any other text or explanations.
        Title: [Project Title]
        Type: [e.g., SaaS Platform, Mobile App, AI/ML Product]
        Description: [A concise, one-paragraph summary of the project.]
        KeyImpacts: [A comma-separated list of 3 key business or user impacts, e.g., Increased user engagement by 20%, Reduced operational costs, Acquired 100k+ users]
        Technologies: [A comma-separated list of likely technologies used, e.g., React, Node.js, Python, AWS]
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        const text = response.text;
        const generatedData: Partial<Omit<Project, 'id'>> = {};

        const titleMatch = text.match(/Title: (.*)/);
        if (titleMatch) generatedData.title = titleMatch[1].trim();

        const typeMatch = text.match(/Type: (.*)/);
        if (typeMatch) generatedData.type = typeMatch[1].trim();

        const descriptionMatch = text.match(/Description: (.*)/);
        if (descriptionMatch) generatedData.description = descriptionMatch[1].trim();
        
        const keyImpactsMatch = text.match(/KeyImpacts: (.*)/);
        if (keyImpactsMatch) generatedData.keyImpacts = keyImpactsMatch[1].split(',').map(s => s.trim());

        const technologiesMatch = text.match(/Technologies: (.*)/);
        if (technologiesMatch) generatedData.technologies = technologiesMatch[1].split(',').map(s => s.trim());
        
        generatedData.caseStudyPrompt = url;

        return generatedData;
    } catch (error) {
        console.error("Error generating project details:", error);
        throw new Error("Failed to generate project details from URL.");
    }
};