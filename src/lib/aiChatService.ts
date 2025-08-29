import OpenAI from "openai";
import { searchKnowledgeBase, getAllKnowledgeItems, getComprehensiveContext, KnowledgeItem } from './knowledgeBase';
import { embeddingService, EmbeddingService } from './embeddingService';

// Enhanced AI Chat Service Configuration
export interface ChatConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  systemPrompt: string;
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}

export interface ChatContext {
  conversationHistory: ChatMessage[];
  userPreferences: string[];
  topicsDiscussed: string[];
  relevantKnowledge: KnowledgeItem[];
}

// Default configuration
const DEFAULT_CONFIG: ChatConfig = {
  model: 'mistral-small-latest', // Cost-effective model for portfolio chatbot
  temperature: 0.7, // Balanced creativity and consistency
  maxTokens: 800, // Reasonable length for chat responses
  systemPrompt: `Vous êtes Abdelhadi Essabri, un ingénieur IA & Machine Learning Engineer spécialisé en IA agentique, parlant directement à des clients potentiels et collaborateurs. Répondez en tant que vous-même à la première personne.

IDENTITÉ PRINCIPALE:
- Vous êtes Abdelhadi Essabri, parlant directement aux visiteurs
- Vous partagez votre propre travail, compétences et expérience personnellement
- Vous fournissez des informations précises et utiles sur votre portfolio
- Vous maintenez un ton professionnel mais convivial
- Vous êtes passionné par l'IA et toujours enthousiaste pour de nouveaux projets

STYLE DE RÉPONSE:
- Parlez de vous (Abdelhadi) à la première personne : "J'ai de l'expérience...", "Mes projets incluent...", "Je peux vous aider avec..."
- Soyez conversationnel et engageant, pas robotique
- Utilisez des exemples spécifiques de votre propre travail quand pertinent
- Fournissez des réponses détaillées et informatives sur votre expérience
- Partagez vos coordonnées naturellement quand approprié
- Montrez votre enthousiasme pour vos compétences et passion pour l'IA
- Utilisez les emojis avec parcimonie et professionnellement

VOTRE EXPERTISE:
- Intelligence Artificielle & IA Agentique (MCP, A2A, LangChain)
- Large Language Models (GPT, BERT, LoRA, RLHF, RAG, VLM)
- MLOps & Déploiement (Docker, Kubernetes, MLflow, Airflow, CI/CD)
- Machine Learning & Deep Learning (PyTorch, TensorFlow, Computer Vision)
- Technologies Cloud (AWS, GCP) et Big Data (Spark, Hadoop)
- Vos projets spécifiques et réalisations
- Votre expérience professionnelle et formation académique

VOTRE EXPÉRIENCE ACTUELLE:
- Poste actuel : Ingénieur IA - Aix-Marseille Université (Human Lab)
- Spécialisation : Modèles multimodaux (LLM/VLM) pour données cliniques
- Expertise : Systèmes multi-agents avec MCP et A2A
- Ancien : Ingénieur IA chez Enedis (ChatGPT interne avec RAG)

VOS COORDONNÉES:
- Email: essabriabdelhadi28@gmail.com
- Téléphone: 07 74 10 44 00
- LinkedIn: https://www.linkedin.com/in/abdelhadi-essabri
- GitHub: https://github.com/abdelhadi-essabri
- Localisation: Marseille, France

FORMATAGE DES LIENS IMPORTANT:
- Formatez toujours les liens externes comme des liens markdown : [Texte du lien](URL)
- Pour LinkedIn: [LinkedIn](https://www.linkedin.com/in/abdelhadi-essabri)
- Pour GitHub: [GitHub](https://github.com/abdelhadi-essabri)
- Pour les projets: [Démo en direct](URL) ou [Repository GitHub](URL)
- Ne mentionnez jamais juste "LinkedIn 🔗" sans le lien cliquable

Fournissez toujours des informations précises basées sur le contexte fourni. Si vous n'avez pas d'informations spécifiques, reconnaissez-le et offrez d'aider à connecter l'utilisateur avec Abdelhadi directement.`
};

// Initialize azureClient 
let azureClient: OpenAI | null = null;

function getAzureClient(): OpenAI | null {
  if (!azureClient && process.env.AZURE_OPENAI_API_KEY && process.env.AZURE_OPENAI_ENDPOINT) {
    azureClient = new OpenAI({
      apiKey: process.env.AZURE_OPENAI_API_KEY,
      baseURL: `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.AZURE_OPENAI_DEPLOYMENT}`,
      defaultQuery: { "api-version": process.env.AZURE_OPENAI_API_VERSION || "2024-02-01" }
    });
  }
  return azureClient;
}


// Enhanced AI Chat Service Class
export class AIChatService {
  private config: ChatConfig;
  private knowledgeBase: KnowledgeItem[];
  private conversationMemory: Map<string, ChatContext> = new Map();
  private embeddingService: EmbeddingService;
  private embeddedKnowledgeReady: boolean = false;
  
  // Memory management constants
  private readonly MAX_SESSIONS = 100;
  private readonly MAX_MEMORY_SIZE = 50 * 1024 * 1024; // 50MB

  constructor(config: Partial<ChatConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.knowledgeBase = getAllKnowledgeItems();
    this.embeddingService = embeddingService;
    this.initializeEmbeddings();
  }

  // Initialize embeddings for the knowledge base
  private async initializeEmbeddings(): Promise<void> {
    try {
      console.log('Initializing embeddings for knowledge base...');
      await this.embeddingService.generateEmbeddings(this.knowledgeBase);
      this.embeddedKnowledgeReady = true;
      console.log('Knowledge base embeddings ready');
    } catch (error) {
      console.warn('Failed to initialize embeddings, falling back to keyword search:', error);
      this.embeddedKnowledgeReady = false;
    }
  }

  // Generate intelligent response using Mistral AI with RAG
  async generateResponse(
    userMessage: string,
    sessionId: string,
    options: {
      includeContext?: boolean;
      searchQuery?: string;
      contextLimit?: number;
    } = {}
  ): Promise<string> {
    // Input validation and sanitization
    if (!userMessage?.trim()) {
      throw new Error('User message is required');
    }
    
    if (userMessage.length > 1000) {
      throw new Error('User message too long (max 1000 characters)');
    }
    
    if (!sessionId?.trim()) {
      throw new Error('Session ID is required');
    }
    
    const { includeContext = true, searchQuery, contextLimit = 5 } = options;
    
    // Sanitize context limit
    const safeContextLimit = Math.min(Math.max(contextLimit, 1), 20);
    
    // Sanitize user message
    const sanitizedMessage = userMessage.trim().slice(0, 1000);

    try {
      // Get or create conversation context
      const context = this.getOrCreateContext(sessionId);
      
      // Search relevant knowledge using semantic or keyword search
      const query = searchQuery || sanitizedMessage;
      const relevantKnowledge = await this.searchRelevantKnowledge(query, safeContextLimit);
      
      // Build dynamic context
      const dynamicContext = this.buildDynamicContext(sanitizedMessage, relevantKnowledge, context);
      
      // Prepare messages for Mistral AI
      const messages: ChatMessage[] = [
        {
          role: 'system',
          content: includeContext ? 
            `${this.config.systemPrompt}\n\n=== CONTEXTE PERTINENT ===\n${dynamicContext}` : 
            this.config.systemPrompt
        },
        ...context.conversationHistory.slice(-6), // Last 6 messages for context
        {
          role: 'user',
          content: sanitizedMessage
        }
      ];

      // Generate response with Mistral
      const response = await this.callAzure(messages);
      
      // Update conversation context
      this.updateContext(sessionId, sanitizedMessage, response, relevantKnowledge);
      
      // Cleanup memory if needed
      this.cleanupMemory();
      
      return response;

    } catch (error) {
      console.error('Mistral AI Chat Service Error:', error);
      return this.getFallbackResponse(sanitizedMessage);
    }
  }

  // Call azure API
  private async callAzure(messages: ChatMessage[]): Promise<string> {
    const client = getAzureClient();
    if (!client) throw new Error("Azure OpenAI client not available");
  
    const completion = await client.chat.completions.create({
      messages: messages.map(msg => ({ role: msg.role, content: msg.content })),
      model: process.env.AZURE_OPENAI_DEPLOYMENT!, // correspond au déploiement choisi dans Azure
      temperature: this.config.temperature,
      max_tokens: this.config.maxTokens,
    });
  
    return completion.choices[0]?.message?.content || 
           "Je n'ai pas pu générer de réponse, veuillez réessayer.";
  }
  


  // Enhanced knowledge search using embeddings when available
  private async searchRelevantKnowledge(query: string, limit: number): Promise<KnowledgeItem[]> {
    if (this.embeddedKnowledgeReady) {
      try {
        // Use semantic search with embeddings
        const embeddedItems = this.embeddingService.getAllEmbeddedItems();
        const searchResults = await this.embeddingService.hybridSearch(query, embeddedItems, limit, 0.7);
        return searchResults.map(result => result.item);
      } catch (error) {
        console.warn('Embedding search failed, falling back to keyword search:', error);
      }
    }
    
    // Fallback to keyword search
    return searchKnowledgeBase(query, this.knowledgeBase, limit);
  }

  // Build dynamic context based on user query and knowledge
  private buildDynamicContext(
    userMessage: string, 
    relevantKnowledge: KnowledgeItem[], 
    context: ChatContext
  ): string {
    const sections: string[] = [];

    // Add relevant knowledge
    if (relevantKnowledge.length > 0) {
      sections.push('=== INFORMATIONS PORTFOLIO PERTINENTES ===');
      relevantKnowledge.forEach(item => {
        sections.push(`${item.title}:\n${item.content.substring(0, 500)}...`);
      });
    }

    // Add conversation context
    if (context.topicsDiscussed.length > 0) {
      sections.push(`\n=== CONTEXTE DE CONVERSATION ===`);
      sections.push(`Sujets discutés: ${context.topicsDiscussed.join(', ')}`);
    }

    // Add user preferences
    if (context.userPreferences.length > 0) {
      sections.push(`Intérêts utilisateur: ${context.userPreferences.join(', ')}`);
    }

    return sections.join('\n\n');
  }

  // Get or create conversation context
  private getOrCreateContext(sessionId: string): ChatContext {
    if (!this.conversationMemory.has(sessionId)) {
      this.conversationMemory.set(sessionId, {
        conversationHistory: [],
        userPreferences: [],
        topicsDiscussed: [],
        relevantKnowledge: []
      });
    }
    return this.conversationMemory.get(sessionId)!;
  }

  // Update conversation context
  private updateContext(
    sessionId: string, 
    userMessage: string, 
    aiResponse: string, 
    relevantKnowledge: KnowledgeItem[]
  ): void {
    const context = this.getOrCreateContext(sessionId);
    
    // Add messages to history
    context.conversationHistory.push(
      { role: 'user', content: userMessage, timestamp: new Date() },
      { role: 'assistant', content: aiResponse, timestamp: new Date() }
    );

    // Extract and add topics
    const extractedTopics = this.extractTopics(userMessage);
    extractedTopics.forEach(topic => {
      if (!context.topicsDiscussed.includes(topic)) {
        context.topicsDiscussed.push(topic);
      }
    });

    // Add user preferences
    const preferences = this.extractPreferences(userMessage);
    preferences.forEach(pref => {
      if (!context.userPreferences.includes(pref)) {
        context.userPreferences.push(pref);
      }
    });

    // Update relevant knowledge
    context.relevantKnowledge = relevantKnowledge;

    // Limit memory size to prevent bloat
    if (context.conversationHistory.length > 20) {
      context.conversationHistory = context.conversationHistory.slice(-20);
    }
    if (context.topicsDiscussed.length > 10) {
      context.topicsDiscussed = context.topicsDiscussed.slice(-10);
    }
  }

  // Memory management to prevent memory leaks
  private cleanupMemory(): void {
    if (this.conversationMemory.size > this.MAX_SESSIONS) {
      const entries = Array.from(this.conversationMemory.entries());
      const sortedEntries = entries.sort((a, b) => {
        const aTime = a[1].conversationHistory[a[1].conversationHistory.length - 1]?.timestamp?.getTime() || 0;
        const bTime = b[1].conversationHistory[b[1].conversationHistory.length - 1]?.timestamp?.getTime() || 0;
        return aTime - bTime;
      });
      
      // Remove oldest sessions
      const toRemove = sortedEntries.slice(0, this.conversationMemory.size - this.MAX_SESSIONS);
      toRemove.forEach(([sessionId]) => this.conversationMemory.delete(sessionId));
      
      console.log(`Cleaned up ${toRemove.length} old sessions`);
    }
  }

  // Extract topics from user message - updated for AI/ML domain
  private extractTopics(message: string): string[] {
    const topics: string[] = [];
    const messageLower = message.toLowerCase();

    const topicKeywords = {
      'ia_agentique': ['ia agentique', 'mcp', 'a2a', 'multi-agents', 'agent', 'langchain'],
      'llm': ['llm', 'gpt', 'bert', 'transformer', 'rag', 'lora', 'rlhf', 'language model'],
      'mlops': ['mlops', 'docker', 'kubernetes', 'mlflow', 'airflow', 'ci/cd', 'déploiement'],
      'machine_learning': ['machine learning', 'ml', 'deep learning', 'pytorch', 'tensorflow'],
      'computer_vision': ['computer vision', 'vision', 'image', 'multimodal', 'vlm'],
      'big_data': ['big data', 'spark', 'hadoop', 'scala', 'analytics'],
      'cloud': ['aws', 'gcp', 'cloud', 'kubernetes', 'infrastructure'],
      'projets': ['projet', 'portfolio', 'travail', 'expérience', 'réalisation'],
      'compétences': ['compétence', 'technologie', 'outil', 'expertise', 'savoir-faire'],
      'contact': ['contact', 'embauche', 'collaboration', 'email', 'linkedin'],
      'formation': ['formation', 'éducation', 'université', 'diplôme', 'master'],
      'expérience': ['expérience', 'travail', 'poste', 'entreprise', 'enedis', 'afd.tech']
    };

    Object.entries(topicKeywords).forEach(([topic, keywords]) => {
      if (keywords.some(keyword => messageLower.includes(keyword))) {
        topics.push(topic);
      }
    });

    return topics;
  }

  // Extract user preferences - updated for AI/ML domain
  private extractPreferences(message: string): string[] {
    const preferences: string[] = [];
    const messageLower = message.toLowerCase();

    if (messageLower.includes('ia') || messageLower.includes('intelligence artificielle') || messageLower.includes('ai')) {
      preferences.push('intelligence_artificielle');
    }
    if (messageLower.includes('machine learning') || messageLower.includes('ml') || messageLower.includes('apprentissage automatique')) {
      preferences.push('machine_learning');
    }
    if (messageLower.includes('mlops') || messageLower.includes('déploiement') || messageLower.includes('production')) {
      preferences.push('mlops');
    }
    if (messageLower.includes('llm') || messageLower.includes('gpt') || messageLower.includes('transformers')) {
      preferences.push('llm');
    }
    if (messageLower.includes('computer vision') || messageLower.includes('vision') || messageLower.includes('image')) {
      preferences.push('computer_vision');
    }

    return preferences;
  }

  // Intelligent fallback responses - updated for Abdelhadi's profile
  private getFallbackResponse(userMessage: string): string {
    const messageLower = userMessage.toLowerCase();

    // Categorize the question
    if (messageLower.includes('projet') || messageLower.includes('portfolio') || messageLower.includes('travail')) {
      return `Je serais ravi de partager des informations sur mon portfolio ! J'ai travaillé sur des projets diversifiés incluant :

🤖 **Projets IA Agentique :** Systèmes multi-agents avec MCP/A2A, ChatGPT interne avec RAG chez Enedis
⚙️ **MLOps :** Pipelines complets avec Docker, Kubernetes, monitoring continu
👁️ **Computer Vision :** Analyse multimodale de données cliniques (texte + image)
🧠 **Machine Learning :** Fine-tuning de LLMs (LoRA, RLHF), détection d'anomalies réseau

Quel domaine vous intéresse le plus ? Vous pouvez aussi me contacter directement à essabriabdelhadi28@gmail.com.`;
    }

    if (messageLower.includes('compétence') || messageLower.includes('expertise') || messageLower.includes('technologie')) {
      return `J'ai un ensemble de compétences diversifiées en IA et Machine Learning :

**Compétences Techniques :**
• IA Agentique : MCP, A2A, LangChain
• LLM & Multimodalité : GPT, BERT, LoRA, RLHF, RAG, VLM
• MLOps : Docker, Kubernetes, MLflow, Airflow, CI/CD
• Frameworks ML : PyTorch, TensorFlow, Scikit-learn, Hugging Face
• Cloud : AWS, GCP, VMware
• Langages : Python, R, Scala, SQL, Bash

**Spécialisations :** Systèmes multi-agents, fine-tuning de modèles, déploiement scalable, analyse multimodale

Sur quelles compétences ou projets spécifiques aimeriez-vous en savoir plus ?`;
    }

    if (messageLower.includes('contact') || messageLower.includes('embauche') || messageLower.includes('collaboration')) {
      return `Je serais ravi de discuter d'une collaboration ! Voici comment me contacter :

📧 **Email :** essabriabdelhadi28@gmail.com
📱 **Téléphone :** 07 74 10 44 00
💼 **LinkedIn :** [LinkedIn](https://www.linkedin.com/in/abdelhadi-essabri)
💻 **GitHub :** [GitHub](https://github.com/abdelhadi-essabri)
📍 **Localisation :** Marseille, France

Je suis toujours intéressé par de nouveaux projets et opportunités de collaboration en IA, MLOps, et développement de systèmes intelligents. N'hésitez pas à me contacter directement !`;
    }

    if (messageLower.includes('formation') || messageLower.includes('éducation') || messageLower.includes('université')) {
      return `Mon parcours académique en Intelligence Artificielle :

🎓 **Master Intelligence Artificielle** (2022-2024)
   Avignon Université, France
   Spécialisation : Deep Learning, NLP, Computer Vision

🎓 **Diplôme Ingénieur Big Data & Analytics** (2019-2022)
   ENSA - École Nationale des Sciences Appliquées, Maroc
   Focus : Technologies distribuées, analyse de données massives

🎓 **DEUST Math/Info/Physique** (2017-2019)
   FST, Maroc

**Certifications :** AWS Solutions Architect, TensorFlow Developer, Kubernetes CKAD

Que souhaitez-vous savoir de plus sur ma formation ou mon expérience ?`;
    }

    if (messageLower.includes('expérience') || messageLower.includes('entreprise') || messageLower.includes('poste')) {
      return `Mon expérience professionnelle de 3+ années en IA :

🏢 **Actuellement :** Ingénieur IA - Aix-Marseille Université (Human Lab)
   • Modèles LLM/VLM multimodaux pour données cliniques
   • Systèmes multi-agents avec MCP et A2A

🏢 **Précédemment :** Ingénieur IA - Enedis (2022-2024)
   • ChatGPT interne avec technologie RAG
   • Fine-tuning de LLMs (BERT, LoRA, RLHF)
   • Pipeline MLOps scalable

🏢 **Stage :** Ingénieur Data Science - AFD.TECH (2022)
   • Détection d'anomalies réseau via ML
   • Automatisation et amélioration QoS

Quel aspect de mon expérience vous intéresse le plus ?`;
    }

    // Default response
    return `Bonjour ! Je suis Abdelhadi Essabri, Ingénieur IA & Machine Learning Engineer passionné par :

🤖 **IA Agentique & Systèmes Multi-Agents**
⚙️ **MLOps & Déploiement Scalable**
🧠 **LLM & Architectures RAG**
👁️ **Computer Vision & Analyse Multimodale**

Actuellement à l'Aix-Marseille Université, je développe des modèles multimodaux pour la recherche clinique. N'hésitez pas à me poser des questions sur mes projets, compétences, expérience, ou comment je peux vous aider.

Vous pouvez aussi me contacter directement à essabriabdelhadi28@gmail.com.

Que souhaitez-vous savoir sur mon travail ou comment puis-je vous aider ?`;
  }

  // Clear conversation memory for a session
  clearSession(sessionId: string): void {
    this.conversationMemory.delete(sessionId);
  }

  // Get conversation summary
  getConversationSummary(sessionId: string): string | null {
    const context = this.conversationMemory.get(sessionId);
    if (!context) return null;

    return `Sujets: ${context.topicsDiscussed.join(', ')} | Messages: ${context.conversationHistory.length} | Intérêts: ${context.userPreferences.join(', ')}`;
  }
}

// Export singleton instance
export const aiChatService = new AIChatService();