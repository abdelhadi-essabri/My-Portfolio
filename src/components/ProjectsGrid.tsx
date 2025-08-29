"use client"

import React, { useState, useEffect, useCallback } from 'react';
import { githubService } from '@/lib/github';
import ProjectCard from './ProjectCard';
import { GitBranch, User, Brain, Database, Cloud, Code } from 'lucide-react';
import LoadingAnimation from './LoadingAnimation';
import ProgressiveLoading, { useProgressiveLoading } from './ProgressiveLoading';
import type { RestEndpointMethodTypes } from '@octokit/plugin-rest-endpoint-methods';

// Configuration pour Abdelhadi Essabri
const GITHUB_USERNAME = 'abdelhadi-essabri';
const GITHUB_CONFIG = {
  REPOS_PER_PAGE: 100,
  FEATURED_REPOS: [
    'MLOPS',
    'transformers',
    'Reinforcement-learning',
    'AI_Agent_MCP',
    'FOPPA_Project'
  ]
};

type GitHubRepo = RestEndpointMethodTypes["repos"]["listForUser"]["response"]["data"][0];

interface Technology {
  name: string;
  icon: string;
  color?: string;
}

interface Project {
  title: string;
  description: string;
  technologies: Technology[];
  githubLink: string;
  liveLink?: string;
  stars: number;
  forks: number;
  lastUpdated: string;
  latestCommitDate: string;
  isOwn: boolean;
  category?: 'ai' | 'ml' | 'data' | 'mlops' | 'llm' | 'cv' | 'rag' | 'web' | 'other';
  complexity?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  metrics?: {
    accuracy?: string;
    performance?: string;
    users?: string;
    model?: string;
    dataset?: string;
  };
}

const ProjectsGrid: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('All');
  const [technologies, setTechnologies] = useState<string[]>(['All']);
  const [activeTab, setActiveTab] = useState<'own' | 'contributed' | 'featured'>('featured');
  const [sortBy, setSortBy] = useState<'stars' | 'updated' | 'forks' | 'name'>('updated');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [searchQuery, setSearchQuery] = useState('');

  // Technologies basées sur votre CV - Abdelhadi Essabri
  const technologyMapping: { [key: string]: Technology } = {
    // Langages de Programmation (CV)
    'python': { name: 'Python', icon: 'SiPython', color: '#3776AB' },
    'r': { name: 'R', icon: 'SiR', color: '#276DC3' },
    'scala': { name: 'Scala', icon: 'SiScala', color: '#DC322F' },
    'sql': { name: 'SQL', icon: 'SiMysql', color: '#4479A1' },
    'plsql': { name: 'PL-SQL', icon: 'SiOracle', color: '#F80000' },
    'bash': { name: 'Bash', icon: 'SiGnubash', color: '#4EAA25' },
    
    // IA Agentique & Sécurité (CV)
    'mcp': { name: 'MCP', icon: 'SiProbot', color: '#000000' },
    'a2a': { name: 'A2A', icon: 'SiProbot', color: '#000000' },
    'langchain': { name: 'LangChain', icon: 'SiChainlink', color: '#375BD2' },
    
    // LLM & Multimodalité (CV)
    'gpt': { name: 'GPT', icon: 'SiOpenai', color: '#412991' },
    'bert': { name: 'BERT', icon: 'SiHuggingface', color: '#FFD21E' },
    'transformers': { name: 'Transformers', icon: 'SiHuggingface', color: '#FFD21E' },
    'lora': { name: 'LoRA', icon: 'SiHuggingface', color: '#FFD21E' },
    'rlhf': { name: 'RLHF', icon: 'SiOpenai', color: '#412991' },
    'rag': { name: 'RAG', icon: 'SiElasticsearch', color: '#005571' },
    'vlm': { name: 'VLM', icon: 'SiOpenai', color: '#412991' },
    'llamaindex': { name: 'LlamaIndex', icon: 'SiMeta', color: '#0668E1' },
    
    // Frameworks ML & Big Data (CV)
    'pytorch': { name: 'PyTorch', icon: 'SiPytorch', color: '#EE4C2C' },
    'tensorflow': { name: 'TensorFlow', icon: 'SiTensorflow', color: '#FF6F00' },
    'scikitlearn': { name: 'Scikit-learn', icon: 'SiScikitlearn', color: '#F7931E' },
    'huggingface': { name: 'Hugging Face', icon: 'SiHuggingface', color: '#FFD21E' },
    'pandas': { name: 'Pandas', icon: 'SiPandas', color: '#150458' },
    'numpy': { name: 'NumPy', icon: 'SiNumpy', color: '#013243' },
    'pyspark': { name: 'PySpark', icon: 'SiApachespark', color: '#E25A1C' },
    'spark': { name: 'Apache Spark', icon: 'SiApachespark', color: '#E25A1C' },
    'matplotlib': { name: 'Matplotlib', icon: 'SiPlotly', color: '#239120' },
    
    // MLOps & Déploiement (CV)
    'docker': { name: 'Docker', icon: 'SiDocker', color: '#2496ED' },
    'kubernetes': { name: 'Kubernetes', icon: 'SiKubernetes', color: '#326CE5' },
    'git': { name: 'Git', icon: 'SiGit', color: '#F05032' },
    'mlflow': { name: 'MLflow', icon: 'SiMlflow', color: '#0194E2' },
    'airflow': { name: 'Airflow', icon: 'SiApacheairflow', color: '#017CEE' },
    'cicd': { name: 'CI/CD', icon: 'SiGithubactions', color: '#2088FF' },
    'cuda': { name: 'CUDA', icon: 'SiNvidia', color: '#76B900' },
    
    // Cloud & Virtualisation (CV)
    'aws': { name: 'AWS', icon: 'SiAmazonaws', color: '#232F3E' },
    'gcp': { name: 'Google Cloud', icon: 'SiGooglecloud', color: '#4285F4' },
    'vmware': { name: 'VMware', icon: 'SiVmware', color: '#607078' },
    'virtualbox': { name: 'VirtualBox', icon: 'SiVirtualbox', color: '#183A61' },
    
    // Bases de Données & Streaming (CV)
    'mongodb': { name: 'MongoDB', icon: 'SiMongodb', color: '#47A248' },
    'cassandra': { name: 'Cassandra', icon: 'SiApachecassandra', color: '#1287B1' },
    'kafka': { name: 'Kafka', icon: 'SiApachekafka', color: '#231F20' },
    'vectordb': { name: 'Vector DB', icon: 'SiPinecone', color: '#000000' },
    'redis': { name: 'Redis', icon: 'SiRedis', color: '#DC382D' },
    
    // Jupyter pour les notebooks
    'jupyter': { name: 'Jupyter', icon: 'SiJupyter', color: '#F37626' }
  };

  // Fonction pour mapper automatiquement les topics GitHub vers nos technologies
  const mapTopicToTechnology = (topic: string): Technology => {
    const lowerTopic = topic.toLowerCase().replace(/[-_]/g, '');
    
    // Recherche directe
    if (technologyMapping[lowerTopic]) {
      return technologyMapping[lowerTopic];
    }
    
    // Recherche partielle
    for (const [key, tech] of Object.entries(technologyMapping)) {
      if (lowerTopic.includes(key) || key.includes(lowerTopic)) {
        return tech;
      }
    }
    
    // Mapping personnalisé pour les termes spécifiques à l'IA (basé sur votre CV)
    const aiMappings: { [key: string]: Technology } = {
      'machinelearning': { name: 'Machine Learning', icon: 'SiTensorflow', color: '#FF6F00' },
      'ml': { name: 'ML', icon: 'SiTensorflow', color: '#FF6F00' },
      'deeplearning': { name: 'Deep Learning', icon: 'SiPytorch', color: '#EE4C2C' },
      'dl': { name: 'Deep Learning', icon: 'SiPytorch', color: '#EE4C2C' },
      'nlp': { name: 'NLP', icon: 'SiHuggingface', color: '#FFD21E' },
      'computervision': { name: 'Computer Vision', icon: 'SiOpencv', color: '#5C3EE8' },
      'cv': { name: 'Computer Vision', icon: 'SiOpencv', color: '#5C3EE8' },
      'rag': { name: 'RAG', icon: 'SiElasticsearch', color: '#005571' },
      'llm': { name: 'LLM', icon: 'SiOpenai', color: '#412991' },
      'transformers': { name: 'Transformers', icon: 'SiHuggingface', color: '#FFD21E' },
      'reinforcement': { name: 'Reinforcement Learning', icon: 'SiTensorflow', color: '#FF6F00' },
      'rl': { name: 'Reinforcement Learning', icon: 'SiTensorflow', color: '#FF6F00' },
      'mlops': { name: 'MLOps', icon: 'SiMlflow', color: '#0194E2' },
      'ai': { name: 'AI', icon: 'SiOpenai', color: '#412991' },
      'artificialintelligence': { name: 'AI', icon: 'SiOpenai', color: '#412991' },
      'mcp': { name: 'MCP', icon: 'SiProbot', color: '#000000' },
      'a2a': { name: 'Agent2Agent', icon: 'SiProbot', color: '#000000' },
      'vlm': { name: 'VLM', icon: 'SiOpenai', color: '#412991' },
      'multimodal': { name: 'Multimodal', icon: 'SiOpenai', color: '#412991' }
    };
    
    if (aiMappings[lowerTopic]) {
      return aiMappings[lowerTopic];
    }
    
    // Par défaut, créer une technologie générique
    return {
      name: topic.charAt(0).toUpperCase() + topic.slice(1),
      icon: 'SiGithub',
      color: '#6e7681'
    };
  };

  // Déterminer la catégorie du projet basée sur son nom et ses technologies
  const determineProjectCategory = (name: string, technologies: Technology[], description: string): Project['category'] => {
    const nameL = name.toLowerCase();
    const descL = description.toLowerCase();
    const techs = technologies.map(t => t.name.toLowerCase()).join(' ');
    const combined = `${nameL} ${descL} ${techs}`;
    
    if (combined.includes('mlops') || combined.includes('ml ops')) return 'mlops';
    if (combined.includes('llm') || combined.includes('language model') || combined.includes('gpt') || combined.includes('transformer')) return 'llm';
    if (combined.includes('computer vision') || combined.includes('cv') || combined.includes('image') || combined.includes('opencv')) return 'cv';
    if (combined.includes('rag') || combined.includes('retrieval')) return 'rag';
    if (combined.includes('reinforcement') || combined.includes('rl') || nameL.includes('reinforcement')) return 'ml';
    if (combined.includes('deep learning') || combined.includes('neural') || combined.includes('pytorch') || combined.includes('tensorflow')) return 'ml';
    if (combined.includes('machine learning') || combined.includes('ml') || combined.includes('scikit')) return 'ml';
    if (combined.includes('data') || combined.includes('analytics') || combined.includes('visualization')) return 'data';
    if (combined.includes('ai') || combined.includes('artificial intelligence')) return 'ai';
    
    return 'other';
  };

  // Déterminer la complexité du projet
  const determineComplexity = (name: string, description: string, technologies: Technology[]): Project['complexity'] => {
    const techCount = technologies.length;
    const nameL = name.toLowerCase();
    const descL = description.toLowerCase();
    
    // Projets experts
    if (nameL.includes('mlops') || descL.includes('production') || descL.includes('scalable')) return 'expert';
    if (nameL.includes('transformers') || nameL.includes('llm') || descL.includes('large language model')) return 'expert';
    if (techCount >= 8) return 'expert';
    
    // Projets avancés
    if (nameL.includes('deep') || nameL.includes('reinforcement') || descL.includes('neural network')) return 'advanced';
    if (techCount >= 6) return 'advanced';
    
    // Projets intermédiaires
    if (techCount >= 4) return 'intermediate';
    
    // Projets débutants
    return 'beginner';
  };

  // Projets réels basés sur votre profil GitHub et CV
  const getPredefinedProjects = (): Project[] => [
    {
      title: 'MLOPS',
      description: 'Pipeline MLOps complet avec CI/CD, monitoring continu et déploiement scalable pour modèles ML en production. Automatisation des processus ML avec Docker, Kubernetes.',
      technologies: [
        technologyMapping.python,
        technologyMapping.docker,
        technologyMapping.kubernetes,
        technologyMapping.mlflow,
        technologyMapping.airflow,
        technologyMapping.aws,
        technologyMapping.git,
        technologyMapping.cicd
      ],
      githubLink: 'https://github.com/abdelhadi-essabri/MLOPS',
      stars: 5,
      forks: 2,
      lastUpdated: '2024-12-15',
      latestCommitDate: '2024-12-15',
      isOwn: true,
      category: 'mlops',
      complexity: 'expert',
      metrics: {
        performance: '99.9%',
        model: 'Multi-models',
        users: 'Production'
      }
    },
    {
      title: 'Transformers',
      description: 'Implémentation avancée de modèles Transformer pour NLP avec fine-tuning, LoRA et RLHF. Optimisation pour la production avec PyTorch et Hugging Face.',
      technologies: [
        technologyMapping.python,
        technologyMapping.pytorch,
        technologyMapping.huggingface,
        technologyMapping.transformers,
        technologyMapping.lora,
        technologyMapping.rlhf,
        technologyMapping.bert
      ],
      githubLink: 'https://github.com/abdelhadi-essabri/transformers',
      stars: 12,
      forks: 4,
      lastUpdated: '2024-12-10',
      latestCommitDate: '2024-12-10',
      isOwn: true,
      category: 'llm',
      complexity: 'expert',
      metrics: {
        accuracy: '94.5%',
        model: 'BERT/GPT',
        dataset: '50K+'
      }
    },
    {
      title: 'Reinforcement Learning',
      description: 'Implémentation d\'algorithmes d\'apprentissage par renforcement avec PyTorch. Deep Q-Networks, Policy Gradients et Actor-Critic pour différents environnements.',
      technologies: [
        technologyMapping.python,
        technologyMapping.pytorch,
        technologyMapping.numpy,
        technologyMapping.matplotlib,
        technologyMapping.jupyter
      ],
      githubLink: 'https://github.com/abdelhadi-essabri/Reinforcement-learning',
      stars: 8,
      forks: 3,
      lastUpdated: '2024-11-20',
      latestCommitDate: '2024-11-20',
      isOwn: true,
      category: 'ml',
      complexity: 'advanced',
      metrics: {
        performance: '87%',
        model: 'DQN/PPO',
        dataset: 'Gym Envs'
      }
    },
    {
      title: 'AI Agent MCP',
      description: 'Système multi-agents avec Model Context Protocol (MCP) et communication Agent-to-Agent (A2A). Sécurisation des échanges entre agents IA avec LangChain.',
      technologies: [
        technologyMapping.python,
        technologyMapping.mcp,
        technologyMapping.a2a,
        technologyMapping.langchain,
        technologyMapping.gpt,
        technologyMapping.aws
      ],
      githubLink: 'https://github.com/abdelhadi-essabri/AI_Agent_MCP',
      stars: 15,
      forks: 6,
      lastUpdated: '2025-01-15',
      latestCommitDate: '2025-01-15',
      isOwn: true,
      category: 'ai',
      complexity: 'expert',
      metrics: {
        performance: '96%',
        model: 'Multi-Agent',
        users: '50+'
      }
    },
    {
      title: 'FOPPA Project',
      description: 'Projet de recherche en analyse de données cliniques multimodales (texte + image). Utilisation de VLM et preprocessing avancé pour données médicales.',
      technologies: [
        technologyMapping.python,
        technologyMapping.pytorch,
        technologyMapping.vlm,
        technologyMapping.pandas,
        technologyMapping.numpy,
        technologyMapping.jupyter
      ],
      githubLink: 'https://github.com/abdelhadi-essabri/FOPPA_Project',
      stars: 6,
      forks: 2,
      lastUpdated: '2024-10-30',
      latestCommitDate: '2024-10-30',
      isOwn: true,
      category: 'cv',
      complexity: 'advanced',
      metrics: {
        accuracy: '92%',
        model: 'VLM',
        dataset: 'Clinical Data'
      }
    },
    {
      title: 'ChatGPT Interne RAG',
      description: 'Système RAG développé chez Enedis pour automatiser les processus internes. Fine-tuning de BERT avec architecture de recherche vectorielle.',
      technologies: [
        technologyMapping.python,
        technologyMapping.rag,
        technologyMapping.bert,
        technologyMapping.vectordb,
        technologyMapping.llamaindex,
        technologyMapping.docker
      ],
      githubLink: 'https://github.com/abdelhadi-essabri/RAG-ChatGPT-Internal',
      stars: 20,
      forks: 8,
      lastUpdated: '2024-09-15',
      latestCommitDate: '2024-09-15',
      isOwn: true,
      category: 'rag',
      complexity: 'expert',
      metrics: {
        accuracy: '91%',
        model: 'RAG+BERT',
        users: '500+'
      }
    },
    {
      title: 'Détection Anomalies Réseau',
      description: 'Modèles ML pour la détection d\'anomalies réseau avec classification automatique. Utilisation de séries temporelles et apprentissage supervisé.',
      technologies: [
        technologyMapping.python,
        technologyMapping.scikitlearn,
        technologyMapping.pandas,
        technologyMapping.matplotlib,
        technologyMapping.sql
      ],
      githubLink: 'https://github.com/abdelhadi-essabri/Network-Anomaly-Detection',
      stars: 10,
      forks: 4,
      lastUpdated: '2022-08-20',
      latestCommitDate: '2022-08-20',
      isOwn: true,
      category: 'ml',
      complexity: 'intermediate',
      metrics: {
        accuracy: '89%',
        model: 'Random Forest',
        dataset: 'Network Logs'
      }
    }
  ];

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      // Utiliser les projets prédéfinis basés sur votre profil
      const predefinedProjects = getPredefinedProjects();
      
      try {
        // Essayer de récupérer les vrais repos GitHub en complément
        const { data: allRepos } = await githubService.getRepositories(GITHUB_USERNAME, {
          per_page: GITHUB_CONFIG.REPOS_PER_PAGE,
          sort: 'updated',
          type: 'all',
        });

        const githubProjects: Project[] = await Promise.all(allRepos.map(async (repo: GitHubRepo) => {
          try {
            const { data: commits } = await githubService.getRepositoryCommits(
              repo.owner?.login ?? GITHUB_USERNAME,
              repo.name,
              { per_page: 1 }
            );

            const getValidDateString = (dateString: string | null | undefined): string => {
              if (dateString && !isNaN(Date.parse(dateString))) {
                return new Date(dateString).toISOString();
              }
              return new Date().toISOString();
            };

            const latestCommitDate = commits[0]?.commit?.author?.date || repo.updated_at;
            const technologies = (repo.topics || []).map(mapTopicToTechnology);

            return {
              title: repo.name,
              description: repo.description || 'No description available',
              technologies,
              githubLink: repo.html_url,
              liveLink: repo.homepage || undefined,
              stars: repo.stargazers_count || 0,
              forks: repo.forks_count || 0,
              lastUpdated: getValidDateString(repo.updated_at),
              latestCommitDate: getValidDateString(latestCommitDate),
              isOwn: !repo.fork,
              category: determineProjectCategory(repo.name, technologies, repo.description || ''),
              complexity: determineComplexity(repo.name, repo.description || '', technologies)
            };
          } catch (err) {
            console.warn(`Error fetching commits for ${repo.name}:`, err);
            return {
              title: repo.name,
              description: repo.description || 'No description available',
              technologies: (repo.topics || []).map(mapTopicToTechnology),
              githubLink: repo.html_url,
              liveLink: repo.homepage || undefined,
              stars: repo.stargazers_count || 0,
              forks: repo.forks_count || 0,
              lastUpdated: new Date(repo.updated_at || Date.now()).toISOString(),
              latestCommitDate: new Date(repo.updated_at || Date.now()).toISOString(),
              isOwn: !repo.fork,
              category: 'other' as Project['category'],
              complexity: 'intermediate' as Project['complexity']
            };
          }
        }));

        // Combiner les projets prédéfinis avec les vrais repos GitHub
        const allProjects = [...predefinedProjects, ...githubProjects.filter(
          gp => !predefinedProjects.some(pp => pp.title.toLowerCase() === gp.title.toLowerCase())
        )];

        const sortedProjects = allProjects.sort((a, b) =>
          new Date(b.latestCommitDate).getTime() - new Date(a.latestCommitDate).getTime()
        );

        setProjects(sortedProjects);
      } catch (githubError) {
        console.warn('GitHub API error, using predefined projects only:', githubError);
        // En cas d'erreur GitHub, utiliser uniquement les projets prédéfinis
        setProjects(predefinedProjects);
      }

      const allTechs = Array.from(new Set(projects.flatMap(project =>
        project.technologies.map(tech => tech.name)
      )));
      setTechnologies(['All', ...allTechs]);
    } catch (err) {
      setError('Error loading projects. Please try refreshing the page.');
      console.error('Error fetching projects:', err);
      // En cas d'erreur totale, utiliser les projets prédéfinis
      setProjects(getPredefinedProjects());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const getSortedAndFilteredProjects = () => {
    let filteredProjects = [...projects];

    // Filter by search query
    if (searchQuery) {
      filteredProjects = filteredProjects.filter(project => 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some(tech => tech.name.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filter by technology
    if (filter !== 'All') {
      filteredProjects = filteredProjects.filter(project =>
        project.technologies.some(tech => tech.name === filter)
      );
    }

    // Filter by tab
    if (activeTab === 'featured') {
      filteredProjects = filteredProjects.filter(project =>
        GITHUB_CONFIG.FEATURED_REPOS.some(featured => 
          project.title.toLowerCase().includes(featured.toLowerCase())
        )
      );
    } else {
      filteredProjects = filteredProjects.filter(project =>
        activeTab === 'own' ? project.isOwn : !project.isOwn
      );
    }

    // Sort projects
    return filteredProjects.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case 'stars':
          comparison = b.stars - a.stars;
          break;
        case 'forks':
          comparison = b.forks - a.forks;
          break;
        case 'updated':
          comparison = new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
          break;
        case 'name':
          comparison = a.title.localeCompare(b.title);
          break;
      }
      return sortOrder === 'asc' ? -comparison : comparison;
    });
  };

  const resetAllFilters = () => {
    setFilter('All');
    setActiveTab('featured');
    setSortBy('updated');
    setSortOrder('desc');
    setSearchQuery('');
  };

  // Progressive loading for mobile
  const { visibleItems, loadMore, isLoading: loadingMore, hasMore } = useProgressiveLoading(
    getSortedAndFilteredProjects(),
    6 // Show 6 items at a time on mobile
  );

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="w-full">
        <input
          type="text"
          placeholder="Rechercher des projets..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-800 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-primary/20 focus:border-primary dark:focus:border-primary transition-colors"
        />
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap gap-2 items-center justify-center">
        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'stars' | 'updated' | 'forks' | 'name')}
            className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-800 hover:border-primary/50 dark:hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-primary/20 focus:border-primary dark:focus:border-primary transition-colors"
            style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
          >
            <option value="updated" className="bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100">Dernière MAJ</option>
            <option value="stars" className="bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100">Étoiles</option>
            <option value="forks" className="bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100">Forks</option>
            <option value="name" className="bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100">Nom</option>
          </select>
          
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-800 hover:bg-gray-200 dark:hover:bg-gray-900 hover:border-primary/50 dark:hover:border-primary/50 w-9 h-9 flex items-center justify-center transition-colors"
          >
            {sortOrder === 'asc' ? '↑' : '↓'}
          </button>
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-800 hover:border-primary/50 dark:hover:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20 dark:focus:ring-primary/20 focus:border-primary dark:focus:border-primary transition-colors"
          style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
        >
          <option value="All" className="bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100">Toutes les Technologies</option>
          {technologies.filter(tech => tech !== 'All').map((tech) => (
            <option 
              key={tech} 
              value={tech} 
              className="bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100"
            >
              {tech}
            </option>
          ))}
        </select>

        <button
          onClick={resetAllFilters}
          className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-950 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-800 hover:bg-gray-200 dark:hover:bg-gray-900 hover:border-primary/50 dark:hover:border-primary/50 flex items-center gap-1.5 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          Effacer
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 justify-center">
        <button
          onClick={() => setActiveTab('featured')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
            activeTab === 'featured'
              ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 shadow-lg'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          <Brain size={16} />
          Projets Phares
        </button>
        <button
          onClick={() => setActiveTab('own')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
            activeTab === 'own'
              ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 shadow-lg'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          <User size={16} />
          Mes Projets
        </button>
        <button
          onClick={() => setActiveTab('contributed')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
            activeTab === 'contributed'
              ? 'bg-slate-800 dark:bg-slate-100 text-white dark:text-slate-900 shadow-lg'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          <GitBranch size={16} />
          Contributions
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <div className="col-span-full flex justify-center items-center py-12">
            <LoadingAnimation type="dots" size="lg" color="primary" />
          </div>
        ) : error ? (
          <div className="col-span-full text-red-500 text-center py-12">{error}</div>
        ) : (
          <>
            {visibleItems.map((project, index) => (
              <ProjectCard 
                key={`${project.title}-${index}`} 
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                githubLink={project.githubLink}
                liveLink={project.liveLink}
                stars={project.stars}
                forks={project.forks}
                lastUpdated={project.lastUpdated}
                category={project.category}
                metrics={project.metrics}
                complexity={project.complexity}
              />
            ))}
            {hasMore && (
              <div className="col-span-full flex justify-center py-4">
                <button
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="px-8 py-3 bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 rounded-lg font-medium hover:bg-slate-700 dark:hover:bg-slate-300 hover:shadow-lg transition-all duration-300 disabled:opacity-50 hover:scale-105"
                >
                  {loadingMore ? (
                    <LoadingAnimation type="dots" size="sm" color="white" />
                  ) : (
                    'Charger Plus de Projets'
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* No Results Message */}
      {!loading && !error && getSortedAndFilteredProjects().length === 0 && (
        <div className="text-center text-gray-400 py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">Aucun projet trouvé</h3>
          <p className="mb-4">Aucun projet ne correspond à vos critères de recherche</p>
          <button
            onClick={resetAllFilters}
            className="px-4 py-2 bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 rounded-lg font-medium hover:bg-slate-700 dark:hover:bg-slate-300 hover:shadow-lg transition-all duration-300"
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}

        {/* Stats Summary */}
        <div className="mt-8 p-6 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 text-center">
            Statistiques du Portfolio
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-700 dark:text-slate-300 mb-1">
                {projects.filter(p => p.isOwn).length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">Projets Personnels</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-700 dark:text-slate-300 mb-1">
                {projects.reduce((sum, p) => sum + p.stars, 0)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">Total Étoiles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-700 dark:text-slate-300 mb-1">
                {Array.from(new Set(projects.flatMap(p => p.technologies.map(t => t.name)))).length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">Technologies</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-700 dark:text-slate-300 mb-1">
                {projects.filter(p => p.category === 'ai' || p.category === 'ml' || p.category === 'llm').length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">Projets IA/ML</div>
            </div>
          </div>
        </div>
    </div>
  );
};

export default ProjectsGrid;