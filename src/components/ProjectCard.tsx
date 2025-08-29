import React, { memo, useMemo } from 'react';
import { Github, ExternalLink, Star, GitFork, Brain, Zap, Database, Code, Cloud } from 'lucide-react';
import * as Si from 'react-icons/si';
import ThreeDCard from './ThreeDCard';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: Array<{
    name: string;
    icon: string;
    color?: string;
  }>;
  githubLink: string;
  liveLink?: string;
  stars: number;
  forks: number;
  lastUpdated: string;
  category?: 'ai' | 'ml' | 'data' | 'mlops' | 'llm' | 'cv' | 'rag' | 'web' | 'other';
  metrics?: {
    accuracy?: string;
    performance?: string;
    users?: string;
    model?: string;
    dataset?: string;
  };
  complexity?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

const ProjectCard = memo<ProjectCardProps>(({
  title,
  description,
  technologies,
  githubLink,
  liveLink,
  stars,
  forks,
  lastUpdated,
  category = 'other',
  metrics,
  complexity = 'intermediate'
}) => {
  // Memoize icon components mapping
  const iconComponents = useMemo(() => {
    const components: { [key: string]: React.ElementType } = {};
    Object.keys(Si).forEach(key => {
      components[key] = (Si as any)[key];
    });
    return components;
  }, []);

  // Memoize formatted date
  const formattedDate = useMemo(() => {
    const date = new Date(lastUpdated);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }, [lastUpdated]);

  const getCategoryIcon = () => {
    switch (category) {
      case 'ai':
        return <Brain size={20} className="text-slate-600 dark:text-slate-400" />;
      case 'ml':
        return <Zap size={20} className="text-gray-600 dark:text-gray-400" />;
      case 'data':
        return <Database size={20} className="text-slate-600 dark:text-slate-400" />;
      case 'mlops':
        return <Cloud size={20} className="text-gray-600 dark:text-gray-400" />;
      case 'llm':
        return <Brain size={20} className="text-slate-700 dark:text-slate-300" />;
      case 'cv':
        return <Code size={20} className="text-gray-600 dark:text-gray-400" />;
      case 'rag':
        return <Database size={20} className="text-slate-600 dark:text-slate-400" />;
      default:
        return <Github size={20} className="text-gray-500" />;
    }
  };

  const getCategoryGradient = () => {
    switch (category) {
      case 'ai':
        return 'from-slate-600 via-slate-700 to-slate-800';
      case 'ml':
        return 'from-gray-600 via-gray-700 to-gray-800';
      case 'data':
        return 'from-slate-500 via-slate-600 to-slate-700';
      case 'mlops':
        return 'from-gray-700 via-slate-800 to-slate-900';
      case 'llm':
        return 'from-slate-700 via-gray-800 to-gray-900';
      case 'cv':
        return 'from-gray-600 via-slate-700 to-slate-800';
      case 'rag':
        return 'from-slate-600 via-gray-700 to-gray-800';
      default:
        return 'from-gray-600 via-slate-700 to-gray-800';
    }
  };

  const getCategoryLabel = () => {
    switch (category) {
      case 'ai':
        return 'Intelligence Artificielle';
      case 'ml':
        return 'Machine Learning';
      case 'data':
        return 'Data Science';
      case 'mlops':
        return 'MLOps';
      case 'llm':
        return 'Large Language Model';
      case 'cv':
        return 'Computer Vision';
      case 'rag':
        return 'RAG System';
      default:
        return 'Projet';
    }
  };

  const getComplexityColor = () => {
    switch (complexity) {
      case 'beginner':
        return 'text-green-700 bg-green-50 dark:bg-green-900/10 dark:text-green-400 border border-green-200 dark:border-green-800';
      case 'intermediate':
        return 'text-amber-700 bg-amber-50 dark:bg-amber-900/10 dark:text-amber-400 border border-amber-200 dark:border-amber-800';
      case 'advanced':
        return 'text-orange-700 bg-orange-50 dark:bg-orange-900/10 dark:text-orange-400 border border-orange-200 dark:border-orange-800';
      case 'expert':
        return 'text-slate-700 bg-slate-100 dark:bg-slate-800/50 dark:text-slate-300 border border-slate-300 dark:border-slate-600';
      default:
        return 'text-gray-600 bg-gray-50 dark:bg-gray-800/50 dark:text-gray-400 border border-gray-200 dark:border-gray-700';
    }
  };

  return (
    <ThreeDCard intensity={0.05} className="group relative overflow-hidden rounded-xl p-1 transition-all duration-500 hover:scale-[1.02] hover:shadow-xl flex-grow">
      <div className={`absolute inset-0 bg-gradient-to-r ${getCategoryGradient()} opacity-75 transition-all duration-500 group-hover:opacity-100`}></div>
      <div className="relative h-full rounded-lg bg-white p-6 dark:bg-gray-800 transition-all duration-500 dark:bg-opacity-80 backdrop-blur-sm flex flex-col">
        
        {/* Header with category icon */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {getCategoryIcon()}
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              {getCategoryLabel()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${getComplexityColor()}`}>
              {complexity.charAt(0).toUpperCase() + complexity.slice(1)}
            </span>
            <div className="text-xs text-gray-400">
              {formattedDate}
            </div>
          </div>
        </div>

        <h3 className="mb-3 text-xl md:text-2xl font-bold text-gray-800 dark:text-white">{title}</h3>
        <p className="mb-4 text-sm md:text-base text-gray-600 dark:text-gray-300 flex-grow">{description}</p>
        
        {/* Enhanced Metrics section for AI/ML/MLOps projects */}
        {metrics && (
          <div className="mb-4 grid grid-cols-2 md:grid-cols-3 gap-2">
            {metrics.accuracy && (
              <div className="text-center bg-slate-50 dark:bg-slate-800/30 rounded-lg p-2 border border-slate-200 dark:border-slate-700">
                <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{metrics.accuracy}</div>
                <div className="text-xs text-gray-500">Précision</div>
              </div>
            )}
            {metrics.performance && (
              <div className="text-center bg-slate-50 dark:bg-slate-800/30 rounded-lg p-2 border border-slate-200 dark:border-slate-700">
                <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{metrics.performance}</div>
                <div className="text-xs text-gray-500">Performance</div>
              </div>
            )}
            {metrics.model && (
              <div className="text-center bg-slate-50 dark:bg-slate-800/30 rounded-lg p-2 border border-slate-200 dark:border-slate-700">
                <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{metrics.model}</div>
                <div className="text-xs text-gray-500">Modèle</div>
              </div>
            )}
            {metrics.dataset && (
              <div className="text-center bg-slate-50 dark:bg-slate-800/30 rounded-lg p-2 border border-slate-200 dark:border-slate-700">
                <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{metrics.dataset}</div>
                <div className="text-xs text-gray-500">Dataset</div>
              </div>
            )}
            {metrics.users && (
              <div className="text-center bg-slate-50 dark:bg-slate-800/30 rounded-lg p-2 border border-slate-200 dark:border-slate-700">
                <div className="text-sm font-bold text-slate-700 dark:text-slate-300">{metrics.users}</div>
                <div className="text-xs text-gray-500">Utilisateurs</div>
              </div>
            )}
          </div>
        )}

        <div className="mt-auto space-y-4">
          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, index) => {
              const IconComponent = iconComponents[tech.icon];
              return IconComponent ? (
                <div
                  key={index}
                  className="inline-flex items-center bg-gray-100 dark:bg-gray-700 rounded-md px-2 py-1 transition-all duration-200 hover:scale-105"
                >
                  <div 
                    className="w-4 h-4 mr-1"
                    style={{ color: tech.color }}
                  >
                    <IconComponent className="w-full h-full" />
                  </div>
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    {tech.name}
                  </span>
                </div>
              ) : (
                <div
                  key={index}
                  className="inline-flex items-center bg-gray-100 dark:bg-gray-700 rounded-md px-2 py-1 transition-all duration-200 hover:scale-105"
                >
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    {tech.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Stats */}
          <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-4">
              <span className="flex items-center transition-all duration-200 hover:text-yellow-500">
                <Star size={16} className="mr-1 text-yellow-500" />
                <span>{stars}</span>
              </span>
              <span className="flex items-center transition-all duration-200 hover:text-blue-500">
                <GitFork size={16} className="mr-1 text-blue-500" />
                <span>{forks}</span>
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex justify-between gap-2">
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100 transition-all duration-300 hover:scale-105 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 px-3 py-2 rounded-lg flex-1 justify-center border border-slate-200 dark:border-slate-600"
            >
              <Github className="mr-1" size={18} />
              <span className="text-sm font-medium">Code Source</span>
            </a>
            {liveLink && (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-slate-800 hover:text-slate-900 dark:text-slate-200 dark:hover:text-slate-100 transition-all duration-300 hover:scale-105 bg-slate-800 dark:bg-slate-200 hover:bg-slate-700 dark:hover:bg-slate-300 text-white dark:text-slate-900 px-3 py-2 rounded-lg flex-1 justify-center"
              >
                <ExternalLink className="mr-1" size={18} />
                <span className="text-sm font-medium">Démo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </ThreeDCard>
  );
});

ProjectCard.displayName = 'ProjectCard';

export default ProjectCard;