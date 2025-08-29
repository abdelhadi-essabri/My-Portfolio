interface Skill {
  name: string;
  icon: string;
  color: string;
}

export const skills: Skill[] = [
  // Langages de Programmation
  { name: 'Python', icon: 'SiPython', color: '#3776AB' },
  { name: 'R', icon: 'SiR', color: '#276DC3' },
  { name: 'SQL', icon: 'SiMysql', color: '#4479A1' },
  { name: 'PL-SQL', icon: 'SiOracle', color: '#F80000' },
  { name: 'Bash', icon: 'SiGnubash', color: '#4EAA25' },
  
  // IA Agentique & Sécurité
  { name: 'MCP', icon: 'SiProbot', color: '#000000' },
  { name: 'A2A', icon: 'SiProbot', color: '#555555' },
  { name: 'LangChain', icon: 'SiChainlink', color: '#375BD2' },
  
  // LLM & Multimodalité
  { name: 'GPT', icon: 'SiOpenai', color: '#412991' },
  { name: 'BERT', icon: 'SiHuggingface', color: '#FFD21E' },
  { name: 'Transformers', icon: 'SiHuggingface', color: '#FFD21E' },
  { name: 'LoRA', icon: 'SiHuggingface', color: '#FFD21E' },
  { name: 'RLHF', icon: 'SiOpenai', color: '#412991' },
  { name: 'RAG', icon: 'SiElasticsearch', color: '#005571' },
  { name: 'VLM', icon: 'SiOpenai', color: '#412991' },
  { name: 'LlamaIndex', icon: 'SiMeta', color: '#0668E1' },
  
  // Frameworks ML & Big Data
  { name: 'PyTorch', icon: 'SiPytorch', color: '#EE4C2C' },
  { name: 'Tensorflow', icon: 'SiTensorflow', color: '#FF6F00' },

  { name: 'Scikit-learn', icon: 'SiScikitlearn', color: '#F7931E' },
  { name: 'Hugging Face', icon: 'SiHuggingface', color: '#FFD21E' },
  { name: 'Pandas', icon: 'SiPandas', color: '#150458' },
  { name: 'NumPy', icon: 'SiNumpy', color: '#013243' },
  { name: 'PySpark', icon: 'SiApachespark', color: '#E25A1C' },
  { name: 'Matplotlib', icon: 'SiPlotly', color: '#239120' },
  
  // MLOps & Déploiement
  { name: 'Docker', icon: 'SiDocker', color: '#2496ED' },
  { name: 'Kubernetes', icon: 'SiKubernetes', color: '#326CE5' },
  { name: 'Git', icon: 'SiGit', color: '#F05032' },
  { name: 'MLflow', icon: 'SiMlflow', color: '#0194E2' },
  { name: 'Airflow', icon: 'SiApacheairflow', color: '#017CEE' },
  { name: 'CI/CD', icon: 'SiGithubactions', color: '#2088FF' },
  { name: 'CUDA', icon: 'SiNvidia', color: '#76B900' },
  
  // Cloud & Virtualisation
  { name: 'AWS', icon: 'SiAmazonaws', color: '#232F3E' },
  { name: 'GCP', icon: 'SiGooglecloud', color: '#4285F4' },
  { name: 'VMware', icon: 'SiVmware', color: '#607078' },
  { name: 'VirtualBox', icon: 'SiVirtualbox', color: '#183A61' },
  
  // Bases de Données & Streaming
  { name: 'MongoDB', icon: 'SiMongodb', color: '#47A248' },
  { name: 'Kafka', icon: 'SiApachekafka', color: '#231F20' },
  { name: 'Vector DB', icon: 'SiPinecone', color: '#000000' },
  
  // Outils de Développement
  { name: 'VSCode', icon: 'SiVisualstudiocode', color: '#007ACC' },
  { name: 'Jupyter', icon: 'SiJupyter', color: '#F37626' },
  
  // Domaines d'Expertise
  { name: 'Machine Learning', icon: 'SiScikitlearn', color: '#FF6F00' },
  { name: 'Deep Learning', icon: 'SiPytorch', color: '#EE4C2C' },
  { name: 'Computer Vision', icon: 'SiOpencv', color: '#5C3EE8' },
  { name: 'NLP', icon: 'SiHuggingface', color: '#FFD21E' },
  { name: 'IA Agentique', icon: 'SiOpenai', color: '#412991' },
  { name: 'MLOps', icon: 'SiMlflow', color: '#0194E2' }
];