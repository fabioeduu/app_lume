// api/chatService.ts

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Message } from '../types/chat';
import { geminiService } from './gemini';

const CHAT_HISTORY_KEY = '@lume_chat_history';
const MAX_HISTORY_MESSAGES = 20;


const saveChatHistory = async (messages: Message[]): Promise<void> => {
  try {
    
    const limitedMessages = messages.slice(-MAX_HISTORY_MESSAGES);
    await AsyncStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(limitedMessages));
  } catch (error) {
    console.error('Erro ao salvar histórico do chat:', error);
  }
};


export const loadChatHistory = async (): Promise<Message[]> => {
  try {
    const history = await AsyncStorage.getItem(CHAT_HISTORY_KEY);
    if (history) {
      const parsed = JSON.parse(history);
     
      return parsed.map((msg: any) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
    }
    return [];
  } catch (error) {
    console.error('Erro ao carregar histórico do chat:', error);
    return [];
  }
};


export const clearChatHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(CHAT_HISTORY_KEY);
  } catch (error) {
    console.error('Erro ao limpar histórico do chat:', error);
  }
};


export const sendChatMessage = async (
  userMessage: string,
  currentHistory: Message[]
): Promise<string> => {
  try {
   
    if (!userMessage || !userMessage.trim()) {
      throw new Error('Mensagem não pode estar vazia');
    }

    if (userMessage.length > 2000) {
      throw new Error('Mensagem muito longa (máximo 2000 caracteres)');
    }

    const conversationHistory = currentHistory
      .filter((msg) => msg.id !== '1')
      .map((msg) => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: msg.text,
      }));

    
    conversationHistory.push({
      role: 'user',
      parts: userMessage.trim(),
    });

    const response = await geminiService.sendMessage(conversationHistory);

    return response;
  } catch (error) {
    console.error('Erro ao enviar mensagem do chat:', error);
    throw error;
  }
};


export const addMessageToHistory = async (
  messages: Message[],
  text: string,
  sender: 'user' | 'ia'
): Promise<Message[]> => {
  const newMessage: Message = {
    id: Date.now().toString(),
    text,
    sender,
    timestamp: new Date(),
  };

  const updatedMessages = [...messages, newMessage];
  await saveChatHistory(updatedMessages);

  return updatedMessages;
};
