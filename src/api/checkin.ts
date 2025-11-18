import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CheckinData {
  id: string;
  emotion: string;
  emotionLabel: string;
  notes: string;
  timestamp: string;
  date: string;
}

const CHECKINS_KEY = '@lume_checkins';

// Obter todos os check-ins
export const getAllCheckins = async (): Promise<CheckinData[]> => {
  try {
    const checkins = await AsyncStorage.getItem(CHECKINS_KEY);
    return checkins ? JSON.parse(checkins) : [];
  } catch (error) {
    console.error('Erro ao buscar check-ins:', error);
    return [];
  }
};

// Criar novo check-in
export const createCheckin = async (emotion: string, emotionLabel: string, notes: string): Promise<CheckinData> => {
  try {
    const checkins = await getAllCheckins();
    const now = new Date();
    
    const newCheckin: CheckinData = {
      id: Date.now().toString(),
      emotion,
      emotionLabel,
      notes,
      timestamp: now.toISOString(),
      date: now.toLocaleDateString('pt-BR'),
    };

    checkins.push(newCheckin);
    await AsyncStorage.setItem(CHECKINS_KEY, JSON.stringify(checkins));
    
    return newCheckin;
  } catch (error) {
    console.error('Erro ao criar check-in:', error);
    throw error;
  }
};

// Obter check-ins de hoje
export const getTodayCheckins = async (): Promise<CheckinData[]> => {
  try {
    const checkins = await getAllCheckins();
    const today = new Date().toLocaleDateString('pt-BR');
    return checkins.filter(c => c.date === today);
  } catch (error) {
    console.error('Erro ao buscar check-ins de hoje:', error);
    return [];
  }
};

// Contar check-ins totais
export const countCheckins = async (): Promise<number> => {
  const checkins = await getAllCheckins();
  return checkins.length;
};

// Remover check-in
export const deleteCheckin = async (id: string): Promise<void> => {
  try {
    const checkins = await getAllCheckins();
    const filtered = checkins.filter(c => c.id !== id);
    await AsyncStorage.setItem(CHECKINS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Erro ao deletar check-in:', error);
    throw error;
  }
};

// Atualizar check-in
export const updateCheckin = async (id: string, emotion: string, emotionLabel: string, notes: string): Promise<CheckinData | null> => {
  try {
    const checkins = await getAllCheckins();
    const index = checkins.findIndex(c => c.id === id);
    
    if (index === -1) {
      throw new Error('Check-in não encontrado');
    }

    checkins[index] = {
      ...checkins[index],
      emotion,
      emotionLabel,
      notes,
    };

    await AsyncStorage.setItem(CHECKINS_KEY, JSON.stringify(checkins));
    return checkins[index];
  } catch (error) {
    console.error('Erro ao atualizar check-in:', error);
    throw error;
  }
};
