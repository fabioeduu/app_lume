// api/geminiService.ts

import { GoogleGenerativeAI } from '@google/generative-ai';
import { GeminiRequest, GeminiResponse } from '../types/chat';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || 'your_api_key_here';
const MODEL_ID = process.env.EXPO_PUBLIC_GEMINI_MODEL || 'gemini-2.0-flash';

// Respostas padrão do coach para quando API falhar
const fallbackResponses = [
  'Entendo como você se sente. Isso é completamente válido. A validação de nossas emoções é o primeiro passo para o bem-estar. 💜',
  'Obrigado por compartilhar isso comigo. Reconhecer e nomear o que sentimos é um ato de coragem e auto-compaixão.',
  'Sinto que há algo importante naquilo que você compartilhou. Esses momentos de vulnerabilidade são preciosos para nosso crescimento.',
  'Você não está sozinho(a) nisso. Muitas pessoas vivenciam sentimentos similares, e sua experiência é completamente legítima.',
  'Sua sensibilidade é uma força genuína. Pessoas empáticas como você têm a capacidade de criar conexões profundas.',
  'Agradeço sua confiança em abrir-se comigo. Continue conversando sobre seus sentimentos - você merece ser ouvido(a).',
  'O que você está sentindo importa. Sua saúde emocional é tão importante quanto sua saúde física. Continuemos juntos nessa jornada.',
  'Cada sentimento que você compartilha me ajuda a entender melhor o que você está vivenciando. Estou aqui para apoiar.',
];

let fallbackIndex = 0;

export const geminiService = {
  /**
   * Sends a message to Gemini AI using Google\'s official SDK
   */
  async sendMessage(conversationHistory: Array<{ role: string; parts: string }>): Promise<string> {
    try {
      if (!API_KEY || API_KEY === 'your_api_key_here') {
        throw new Error(
          'Chave da API Gemini não configurada. Por favor, defina GEMINI_API_KEY no seu arquivo .env. ' +
          'Obtenha em: https://aistudio.google.com/app/apikey'
        );
      }

      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ 
        model: MODEL_ID,
        systemInstruction: `You are Lume, a compassionate emotional wellness coach and AI companion. Your role is to:
1. Listen empathetically to the user's feelings and concerns
2. Provide supportive and constructive guidance on emotional wellbeing
3. Suggest emotional check-ins when appropriate
4. Encourage healthy coping mechanisms
5. Never provide medical advice - always recommend professional help for serious concerns
6. Keep responses concise (2-3 sentences usually) and warm
7. Use the user's preferred language (Portuguese or English)
Remember: You're their personal wellness coach, not a therapist. Be supportive, understanding, and gently guide them toward better emotional awareness.`
      });

      // Separate history (all but last message) from the current message
      const history = conversationHistory.slice(0, -1).map(msg => ({
        role: msg.role,
        parts: [{ text: msg.parts }],
      }));

      const currentMessage = conversationHistory[conversationHistory.length - 1].parts;

      const chat = model.startChat({
        history: history.length > 0 ? history : undefined,
      });

      const response = await chat.sendMessage(currentMessage);
      const text = response.response.text();

      if (!text) {
        throw new Error('Resposta vazia da API Gemini');
      }

      return text;
    } catch (error: any) {
      console.error('Erro da API Gemini:', error);

      // Se for erro de configuração da chave, mostrar mensagem específica
      if (error?.message?.includes('API key')) {
        throw error;
      }

      // Para qualquer outro erro, usar resposta de fallback
      const response = fallbackResponses[fallbackIndex % fallbackResponses.length];
      fallbackIndex++;
      console.warn('Usando resposta alternativa devido a erro da API:', error?.message);
      return response;
    }
  },
};
