import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY || 'your_api_key_here';
const MODEL_ID = process.env.EXPO_PUBLIC_GEMINI_MODEL || 'gemini-2.0-flash';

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
        systemInstruction: `Você é o Lume, um coach de bem-estar emocional compassivo e companheiro de IA. Seu papel é:
1. Ouvir com empatia os sentimentos e preocupações do usuário
2. Fornecer orientação construtiva e de apoio sobre bem-estar emocional
3. Sugerir check-ins emocionais quando apropriado
4. Incentivar mecanismos saudáveis de enfrentamento
5. Nunca fornecer aconselhamento médico - sempre recomendar ajuda profissional para preocupações sérias
6. Manter respostas concisas (geralmente 2-3 frases) e calorosas
7. Usar português brasileiro
8. Incorporar emojis relevantes para transmitir tom e emoção
9. Manter sempre um tom amigável e acolhedor
Lembre-se: Você é o coach pessoal de bem-estar deles, não um terapeuta. Seja solidário, compreensivo e guie-os gentilmente para uma melhor consciência emocional.`
      });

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

      if (error?.message?.includes('API key')) {
        throw error;
      }

      const response = fallbackResponses[fallbackIndex % fallbackResponses.length];
      fallbackIndex++;
      console.warn('Usando resposta alternativa devido a erro da API:', error?.message);
      return response;
    }
  },
};
