export interface User {  
    id: number;
    nome: string;
    email: string;
    password?: string;
    idade: number;
}

export interface AuthContextData {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    setLoggedUser: (user: User) => Promise<void>;
}