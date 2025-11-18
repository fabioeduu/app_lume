import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
  id: string;
  nome: string;
  email: string;
  cpf: string;
  endereco: string;
  senha: string;
}

const USERS_STORAGE_KEY = '@lume_users';

// Obter todos os usuários cadastrados
export const getAllUsers = async (): Promise<User[]> => {
  try {
    const users = await AsyncStorage.getItem(USERS_STORAGE_KEY);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Erro ao buscar usuários:', error);
    return [];
  }
};

// Verificar se email já existe
export const emailExists = async (email: string): Promise<boolean> => {
  const users = await getAllUsers();
  return users.some(user => user.email.toLowerCase() === email.toLowerCase());
};

// Criar novo usuário
export const createUser = async (userData: Omit<User, 'id'>): Promise<User> => {
  try {
    const users = await getAllUsers();
    
    // Verificar se email já existe
    if (users.some(user => user.email.toLowerCase() === userData.email.toLowerCase())) {
      throw new Error('Email já cadastrado');
    }

    const newUser: User = {
      id: Date.now().toString(),
      ...userData,
    };

    users.push(newUser);
    await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    
    return newUser;
  } catch (error) {
    console.error('Erro ao criar usuário:', error);
    throw error;
  }
};

// Validar login
export const validateLogin = async (email: string, senha: string): Promise<User | null> => {
  try {
    const users = await getAllUsers();
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.senha === senha
    );
    return user || null;
  } catch (error) {
    console.error('Erro ao validar login:', error);
    return null;
  }
};

// Buscar usuário por ID
export const getUserById = async (id: string): Promise<User | null> => {
  try {
    const users = await getAllUsers();
    return users.find(u => u.id === id) || null;
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    return null;
  }
};
