'use client'

import React from 'react';
import { Brain, BookOpen, Code, Zap } from 'lucide-react';

const CurrentFocus: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC] dark:bg-[#151B28] rounded-lg p-4 h-full transition-colors">
      <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600 mb-4">
        Actuellement
      </h2>
      
      <div className="space-y-4">
        {/* Recherche en cours */}
        <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-500/10 border-l-3 border-green-500">
          <div className="w-2 h-2 bg-green-500 rounded-full mt-2 animate-pulse"></div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Brain className="w-4 h-4 text-green-600 dark:text-green-400" />
              <p className="font-semibold text-sm text-green-800 dark:text-green-300">Recherche en IA Agentique</p>
            </div>
            <p className="text-xs text-green-600 dark:text-green-400">
              Développement de systèmes multi-agents avec protocole MCP
            </p>
          </div>
        </div>

        {/* Formation */}
        <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-500/10 border-l-3 border-blue-500">
        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
        <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <p className="font-semibold text-sm text-blue-800 dark:text-blue-300">Protocoles Multi-Agents</p>
            </div>
            <p className="text-xs text-blue-600 dark:text-blue-400">
            Étude approfondie des protocoles MCP et A2A pour l'intégration sécurisée
            </p>
        </div>
        </div>

        {/* Projet en développement */}
        <div className="flex items-start gap-3 p-3 rounded-lg bg-orange-50 dark:bg-orange-500/10 border-l-3 border-orange-500">
          <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Code className="w-4 h-4 text-orange-600 dark:text-orange-400" />
              <p className="font-semibold text-sm text-orange-800 dark:text-orange-300">Nouveau Projet MLOps</p>
            </div>
            <p className="text-xs text-orange-600 dark:text-orange-400">
              Pipeline d'automatisation pour modèles de Deep Learning
            </p>
          </div>
        </div>

        {/* Veille technologique */}
        <div className="flex items-start gap-3 p-3 rounded-lg bg-purple-50 dark:bg-purple-500/10 border-l-3 border-purple-500">
          <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <p className="font-semibold text-sm text-purple-800 dark:text-purple-300">Veille Technologique</p>
            </div>
            <p className="text-xs text-purple-600 dark:text-purple-400">
              Suivi des dernières avancées en IA générative et LLM
            </p>
          </div>
        </div>
      </div>

      {/* Statistique du focus actuel */}
      <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>Focus principal</span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            IA Agentique & MCP
          </span>
        </div>
      </div>
    </div>
  );
};

export default CurrentFocus;