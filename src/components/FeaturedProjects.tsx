'use client'

import React from 'react';
import { Github, Bot, Brain, Zap } from 'lucide-react';
import { 
  SiTensorflow, SiJupyter, SiGithubactions
} from 'react-icons/si';

// Projets entreprise (expérience professionnelle)
const enterpriseProjects = [
  {
    id: 1,
    name: "Modèles LLM/VLM Multimodaux Cliniques",
    company: "Aix-Marseille Université",
    period: "Jan. 2025 - Présent",
    description: "Développement de modèles multimodaux pour l'analyse de données cliniques (texte + image) avec systèmes multi-agents MCP et A2A.",
    technologies: ["LLM", "VLM", "MCP", "A2A", "MLOps"],
    features: ["Analyse multimodale", "Systèmes multi-agents", "Benchmarks personnalisés", "Production scalable"],
    icon: <Brain className="w-5 h-5 text-blue-600" />,
    gradient: "from-blue-600 to-indigo-600",
    type: "enterprise"
  },
  {
    id: 2,
    name: "ChatGPT Interne avec RAG - Enedis",
    company: "Enedis",
    period: "Sept. 2022 - Sept. 2024",
    description: "Développement d'un assistant IA interne avec technologie RAG pour automatiser les processus et optimiser l'accès à l'information du personnel.",
    technologies: ["ChatGPT", "RAG", "BERT", "LoRA", "RLHF"],
    features: ["Fine-tuning LLMs", "Détection de fraude", "Vision multimodale", "Pipeline MLOps"],
    icon: <Bot className="w-5 h-5 text-green-600" />,
    gradient: "from-green-600 to-emerald-600",
    type: "enterprise"
  },
  {
    id: 3,
    name: "Détection d'Anomalies Réseau",
    company: "AFD.TECH",
    period: "Fév. 2022 - Août 2022",
    description: "Détection et classification d'anomalies réseau via ML et analyses prédictives avec automatisation de l'étiquetage.",
    technologies: ["Machine Learning", "Python", "Analyses Prédictives", "QoS"],
    features: ["Classification ML", "Automatisation", "Amélioration QoS", "Analyses réseau"],
    icon: <Zap className="w-5 h-5 text-yellow-600" />,
    gradient: "from-yellow-600 to-orange-600",
    type: "enterprise"
  }
];

// Projets personnels (open source)
const personalProjects = [
  {
    id: 4,
    name: "Chatbot FastMCP avec JSON-RPC",
    description: "Un chatbot intelligent utilisant le protocole MCP avec FastMCP et JSON-RPC pour communiquer avec trois serveurs spécialisés : calculatrice, gestion de fichiers et employés.",
    technologies: ["Python", "FastMCP", "Azure OpenAI", "JSON-RPC", "Langchain"],
    features: ["Trois serveurs MCP spécialisés", "Architecture JSON-RPC complète", "Communication asynchrone", "Validation et sécurité"],
    github: "https://github.com/abdelhadi-essabri/AI_Agent_MCP",
    icon: <Bot className="w-5 h-5 text-blue-500" />,
    gradient: "from-blue-500 to-cyan-500",
    type: "personal"
  },
  {
    id: 5,
    name: "Transformers from Scratch",
    description: "Implémentation complète d'un modèle Transformer en PyTorch avec encodeur, décodeur et mécanisme d'attention multi-têtes pour le traitement du langage naturel.",
    technologies: ["Python", "PyTorch", "Deep Learning", "NLP", "Transformers"],
    features: ["Mécanisme d'attention", "Encodeur-Décodeur", "Code documenté", "Formation pratique"],
    github: "https://github.com/abdelhadi-essabri/transformers",
    icon: <SiTensorflow className="w-5 h-5 text-orange-500" />,
    gradient: "from-orange-500 to-red-500",
    type: "personal"
  },
  {
    id: 6,
    name: "Reinforcement Learning Q-learning & SARSA",
    description: "Implémentation des algorithmes Q-learning et SARSA pour résoudre un problème de navigation dans une grille avec obstacles et récompenses variables.",
    technologies: ["Python", "Reinforcement Learning", "NumPy", "Matplotlib", "Jupyter"],
    features: ["Q-learning off-policy", "SARSA on-policy", "Visualisations interactives", "Comparaison d'algorithmes"],
    github: "https://github.com/abdelhadi-essabri/reinforcement-learning",
    icon: <SiJupyter className="w-5 h-5 text-purple-500" />,
    gradient: "from-purple-500 to-pink-500",
    type: "personal"
  },
  {
    id: 7,
    name: "Wine Quality MLOps Pipeline",
    description: "Pipeline MLOps complet avec Random Forest pour prédire la qualité du vin, automatisé via GitHub Actions avec métriques et visualisations.",
    technologies: ["Python", "Scikit-learn", "GitHub Actions", "MLOps", "CI/CD"],
    features: ["Pipeline automatisé", "Random Forest Regressor", "Métriques de performance", "Visualisations automatiques"],
    github: "https://github.com/abdelhadi-essabri/MLOPS",
    icon: <SiGithubactions className="w-5 h-5 text-green-500" />,
    gradient: "from-green-500 to-emerald-500",
    type: "personal"
  }
];

const FeaturedProjects: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC] dark:bg-[#151B28] rounded-lg p-4 h-full transition-colors">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center">
          <Bot className="w-3 h-3 text-white" />
        </div>
        <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
          Projets en Vedette
        </h2>
      </div>

      {/* Projets Entreprise */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          Expérience Professionnelle
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {enterpriseProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-gradient-to-br dark:from-[#1E1E2E] dark:to-[#2D2D44] rounded-lg p-4 border border-gray-200 dark:border-gray-800/50 hover:border-blue-500/30 dark:hover:border-blue-500/30 transition-all duration-300"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${project.gradient} bg-opacity-10`}>
                  {project.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight mb-1">
                    {project.name}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-2">
                    <span className="font-medium text-blue-600 dark:text-blue-400">{project.company}</span>
                    <span>•</span>
                    <span>{project.period}</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1 mb-3">
                {project.technologies.slice(0, 4).map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="text-xs text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  Projet Entreprise
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projets Personnels */}
      <div>
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
          Projets Open Source
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {personalProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-gradient-to-br dark:from-[#1E1E2E] dark:to-[#2D2D44] rounded-lg p-4 flex flex-col border border-gray-200 dark:border-gray-800/50 hover:border-orange-500/30 dark:hover:border-orange-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${project.gradient} bg-opacity-10`}>
                  {project.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight">
                    {project.name}
                  </h4>
                </div>
              </div>

              <p className="text-xs text-gray-600 dark:text-gray-400 mb-3 line-clamp-3 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1 mb-3">
                {project.technologies.slice(0, 3).map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-500/20"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors"
                  >
                    <Github className="w-3 h-3" />
                    Code
                  </a>
                </div>
                
                <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span>Open Source</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProjects;