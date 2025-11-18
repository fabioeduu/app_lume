export interface User {  
    id: string;
    nome: string;
    email: string;
    cpf: string;
    endereco: string;
    senha?: string;
}

export interface AuthContextData {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    setLoggedUser: (user: User) => Promise<void>;
}