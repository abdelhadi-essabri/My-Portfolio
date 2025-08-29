'use client'

import React from 'react';
import { Building2 } from 'lucide-react';
import Image from 'next/image';

// Import des logos
import amuLogo from '@/assets/logos/amu-logo.png';
import enedisLogo from '@/assets/logos/enedis-logo.png';
import afdLogo from '@/assets/logos/afd-logo.png';

interface Company {
  name: string;
  shortName: string;
  logo: any;
  sector: string;
  current?: boolean;
}

const companies: Company[] = [
  {
    name: 'Aix-Marseille Université',
    shortName: 'AMU',
    logo: amuLogo,
    sector: 'Recherche & Innovation',
    current: true
  },
  {
    name: 'Enedis',
    shortName: 'Enedis',
    logo: enedisLogo,
    sector: 'Énergie & Infrastructure',
  },
  {
    name: 'AFD.TECH',
    shortName: 'AFD',
    logo: afdLogo,
    sector: 'Technologie & Réseaux',
  }
];

const CompanyLogos: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC] dark:bg-[#151B28] rounded-lg p-4 h-full transition-colors">
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
          Partenaires de Confiance
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Organisations qui m'ont fait confiance
        </p>
      </div>
      
      <div className="space-y-4">
        {companies.map((company, index) => (
          <div 
            key={index}
            className={`group relative bg-white dark:bg-[#1E2330] rounded-lg p-4 border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
              company.current 
                ? 'border-slate-300 dark:border-slate-600 ring-2 ring-slate-200 dark:ring-slate-700' 
                : 'border-gray-200 dark:border-gray-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {/* Logo réel */}
                <div className="w-20 h-20 bg-white dark:bg-gray-100 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-600 p-3">
                <Image
                    src={company.logo}
                    alt={`Logo ${company.name}`}
                    width={68}
                    height={68}
                    className="object-contain"
                />
                </div>
                
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
                    {company.shortName}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {company.sector}
                  </p>
                </div>
              </div>
              
              {company.current && (
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="ml-2 text-xs text-green-600 dark:text-green-400 font-medium">
                    Actuel
                  </span>
                </div>
              )}
            </div>
            
            {/* Hover effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-50 to-transparent dark:from-slate-800 dark:to-transparent opacity-0 group-hover:opacity-30 rounded-lg transition-opacity duration-300"></div>
          </div>
        ))}
      </div>
      
      {/* Call to action */}
      <div className="mt-6 p-3 bg-gradient-to-r from-slate-50 to-gray-50 dark:from-slate-800 dark:to-gray-800 rounded-lg border border-slate-200 dark:border-slate-700">
        <div className="text-center">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Votre entreprise ?
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Collaborons ensemble sur vos projets IA
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyLogos;