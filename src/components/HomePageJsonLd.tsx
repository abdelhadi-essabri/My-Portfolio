import React from 'react';
import resumeData from '@/data/resumeData.json';

export default function HomePageJsonLd() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://abdelhadi-essabri.netlify.app';

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Abdelhadi Essabri',
    jobTitle: 'Ingénieur Intelligence Artificielle & Data Science',
    email: 'essabriabdelhadi28@gmail.com',
    url: baseUrl,
    sameAs: [
      'https://github.com/abdelhadi-essabri',
      'https://www.linkedin.com/in/abdelhadi-essabri',
      'https://twitter.com/abdelhadi_essabri'
    ],
    image: `${baseUrl}/images/abdelhadi-essabri-profile.jpg`,
    description: 'Abdelhadi Essabri — Ingénieur IA & Machine Learning Engineer avec 3 ans d\'expérience en IA agentique, LLM avancés, Deep Learning et MLOps. Expert en architectures RAG, fine-tuning de modèles et déploiement scalable.',
    worksFor: {
      '@type': 'Organization',
      name: 'Aix-Marseille Université – UAR HIPE Human Lab',
      url: 'https://www.univ-amu.fr'
    },
    knowsAbout: [
      'Intelligence Artificielle',
      'Machine Learning',
      'Deep Learning',
      'MLOps',
      'Large Language Models',
      'RAG (Retrieval Augmented Generation)',
      'IA Agentique',
      'Model Context Protocol (MCP)',
      'Agent-to-Agent Communication (A2A)',
      'PyTorch',
      'TensorFlow',
      'Hugging Face Transformers',
      'LoRA',
      'RLHF',
      'Computer Vision',
      'Natural Language Processing',
      'Python',
      'Docker',
      'Kubernetes',
      'AWS',
      'Google Cloud Platform'
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Marseille',
      addressRegion: 'Provence-Alpes-Côte d\'Azur',
      addressCountry: 'France'
    },
    alumniOf: [
      {
        '@type': 'Organization',
        name: 'Avignon Université',
        url: 'https://univ-avignon.fr',
        description: 'Master Intelligence Artificielle (2022-2024)'
      },
      {
        '@type': 'Organization',
        name: 'ENSA - École Nationale des Sciences Appliquées',
        url: 'https://ensa.ac.ma',
        description: 'Diplôme Ingénieur Big Data & Analytics (2019-2022)'
      },
      {
        '@type': 'Organization',
        name: 'FST - Faculté des Sciences et Techniques',
        url: 'https://fst.ac.ma',
        description: 'DEUST Mathématiques, Informatique, Physique (2017-2019)'
      }
    ],
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Ingénieur Intelligence Artificielle',
      occupationLocation: {
        '@type': 'Place',
        name: 'Marseille, France'
      },
      skills: [
        'IA Agentique & Sécurité',
        'LLM & Multimodalité', 
        'MLOps & Déploiement',
        'Cloud & Virtualisation',
        'Bases de Données & Streaming'
      ]
    },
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
    ]
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Abdelhadi Essabri — Ingénieur IA & Machine Learning Portfolio',
    description: 'Portfolio d\'Abdelhadi Essabri, Ingénieur IA & Machine Learning Engineer spécialisé en IA agentique, LLM, Deep Learning et MLOps. Expert en architectures RAG et déploiement scalable.',
    url: baseUrl,
    author: {
      '@type': 'Person',
      name: 'Abdelhadi Essabri'
    },
    inLanguage: ['fr', 'en'],
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${baseUrl}/search?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    },
    keywords: [
      'Intelligence Artificielle',
      'Machine Learning Engineer',
      'MLOps',
      'LLM',
      'RAG',
      'IA Agentique',
      'Deep Learning',
      'Computer Vision',
      'PyTorch',
      'TensorFlow',
      'Hugging Face'
    ]
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Abdelhadi Essabri — Ingénieur IA Portfolio',
    url: baseUrl,
    logo: `${baseUrl}/icons/icon-512x512.png`,
    description: 'Services d\'ingénierie en Intelligence Artificielle, Machine Learning et MLOps par Abdelhadi Essabri.',
    founder: {
      '@type': 'Person',
      name: 'Abdelhadi Essabri'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'professional',
      email: 'essabriabdelhadi28@gmail.com',
      telephone: '+33 7 74 10 44 00',
      availableLanguage: ['French', 'English']
    },
    sameAs: [
      'https://github.com/abdelhadi-essabri',
      'https://www.linkedin.com/in/abdelhadi-essabri'
    ],
    serviceArea: {
      '@type': 'Place',
      name: 'France, Europe, International'
    }
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Accueil',
        item: baseUrl
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Projets',
        item: `${baseUrl}/projects`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'À propos',
        item: `/#about`

      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Contact',
        item: `${baseUrl}/contact`
      }
    ]
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Quels services propose Abdelhadi Essabri en Intelligence Artificielle ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Abdelhadi Essabri propose des services de développement de modèles IA/ML, d\'architectures RAG, de fine-tuning de LLMs, de déploiement MLOps, d\'IA agentique avec MCP/A2A, et de systèmes multimodaux (texte + image) pour des applications industrielles et de recherche.'
        }
      },
      {
        '@type': 'Question',
        name: 'Quelles technologies maîtrise Abdelhadi Essabri ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Abdelhadi maîtrise Python, PyTorch, TensorFlow, Hugging Face Transformers, Docker, Kubernetes, AWS, GCP, les architectures RAG, LoRA, RLHF, LangChain, ainsi que les protocoles MCP et A2A pour l\'IA agentique.'
        }
      },
      {
        '@type': 'Question',
        name: 'Quelle est l\'expérience professionnelle d\'Abdelhadi Essabri ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Abdelhadi a 3 ans d\'expérience en IA/ML, actuellement Ingénieur IA à l\'Université Aix-Marseille (Human Lab), ancien Ingénieur IA chez Enedis où il a développé un ChatGPT interne avec RAG, et Data Scientist chez AFD.TECH.'
        }
      },
      {
        '@type': 'Question',
        name: 'Où est basé Abdelhadi Essabri ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Abdelhadi Essabri est basé à Marseille, France, et travaille avec des clients en France et à l\'international sur des projets d\'IA et de Machine Learning.'
        }
      },
      {
        '@type': 'Question',
        name: 'Quels sont les domaines d\'expertise d\'Abdelhadi Essabri ?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ses domaines d\'expertise incluent : IA agentique et sécurité (MCP, A2A), LLM et multimodalité (GPT, BERT, LoRA, RLHF, RAG, VLM), MLOps et déploiement (Docker, Kubernetes, CI/CD), et analyse de données cliniques multimodales.'
        }
      }
    ]
  };

  const professionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Services d\'Ingénierie IA & Machine Learning',
    description: 'Services professionnels en Intelligence Artificielle, Machine Learning et MLOps par Abdelhadi Essabri',
    provider: {
      '@type': 'Person',
      name: 'Abdelhadi Essabri'
    },
    serviceType: [
      'Développement de modèles IA/ML',
      'Architectures RAG',
      'Fine-tuning de LLMs',
      'IA Agentique (MCP/A2A)',
      'MLOps et déploiement',
      'Systèmes multimodaux',
      'Computer Vision',
      'Natural Language Processing'
    ],
    areaServed: {
      '@type': 'Place',
      name: 'France, Europe, International'
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services IA & ML',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Développement de modèles IA/ML',
            description: 'Conception et développement de modèles d\'intelligence artificielle et machine learning personnalisés'
          }
        },
        {
          '@type': 'Offer', 
          itemOffered: {
            '@type': 'Service',
            name: 'Architectures RAG',
            description: 'Développement de systèmes RAG (Retrieval Augmented Generation) pour l\'amélioration des LLMs'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service', 
            name: 'MLOps et déploiement',
            description: 'Mise en production scalable de modèles ML avec CI/CD, monitoring et orchestration'
          }
        }
      ]
    }
  };

  const creativeWorkSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: 'Portfolio Abdelhadi Essabri — Ingénieur IA & Machine Learning',
    author: {
      '@type': 'Person',
      name: 'Abdelhadi Essabri'
    },
    dateCreated: '2024',
    dateModified: new Date().toISOString(),
    description: 'Portfolio professionnel d\'Abdelhadi Essabri présentant ses projets en Intelligence Artificielle, Machine Learning, MLOps et IA agentique.',
    genre: 'Portfolio Professionnel',
    inLanguage: ['fr', 'en'],
    isAccessibleForFree: true,
    license: 'https://creativecommons.org/licenses/by/4.0/',
    keywords: [
      'Portfolio IA',
      'Machine Learning Engineer',
      'MLOps',
      'LLM',
      'RAG',
      'Intelligence Artificielle',
      'Deep Learning'
    ],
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

  return React.createElement('div', {}, [
    React.createElement('script', {
      key: 'person-schema',
      type: 'application/ld+json',
      dangerouslySetInnerHTML: { __html: JSON.stringify(personSchema) }
    }),
    React.createElement('script', {
      key: 'website-schema',
      type: 'application/ld+json',
      dangerouslySetInnerHTML: { __html: JSON.stringify(websiteSchema) }
    }),
    React.createElement('script', {
      key: 'organization-schema',
      type: 'application/ld+json',
      dangerouslySetInnerHTML: { __html: JSON.stringify(organizationSchema) }
    }),
    React.createElement('script', {
      key: 'breadcrumb-schema',
      type: 'application/ld+json',
      dangerouslySetInnerHTML: { __html: JSON.stringify(breadcrumbSchema) }
    }),
    React.createElement('script', {
      key: 'faq-schema',
      type: 'application/ld+json',
      dangerouslySetInnerHTML: { __html: JSON.stringify(faqSchema) }
    }),
    React.createElement('script', {
      key: 'professional-service-schema',
      type: 'application/ld+json',
      dangerouslySetInnerHTML: { __html: JSON.stringify(professionalServiceSchema) }
    }),
    React.createElement('script', {
      key: 'creative-work-schema',
      type: 'application/ld+json',
      dangerouslySetInnerHTML: { __html: JSON.stringify(creativeWorkSchema) }
    })
  ]);
}