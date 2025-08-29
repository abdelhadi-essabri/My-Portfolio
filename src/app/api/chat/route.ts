import { NextRequest, NextResponse } from 'next/server';
import { aiChatService } from '@/lib/aiChatService';
import { v4 as uuidv4 } from 'uuid';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatRequest {
  messages: ChatMessage[];
  interactionHistory?: string[];
  userPreferences?: string[];
  sessionId?: string;
}

export async function POST(request: NextRequest) {
  try {
    // Validate request body
    const body = await request.json();
    
    // Input validation
    if (!body.messages || !Array.isArray(body.messages)) {
      return new Response('Invalid request format: messages array is required', { 
        status: 400,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
    
    const lastMessage = body.messages[body.messages.length - 1];
    if (!lastMessage?.content || typeof lastMessage.content !== 'string') {
      return new Response('Invalid message content: content string is required', { 
        status: 400,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
    
    // Sanitize input
    const sanitizedContent = lastMessage.content.trim().slice(0, 1000);
    if (!sanitizedContent) {
      return new Response('Message content cannot be empty', { 
        status: 400,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
    
    const { 
      messages, 
      interactionHistory = [], 
      userPreferences = [],
      sessionId 
    }: ChatRequest = body;
    
    // Generate or use existing session ID
    const currentSessionId = sessionId || uuidv4();
    
    // Validate session ID format
    if (sessionId && typeof sessionId !== 'string') {
      return new Response('Invalid session ID format', { 
        status: 400,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
    
    // Use AI Chat Service to generate intelligent response
    const response = await aiChatService.generateResponse(
      sanitizedContent,
      currentSessionId,
      {
        includeContext: true,
        contextLimit: 5
      }
    );

    // Return the AI-generated response in the format expected by useChat
    return new Response(response, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Session-ID': currentSessionId,
      },
    });

  } catch (error) {
    console.error('AI Chat API error:', error);
    
    // Intelligent fallback based on the error
    const fallbackResponse = getFallbackResponse(error);
    
    return new Response(fallbackResponse, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    });
  }
}

/// Intelligent fallback response based on error type
function getFallbackResponse(error: any): string {
  const errorMessage = error?.message?.toLowerCase() || '';
  
  if (errorMessage.includes('api') || errorMessage.includes('mistral')) {
    return `Bonjour ! Je rencontre actuellement quelques difficultés techniques avec mes systèmes IA, mais je suis toujours là pour vous aider !

Je suis Abdelhadi Essabri, et je me spécialise en :

🤖 **Intelligence Artificielle & IA Agentique :** MCP, A2A, LangChain, systèmes multi-agents
⚙️ **MLOps & Déploiement :** Docker, Kubernetes, pipelines CI/CD scalables
🧠 **LLM & Architectures RAG :** Fine-tuning, LoRA, RLHF, modèles multimodaux
👁️ **Computer Vision :** Analyse multimodale, données cliniques

Pour une assistance immédiate ou des discussions détaillées sur vos projets IA :
📧 essabriabdelhadi28@gmail.com
📱 07 74 10 44 00
💼 LinkedIn: [LinkedIn](https://www.linkedin.com/in/abdelhadi-essabri)

Que souhaitez-vous savoir sur mon travail ou comment puis-je vous aider avec votre projet IA ?`;
  }

  if (errorMessage.includes('timeout') || errorMessage.includes('network')) {
    return `Je rencontre quelques problèmes de connectivité, mais je suis toujours disponible pour vous aider !

Je suis Abdelhadi Essabri, Ingénieur IA & Machine Learning Engineer spécialisé en IA agentique et déploiement scalable. J'ai travaillé sur des projets allant de systèmes multi-agents sécurisés à des modèles multimodaux pour la recherche clinique.

**Mes Réalisations Récentes :**
- Système multi-agents avec MCP/A2A pour données cliniques sécurisées
- ChatGPT interne avec RAG chez Enedis (500+ utilisateurs)
- Pipeline MLOps complet avec monitoring continu
- Fine-tuning de LLMs avec LoRA/RLHF pour prédictions métier

Souhaitez-vous en savoir plus sur un domaine spécifique de mon expertise ?`;
  }

  // General fallback
  return `Bonjour ! Je suis Abdelhadi Essabri. Bien que je rencontre quelques difficultés techniques avec mon système de chat, je peux toujours partager des informations sur mon travail :

**Mes Domaines d'Expertise :**
🤖 Intelligence Artificielle & IA Agentique
⚙️ MLOps & Déploiement Scalable
🧠 Large Language Models & RAG
👁️ Computer Vision & Analyse Multimodale

**Me Contacter :**
📧 essabriabdelhadi28@gmail.com
📱 07 74 10 44 00
💼 [LinkedIn](https://www.linkedin.com/in/abdelhadi-essabri)
💻 [GitHub](https://github.com/abdelhadi-essabri)

Comment puis-je vous aider avec votre projet IA ?`;
}