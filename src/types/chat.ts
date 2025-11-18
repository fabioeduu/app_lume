// types/chat.ts

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ia';
  timestamp: Date;
}

export interface ChatHistory {
  userId: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface GeminiContent {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

export interface GeminiRequest {
  contents: GeminiContent[];
  systemInstruction?: {
    parts: Array<{ text: string }>;
  };
}

export interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{ text: string }>;
      role: string;
    };
    finishReason: string;
  }>;
  usageMetadata: {
    promptTokenCount: number;
    candidatesTokenCount: number;
    totalTokenCount: number;
  };
}
