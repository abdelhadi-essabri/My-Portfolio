import { dataScienceProjectsData } from '@/data/dataScienceProjects';
import { websitesData } from '@/data/websites';
import { graphicsData } from '@/data/graphics';
import resumeData from '@/data/resumeData.json';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// Knowledge base interface
export interface KnowledgeItem {
  id: string;
  type: 'project' | 'website' | 'graphic' | 'experience' | 'education' | 'skill' | 'blog_post' | 'personal_info';
  title: string;
  content: string;
  metadata: Record<string, any>;
  embedding?: number[];
}

// Personal information and summary for Abdelhadi Essabri
const personalInfo: KnowledgeItem = {
  id: 'personal-info',
  type: 'personal_info',
  title: 'Abdelhadi Essabri - Ingénieur IA & Machine Learning',
  content: `
    Je suis Abdelhadi Essabri, Ingénieur Intelligence Artificielle & Data Science avec 3 ans d'expérience en IA agentique, 
    LLM avancés, Deep Learning et MLOps. Basé à Marseille, France, je me spécialise dans les architectures RAG, 
    le fine-tuning de modèles et le déploiement scalable avec CI/CD.

    Expérience Professionnelle Actuelle:
    - Ingénieur IA à l'Aix-Marseille Université – UAR HIPE Human Lab (Janvier 2025 - Présent)
    - Développement de modèles LLM/VLM multimodaux pour l'analyse de données cliniques
    - Implémentation de systèmes multi-agents avec MCP (Model Context Protocol) et A2A (Agent2Agent)
    - Anciennement Ingénieur IA chez Enedis (2022-2024) - ChatGPT interne avec RAG

    Expertise Principale:
    - IA Agentique & Sécurité: MCP, A2A, LangChain, Inter-agent Communication
    - LLM & Multimodalité: GPT, BERT, Transformers, LoRA, RLHF, RAG, VLM, LlamaIndex
    - MLOps & Déploiement: Docker, Kubernetes, Git, MLflow, Airflow, CI/CD, CUDA
    - Machine Learning & Deep Learning: PyTorch, TensorFlow, Scikit-learn, Hugging Face
    - Cloud & Virtualisation: AWS, GCP, VMware, VirtualBox
    - Langages: Python, R, Scala, SQL, PL-SQL, Bash

    Coordonnées:
    - Email: essabriabdelhadi28@gmail.com
    - Téléphone: 07 74 10 44 00
    - LinkedIn: https://www.linkedin.com/in/abdelhadi-essabri
    - GitHub: https://github.com/abdelhadi-essabri
    - Localisation: Marseille, France

    Je suis passionné par l'IA agentique et les systèmes multi-agents sécurisés, avec une expertise particulière 
    en fine-tuning de modèles et déploiement de solutions IA en production.
  `,
  metadata: {
    location: 'Marseille, France',
    email: 'essabriabdelhadi28@gmail.com',
    phone: '07 74 10 44 00',
    linkedin: 'https://www.linkedin.com/in/abdelhadi-essabri',
    github: 'https://github.com/abdelhadi-essabri',
    languages: ['Français', 'Anglais'],
    currentPosition: 'Ingénieur IA - Aix-Marseille Université',
    specialization: 'IA Agentique, LLM, MLOps'
  }
};

// Build comprehensive knowledge base
export function buildKnowledgeBase(): KnowledgeItem[] {
  const knowledgeItems: KnowledgeItem[] = [personalInfo];

  // Add AI/ML projects from resumeData.json
  if (resumeData.projects) {
    resumeData.projects.forEach(project => {
      knowledgeItems.push({
        id: `ai-project-${project.name.toLowerCase().replace(/\s+/g, '-')}`,
        type: 'project',
        title: project.name,
        content: `
          Projet IA: ${project.name}
          Description: ${project.description}
          Technologies: ${project.technologies.join(', ')}
          Étoiles GitHub: ${project.stars}
          Forks: ${project.forks}
          ${project.link ? `Lien GitHub: ${project.link}` : ''}
          
          Ce projet démontre mon expertise en ${project.technologies.includes('python') ? 'développement Python' : 'développement logiciel'} 
          ${project.technologies.includes('pytorch') || project.technologies.includes('tensorflow') ? 'et en Machine Learning' : ''}
          ${project.technologies.includes('docker') || project.technologies.includes('kubernetes') ? 'avec des compétences MLOps' : ''}.
        `,
        metadata: {
          technologies: project.technologies,
          stars: project.stars,
          forks: project.forks,
          githubUrl: project.link,
          featured: project.stars > 5 // Projects with more than 5 stars are featured
        }
      });
    });
  }

  // Add work experience from resumeData.json
  if (resumeData.experience) {
    resumeData.experience.forEach((exp, index) => {
      knowledgeItems.push({
        id: `experience-${index}`,
        type: 'experience',
        title: `${exp.position} chez ${exp.company}`,
        content: `
          Poste: ${exp.position}
          Entreprise: ${exp.company}
          Période: ${exp.startDate} - ${exp.endDate}
          Localisation: ${exp.location}
          Description: ${exp.description}
          Technologies utilisées: ${exp.technologies.join(', ')}
          
          Cette expérience a renforcé mes compétences en ${exp.technologies.includes('Python') ? 'développement Python,' : ''}
          ${exp.technologies.includes('PyTorch') || exp.technologies.includes('TensorFlow') ? 'Machine Learning,' : ''}
          ${exp.technologies.includes('Docker') ? 'containerisation et déploiement,' : ''}
          et en résolution de problèmes techniques complexes.
        `,
        metadata: {
          company: exp.company,
          position: exp.position,
          startDate: exp.startDate,
          endDate: exp.endDate,
          location: exp.location,
          technologies: exp.technologies,
          isCurrent: exp.endDate === 'Présent'
        }
      });
    });
  }

  // Add education from resumeData.json
  if (resumeData.education) {
    resumeData.education.forEach((edu, index) => {
      knowledgeItems.push({
        id: `education-${index}`,
        type: 'education',
        title: `${edu.degree} - ${edu.institution}`,
        content: `
          Diplôme: ${edu.degree}
          Institution: ${edu.institution}
          Période: ${edu.startDate} - ${edu.endDate}
          Description: ${edu.description}
          Technologies étudiées: ${edu.technologies.join(', ')}
          
          Cette formation m'a donné une base solide en ${edu.technologies.includes('Deep Learning') ? 'Deep Learning,' : ''}
          ${edu.technologies.includes('PyTorch') ? 'PyTorch,' : ''}
          ${edu.technologies.includes('Machine Learning') ? 'Machine Learning,' : ''}
          et en méthodes de recherche avancées.
        `,
        metadata: {
          institution: edu.institution,
          degree: edu.degree,
          startDate: edu.startDate,
          endDate: edu.endDate,
          technologies: edu.technologies,
          level: edu.degree.includes('Master') ? 'master' : edu.degree.includes('Diplôme') ? 'bachelor' : 'other'
        }
      });
    });
  }

  // Add skills from resumeData.json
  if (resumeData.skills) {
    resumeData.skills.forEach(skill => {
      knowledgeItems.push({
        id: `skill-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
        type: 'skill',
        title: skill,
        content: `
          Compétence: ${skill}
          Niveau: Professionnel
          Utilisée dans de nombreux projets et missions professionnelles
          
          ${skill.includes('Python') ? 'Langage principal pour le développement IA et ML' : ''}
          ${skill.includes('PyTorch') || skill.includes('TensorFlow') ? 'Framework principal pour le Deep Learning' : ''}
          ${skill.includes('Docker') || skill.includes('Kubernetes') ? 'Outil essentiel pour le déploiement MLOps' : ''}
          ${skill.includes('AWS') || skill.includes('GCP') ? 'Plateforme cloud pour le déploiement scalable' : ''}
        `,
        metadata: {
          skill: skill,
          category: categorizeSkill(skill),
          proficiency: 'professional'
        }
      });
    });
  }

  return knowledgeItems;
}

// Load blog posts from the posts directory
export function loadBlogPosts(): KnowledgeItem[] {
  const blogPosts: KnowledgeItem[] = [];
  
  try {
    const postsDirectory = path.join(process.cwd(), 'posts');
    
    if (fs.existsSync(postsDirectory)) {
      const fileNames = fs.readdirSync(postsDirectory);
      
      fileNames.forEach(fileName => {
        if (fileName.endsWith('.md')) {
          const fullPath = path.join(postsDirectory, fileName);
          const fileContents = fs.readFileSync(fullPath, 'utf8');
          const { data, content } = matter(fileContents);
          
          blogPosts.push({
            id: `blog-${fileName.replace('.md', '')}`,
            type: 'blog_post',
            title: data.title || fileName.replace('.md', ''),
            content: `
              Article de blog: ${data.title}
              Date: ${data.date}
              Auteur: Abdelhadi Essabri
              Catégorie: ${data.category}
              Tags: ${data.tags?.join(', ') || ''}
              Description: ${data.description}
              
              Contenu: ${content}
            `,
            metadata: {
              date: data.date,
              author: 'Abdelhadi Essabri',
              category: data.category,
              tags: data.tags || [],
              description: data.description,
              fileName: fileName
            }
          });
        }
      });
    }
  } catch (error) {
    console.error('Error loading blog posts:', error);
  }
  
  return blogPosts;
}

// Categorize skills for better organization - updated for AI/ML focus
function categorizeSkill(skill: string): string {
  const skillLower = skill.toLowerCase();
  
  // AI/ML Frameworks and Libraries
  if (['pytorch', 'tensorflow', 'scikit-learn', 'hugging face', 'transformers', 'opencv'].includes(skillLower)) {
    return 'ai_ml_frameworks';
  }
  // Programming Languages
  else if (['python', 'r', 'scala', 'javascript', 'typescript', 'sql', 'pl-sql', 'bash'].includes(skillLower)) {
    return 'programming_languages';
  }
  // MLOps and Deployment
  else if (['docker', 'kubernetes', 'mlflow', 'airflow', 'ci/cd', 'cuda', 'git'].includes(skillLower)) {
    return 'mlops_deployment';
  }
  // Cloud Platforms
  else if (['aws', 'gcp', 'google cloud platform', 'vmware', 'virtualbox'].includes(skillLower)) {
    return 'cloud_platforms';
  }
  // Databases and Data Processing
  else if (['mongodb', 'cassandra', 'kafka', 'vector databases', 'redis', 'pyspark', 'apache spark'].includes(skillLower)) {
    return 'data_storage';
  }
  // AI/ML Specializations
  else if (['mcp', 'a2a', 'langchain', 'rag', 'lora', 'rlhf', 'vlm', 'llamaindex', 'deep learning', 'machine learning', 'computer vision', 'nlp'].includes(skillLower)) {
    return 'ai_specializations';
  }
  // Data Science Tools
  else if (['pandas', 'numpy', 'matplotlib', 'jupyter'].includes(skillLower)) {
    return 'data_science_tools';
  }
  else {
    return 'other';
  }
}

// Search knowledge base for relevant content - enhanced for AI/ML domain
export function searchKnowledgeBase(query: string, knowledgeBase: KnowledgeItem[], limit: number = 5): KnowledgeItem[] {
  const queryLower = query.toLowerCase();
  const scored = knowledgeBase
    .map(item => {
      let score = 0;
      const titleLower = item.title.toLowerCase();
      const contentLower = item.content.toLowerCase();
      
      // Title matches (higher weight)
      if (titleLower.includes(queryLower)) score += 10;
      
      // Content matches
      const words = queryLower.split(' ');
      words.forEach(word => {
        if (word.length > 2) {
          if (titleLower.includes(word)) score += 5;
          if (contentLower.includes(word)) score += 1;
        }
      });
      
      // AI/ML specific boosts
      if ((queryLower.includes('ia') || queryLower.includes('intelligence artificielle') || queryLower.includes('ai')) && 
          (item.type === 'project' || item.type === 'experience')) score += 5;
      if (queryLower.includes('machine learning') || queryLower.includes('ml')) score += 4;
      if (queryLower.includes('llm') || queryLower.includes('language model')) score += 4;
      if (queryLower.includes('mlops') || queryLower.includes('déploiement')) score += 4;
      if (queryLower.includes('rag') || queryLower.includes('retrieval')) score += 4;
      if (queryLower.includes('agentique') || queryLower.includes('multi-agent')) score += 4;
      
      // Type-specific boosts
      if (queryLower.includes('projet') && item.type === 'project') score += 3;
      if (queryLower.includes('expérience') && item.type === 'experience') score += 3;
      if (queryLower.includes('formation') && item.type === 'education') score += 3;
      if (queryLower.includes('compétence') && item.type === 'skill') score += 3;
      
      return { item, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ item }) => item);
  
  return scored;
}

// Get comprehensive context for AI prompts - updated for Abdelhadi
export function getComprehensiveContext(): string {
  const knowledgeBase = buildKnowledgeBase();
  const blogPosts = loadBlogPosts();
  const allItems = [...knowledgeBase, ...blogPosts];
  
  // Group by type for organized context
  const context = {
    personalInfo: allItems.filter(item => item.type === 'personal_info'),
    featuredProjects: allItems.filter(item => item.type === 'project' && item.metadata.featured),
    coreSkills: allItems.filter(item => item.type === 'skill' && 
      ['ai_ml_frameworks', 'ai_specializations', 'mlops_deployment'].includes(item.metadata.category)),
    experience: allItems.filter(item => item.type === 'experience').slice(0, 3),
    education: allItems.filter(item => item.type === 'education')
  };
  
  return `
CONTEXTE PORTFOLIO COMPLET POUR ABDELHADI ESSABRI:

=== INFORMATIONS PERSONNELLES ===
${context.personalInfo.map(item => item.content).join('\n')}

=== PROJETS IA PHARES ===
${context.featuredProjects.map(item => item.content).join('\n\n')}

=== EXPÉRIENCE PROFESSIONNELLE RÉCENTE ===
${context.experience.map(item => item.content).join('\n\n')}

=== COMPÉTENCES PRINCIPALES ===
${context.coreSkills.slice(0, 15).map(item => item.title).join(', ')}

=== FORMATION ACADÉMIQUE ===
${context.education.map(item => item.content).join('\n\n')}
  `.trim();
}

// Get all knowledge base items
export function getAllKnowledgeItems(): KnowledgeItem[] {
  const knowledgeBase = buildKnowledgeBase();
  const blogPosts = loadBlogPosts();
  return [...knowledgeBase, ...blogPosts];
}