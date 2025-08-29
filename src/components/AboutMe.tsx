import React from 'react';
import Image from 'next/image';
import heroImage from "@/assets/abdelhadi.jpg";
import { GithubIcon, Linkedin, Phone, Mail } from 'lucide-react';
import { AnimatedLink } from './MicroInteractions';

const AboutMe: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC] dark:bg-[#151B28] rounded-lg p-4 h-full transition-colors">
      <div className="flex flex-col h-full">
        <div className="flex flex-col md:flex-row gap-6 mt-8">
          <div className="flex-shrink-0">
            <Image
              src={heroImage}
              alt="Abdelhadi Essabri - Ingénieur Intelligence Artificielle & Data Science"
              className="rounded-full w-24 h-24 object-cover ring-2 ring-slate-500/20"
              priority
              sizes="96px"
              quality={85}
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col h-full">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  Abdelhadi Essabri
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">@abdelhadi-essabri</p>
              </div>
              
              <div className="flex-1 bg-gray-50 dark:bg-[#1E2330] rounded-lg p-4 mb-8 mt-4">
                <div className="space-y-3">
                  <p className="text-md text-gray-600 dark:text-gray-300 leading-relaxed">
                    Salut ! Je suis Abdelhadi — Ingénieur IA & Machine Learning Engineer avec 3 ans d'expérience en IA agentique, 
                    LLM avancés et MLOps. Actuellement à l'Université Aix-Marseille (Human Lab), je développe des modèles 
                    multimodaux pour l'analyse de données cliniques et des systèmes multi-agents sécurisés.
                  </p>
                  <p className="text-md text-gray-600 dark:text-gray-300 leading-relaxed">
                    Ma passion : transformer des architectures complexes (RAG, fine-tuning, MCP/A2A) en solutions scalables 
                    qui révolutionnent l'interaction homme-machine. Expert en déploiement ML en production avec Docker, 
                    Kubernetes et pipelines CI/CD.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      IA Agentique
                    </span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      LLM & RAG
                    </span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      MLOps
                    </span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      Computer Vision
                    </span>
                  </div>
                </div>
              </div>
              <div id="about" className="...">
                {/* contenu du composant AboutMe */}
              </div>

              <div className="mt-auto">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <AnimatedLink 
                      href="https://github.com/abdelhadi-essabri"
                      className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
                      aria-label="GitHub Profile"
                    >
                      <GithubIcon className="w-5 h-5" />
                    </AnimatedLink>
                    <AnimatedLink 
                      href="https://www.linkedin.com/in/abdelhadi-essabri"
                      className="text-gray-500 hover:text-slate-600 dark:text-gray-400 dark:hover:text-slate-400 transition-colors"
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin className="w-5 h-5" />
                    </AnimatedLink>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Mail className="w-3 h-3" />
                      <span>essabriabdelhadi28@gmail.com</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Phone className="w-3 h-3" />
                      <span>07 74 10 44 00</span>
                    </div>
                  </div>
                </div>
                <div className="mt-2 text-xs text-gray-400 dark:text-gray-500">
                  📍 Marseille, France • 💼 Aix-Marseille Université
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;