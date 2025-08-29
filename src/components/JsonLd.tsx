import React from 'react';

interface PersonSchema {
  name: string;
  jobTitle: string;
  email: string;
  url: string;
  sameAs: string[];
  image: string;
  description: string;
  worksFor: {
    name: string;
    url: string;
  };
  knowsAbout: string[];
}

interface ArticleSchema {
  headline: string;
  description: string;
  image: string;
  author: {
    '@type': string;
    name: string;
    url: string;
  };
  publisher: {
    '@type': string;
    name: string;
    url: string;
  };
  datePublished: string;
  dateModified: string;
  mainEntityOfPage: {
    '@type': string;
    '@id': string;
  };
}

interface WebsiteSchema {
  name: string;
  description: string;
  url: string;
  author: {
    '@type': string;
    name: string;
  };
}

interface JsonLdProps {
  type: 'person' | 'article' | 'website';
  data: PersonSchema | ArticleSchema | WebsiteSchema;
}

export default function JsonLd({ type, data }: JsonLdProps) {
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': type === 'person' ? 'Person' : type === 'article' ? 'Article' : 'WebSite',
  };

  const schema = {
    ...baseSchema,
    ...data,
  };

  return React.createElement('script', {
    type: 'application/ld+json',
    dangerouslySetInnerHTML: { __html: JSON.stringify(schema) }
  });
}

// Helper functions to create specific schemas for Abdelhadi Essabri
export function createPersonSchema(data: PersonSchema) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: data.name,
    jobTitle: data.jobTitle,
    email: data.email,
    url: data.url,
    sameAs: data.sameAs,
    image: data.image,
    description: data.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Marseille',
      addressRegion: 'Provence-Alpes-Côte d\'Azur',
      addressCountry: 'France'
    },
    worksFor: {
      '@type': 'Organization',
      name: data.worksFor.name,
      url: data.worksFor.url,
    },
    knowsAbout: data.knowsAbout,
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Ingénieur Intelligence Artificielle',
      occupationLocation: {
        '@type': 'City',
        name: 'Marseille, France'
      }
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Avignon Université',
        url: 'https://univ-avignon.fr',
        description: 'Master Intelligence Artificielle (2022-2024)'
      },
      {
        '@type': 'EducationalOrganization',
        name: 'ENSA - École Nationale des Sciences Appliquées',
        url: 'https://ensa.ac.ma',
        description: 'Diplôme Ingénieur Big Data & Analytics (2019-2022)'
      },
      {
        '@type': 'EducationalOrganization',
        name: 'FST - Faculté des Sciences et Techniques',
        url: 'https://fst.ac.ma',
        description: 'DEUST Mathématiques, Informatique, Physique (2017-2019)'
      }
    ],
    speaks: [
      {
        '@type': 'Language',
        name: 'Français',
        proficiencyLevel: 'Native'
      },
      {
        '@type': 'Language',
        name: 'Anglais',
        proficiencyLevel: 'C1'
      }
    ],
    telephone: '+33 7 74 10 44 00',
    nationality: 'French',
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'Expertise',
        value: 'IA Agentique, LLM, MLOps, Deep Learning'
      },
      {
        '@type': 'PropertyValue',
        name: 'Expérience',
        value: '3 ans en Intelligence Artificielle et Machine Learning'
      },
      {
        '@type': 'PropertyValue',
        name: 'Spécialités',
        value: 'MCP, A2A, RAG, Fine-tuning, Déploiement Scalable'
      }
    ]
  };
}

export function createArticleSchema(data: ArticleSchema) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.headline,
    description: data.description,
    image: data.image,
    author: {
      '@type': 'Person',
      name: data.author.name,
      url: data.author.url,
      jobTitle: 'Ingénieur Intelligence Artificielle & Data Science',
      worksFor: {
        '@type': 'Organization',
        name: 'Aix-Marseille Université'
      }
    },
    publisher: {
      '@type': 'Organization',
      name: data.publisher.name,
      url: data.publisher.url,
      logo: {
        '@type': 'ImageObject',
        url: `${data.publisher.url}/icons/icon-512x512.png`
      }
    },
    datePublished: data.datePublished,
    dateModified: data.dateModified,
    mainEntityOfPage: data.mainEntityOfPage,
    articleSection: 'Intelligence Artificielle',
    wordCount: 1000,
    inLanguage: 'fr',
    about: [
      {
        '@type': 'Thing',
        name: 'Intelligence Artificielle'
      },
      {
        '@type': 'Thing',
        name: 'Machine Learning'
      },
      {
        '@type': 'Thing',
        name: 'MLOps'
      }
    ]
  };
}

export function createWebsiteSchema(data: WebsiteSchema) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: data.name,
    description: data.description,
    url: data.url,
    author: {
      '@type': 'Person',
      name: data.author.name,
      jobTitle: 'Ingénieur Intelligence Artificielle & Data Science'
    },
    inLanguage: ['fr', 'en'],
    keywords: [
      'Intelligence Artificielle',
      'Machine Learning',
      'MLOps',
      'IA Agentique',
      'LLM',
      'RAG',
      'Deep Learning',
      'Computer Vision',
      'PyTorch',
      'TensorFlow'
    ],
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${data.url}/search?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    },
    mainEntity: {
      '@type': 'Person',
      name: 'Abdelhadi Essabri',
      jobTitle: 'Ingénieur Intelligence Artificielle & Data Science'
    }
  };
}

// Fonction utilitaire pour créer un schéma de projet
export function createProjectSchema(project: {
  name: string;
  description: string;
  url: string;
  author: string;
  dateCreated: string;
  programmingLanguage: string[];
  keywords: string[];
  category: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.name,
    description: project.description,
    url: project.url,
    author: {
      '@type': 'Person',
      name: project.author,
      jobTitle: 'Ingénieur Intelligence Artificielle & Data Science'
    },
    dateCreated: project.dateCreated,
    programmingLanguage: project.programmingLanguage,
    keywords: project.keywords,
    applicationCategory: project.category,
    operatingSystem: 'Cross-platform',
    softwareVersion: '1.0',
    license: 'MIT',
    codeRepository: project.url,
    isAccessibleForFree: true
  };
}

// Schéma pour les compétences professionnelles
export function createSkillSchema(skills: string[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Compétences Techniques - Abdelhadi Essabri',
    description: 'Liste des compétences techniques en Intelligence Artificielle et Machine Learning',
    itemListElement: skills.map((skill, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: skill,
      description: `Compétence en ${skill}`
    }))
  };
}