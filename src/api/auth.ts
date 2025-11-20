import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

// URL da API Java 
const API_BASE_URL = 'https://lumejava.onrender.com';
const AUTH_TOKEN_KEY = '@lume_auth_token';

// Configuração do Axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token JWT nas requisições
api.interceptors.request.use(
  async (config) => {
    // Não adiciona token para login e registro
    if (
      config.url !== '/register' &&
      config.url !== '/login'
    ) {
      const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.error('API Error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      data: error.response?.data
    });
    
    if (error.response?.status === 401) {
      // Token inválido ou expirado - limpa o token
      await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
    }
    
    return Promise.reject(error);
  }
);

export interface User {
  id: number;
  nome: string;
  email: string;
  password: string;
  idade: number;
}

export const createUser = async (userData: Omit<User, 'id'>): Promise<User> => {
  const response = await api.post('/register', userData);
  return response.data;
};

// Login
export const validateLogin = async (
  email: string,
  senha: string
): Promise<User | null> => {
  const response = await api.post('/login', { 
    email, 
    password: senha
  });
  
  // Salva token JWT
  if (response.data?.tokenAcesso) {
    await AsyncStorage.setItem(AUTH_TOKEN_KEY, response.data.tokenAcesso);
  }

  try {
    const usersResponse = await api.get('/usuarios');
    const users = usersResponse.data;
    const currentUser = users.find((u: User) => u.email === email);
    
    if (currentUser) {
      return {
        id: currentUser.id,
        nome: currentUser.nome,
        email: currentUser.email,
        password: '',
        idade: currentUser.idade
      };
    }
  } catch (error) {
    console.error('Erro ao buscar dados do usuário:', error);
  }
  
  // Fallback se não conseguir buscar o usuário completo
  return {
    id: Date.now(), 
    nome: response.data.nome || '',
    email: response.data.email || email,
    password: '',
    idade: 0
  };
};

// Logout
export const logout = async (): Promise<void> => {
  await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
};

// Verificar se autenticado
export const isAuthenticated = async (): Promise<boolean> => {
  const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
  return !!token;
};

// Buscar perfil do usuário por id
export const getUserById = async (id: number): Promise<User | null> => {
  const response = await api.get(`/usuarios/${id}`);
  return response.data || null;
};

// Atualizar perfil do usuário
export const updateUser = async (
  id: number,
  userData: Partial<Omit<User, 'id'>>
): Promise<User | null> => {
  const response = await api.put(`/usuarios/${id}`, userData);
  return response.data || null;
};

// Deletar conta do usuário
export const deleteUser = async (id: number): Promise<boolean> => {
  await api.delete(`/usuarios/${id}`);
  await logout(); // Remove token deletar conta
  return true;
};

// Exporta a instância do axios para uso em outros serviços
export default api;
