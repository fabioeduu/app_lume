import { isLoading } from "expo-font";

export interface User {  
    token: string;
    email: string;
}

export interface AuthContextData {
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}