import React from 'react';

interface TimelineItem {
  type: 'education' | 'experience';
  title: string;
  organization: string;
  date: string;
  location?: string;
  description?: string;
  skills?: string[];
}

const educationItems: TimelineItem[] = [
  {
    type: 'education',
    title: 'Master Intelligence Artificielle',
    organization: 'Avignon Université',
    date: '2022 - 2024',
    location: 'France',
    description: 'Formation approfondie en Intelligence Artificielle, Machine Learning et Deep Learning. Spécialisation en architectures avancées de réseaux de neurones, traitement du langage naturel et vision par ordinateur.',
    skills: ['Deep Learning', 'NLP', 'Computer Vision', 'PyTorch', 'TensorFlow', 'Reinforcement Learning']
  },
  {
    type: 'education',
    title: 'Diplôme Ingénieur Big Data & Analytics',
    organization: 'ENSA - École Nationale des Sciences Appliquées',
    date: '2019 - 2022',
    location: 'Maroc',
    description: 'Formation d\'ingénieur en Big Data et Analytics avec focus sur les technologies distribuées, l\'analyse de données massives et les systèmes de recommandation.',
    skills: ['Big Data', 'Apache Spark', 'Hadoop', 'Scala', 'Data Mining', 'Analytics', 'Distributed Systems']
  },
  {
    type: 'education',
    title: 'DEUST Mathématiques, Informatique, Physique',
    organization: 'FST - Faculté des Sciences et Techniques',
    date: '2017 - 2019',
    location: 'Maroc',
    description: 'Formation fondamentale en mathématiques appliquées, informatique et physique. Base solide pour les études d\'ingénieur en sciences et technologies.',
    skills: ['Mathématiques', 'Statistiques', 'Programmation', 'Algorithmes', 'Physique']
  }
];

const experienceItems: TimelineItem[] = [
  {
    type: 'experience',
    title: 'Ingénieur Intelligence Artificielle',
    organization: 'Aix-Marseille Université – UAR HIPE Human Lab',
    date: 'Janv. 2025 - Présent',
    location: 'Marseille, France',
    description: 'Développement de modèles LLM/VLM multimodaux pour l\'analyse de données cliniques (texte + image). Implémentation de systèmes multi-agents avec MCP (Model Context Protocol) et A2A (Agent2Agent) pour l\'intégration sécurisée des données.',
    skills: ['Python', 'PyTorch', 'VLM', 'MCP', 'A2A', 'LangChain', 'Multimodal AI', 'Clinical Data', 'MLOps']
  },
  {
    type: 'experience',
    title: 'Ingénieur IA – Alternance Master',
    organization: 'Enedis',
    date: 'Sept. 2022 - Sept. 2024 · 2 ans',
    location: 'France',
    description: 'Développement d\'un ChatGPT interne avec technologie RAG pour automatiser les processus et optimiser l\'accès à l\'information du personnel. Fine-tuning de LLMs (BERT, LoRA, RLHF) pour la prédiction des interventions et l\'amélioration du support interne.',
    skills: ['Python', 'RAG', 'BERT', 'LoRA', 'RLHF', 'LLM', 'Vector Databases', 'Docker', 'MLOps', 'Time Series']
  },
  {
    type: 'experience',
    title: 'Ingénieur Data Science – Stage',
    organization: 'AFD.TECH',
    date: 'Fév. 2022 - Août 2022 · 6 mois',
    location: 'Maroc',
    description: 'Détection et classification d\'anomalies réseau via ML et analyses prédictives. Automatisation de l\'étiquetage et amélioration de la QoS réseau. Développement de modèles de classification pour l\'optimisation des performances réseau.',
    skills: ['Python', 'Scikit-learn', 'Pandas', 'Machine Learning', 'Network Analytics', 'Classification', 'Data Preprocessing']
  }
];

const certificationItems: TimelineItem[] = [
  {
    type: 'education',
    title: 'AWS Certified Solutions Architect',
    organization: 'Amazon Web Services',
    date: 'Délivré 2023',
    description: 'Certification en architecture cloud et déploiement de solutions scalables sur AWS.',
    skills: ['AWS', 'Cloud Architecture', 'Scalability', 'DevOps']
  },
  {
    type: 'education',
    title: 'TensorFlow Developer Certificate',
    organization: 'Google',
    date: 'Délivré 2023',
    description: 'Certification en développement d\'applications ML avec TensorFlow et déploiement de modèles.',
    skills: ['TensorFlow', 'Machine Learning', 'Deep Learning', 'Model Deployment']
  },
  {
    type: 'education',
    title: 'Kubernetes Certified Application Developer',
    organization: 'CNCF',
    date: 'Délivré 2023',
    description: 'Certification en développement d\'applications cloud-native et orchestration de conteneurs.',
    skills: ['Kubernetes', 'Docker', 'Container Orchestration', 'Cloud Native']
  }
];

const TimelineItem: React.FC<{ item: TimelineItem }> = ({ item }) => (
  <div className="mb-8 relative">
    <div className="absolute top-0 left-0 w-2 h-full bg-gray-200 dark:bg-gray-700" />
    <div className="ml-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-100 dark:border-gray-700">
      <div className="absolute left-0 top-4 w-6 h-6 bg-slate-600 dark:bg-slate-400 rounded-full border-4 border-white dark:border-gray-800" />
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h3>
      <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{item.organization}</p>
      <p className="text-sm text-gray-500 dark:text-gray-500">{item.date}</p>
      {item.location && (
        <p className="text-sm text-gray-500 dark:text-gray-500 flex items-center">
          <span className="mr-1">📍</span>
          {item.location}
        </p>
      )}
      {item.description && (
        <p className="mt-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{item.description}</p>
      )}
      {item.skills && item.skills.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {item.skills.map((skill, index) => (
            <span key={index} className="px-2 py-1 text-xs font-medium rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-600">
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  </div>
);

const Timeline: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-6 bg-[#F8FAFC] dark:bg-[#151B28] rounded-lg shadow-sm">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">Parcours Professionnel</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
            <span className="mr-2">💼</span>
            Expérience
          </h2>
          {experienceItems.map((item, index) => (
            <TimelineItem key={index} item={item} />
          ))}
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
            <span className="mr-2">🎓</span>
            Formation
          </h2>
          {educationItems.map((item, index) => (
            <TimelineItem key={index} item={item} />
          ))}
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
            <span className="mr-2">🏆</span>
            Certifications
          </h2>
          {certificationItems.map((item, index) => (
            <TimelineItem key={index} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;