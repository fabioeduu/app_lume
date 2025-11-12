
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useStorage = () => {
  const saveItem = async (key: string, value: string) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (e) {
      console.error('Erro ao salvar', e);
    }
  };

  const getItem = async (key: string) => {
    try {
      const value = await AsyncStorage.getItem(key);
      return value;
    } catch (e) {
      console.error('Erro ao buscar', e);
      return null;
    }
  };

  const removeItem = async (key: string) => {
    try {
      await AsyncStorage.removeItem(key);
    } catch (e) {
      console.error('Erro ao remover', e);
    }
  };
  
  
  return { saveItem, getItem, removeItem };
};