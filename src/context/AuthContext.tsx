import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthContextData, User } from '../types';
import { useStorage } from '../hooks/useStorage';
import { validateLogin } from '../api/auth';

const AuthContext = createContext<AuthContextData | null>(null);

type AuthProviderProps = {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { getItem, saveItem, removeItem } = useStorage();

  
  useEffect(() => {
    async function loadUser() {
      const id = await getItem('user_token');
      const email = await getItem('user_email');

      if (id && email) {
        // For now, we just restore basic info. Full user data would require loading from storage
        setUser({ 
          id, 
          email, 
          nome: '',
          cpf: '',
          endereco: ''
        });
      }
      setIsLoading(false);
    }
    loadUser();
  }, []);


  const login = async (email: string, pass: string) => {
    const userData = await validateLogin(email, pass);
    
    if (userData) {
      setUser(userData);
      await saveItem('user_token', userData.id); 
      if (userData.email) {
        await saveItem('user_email', userData.email);
      }
    } else {
      throw new Error('Credenciais inválidas. Verifique email e senha.');
    }
  };

  const setLoggedUser = async (userData: User) => {
    setUser(userData);
    await saveItem('user_token', userData.id);
    if (userData.email) {
      await saveItem('user_email', userData.email);
    }
  };

  
  const logout = async () => {
    setUser(null);
    await removeItem('user_token');
    await removeItem('user_email');
  };

  
  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, setLoggedUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {

    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};