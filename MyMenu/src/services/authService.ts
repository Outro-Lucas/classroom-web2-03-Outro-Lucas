import api from './api';
import type { AuthResponse, LoginData, RegisterData, User } from '@/types';

export const authService = {
    async register(userData: RegisterData): Promise<AuthResponse> {
        try {
            const { data } = await api.post<AuthResponse>('/auth/local/register', {
                username: userData.username,
                email: userData.email,
                password: userData.password,
            });
            return data;
        } catch (error) {
            console.error('Erro no registro:', error);
            throw error;
        }
    },

    async login(credentials: LoginData): Promise<AuthResponse> {
        try {
            const { data } = await api.post<AuthResponse>('/auth/local', {
                identifier: credentials.identifier,
                password: credentials.password
            });
            return data;
        } catch (error) {
            console.error('Erro no login:', error);
            throw error;
        }
    },

    async getCurrentUser(): Promise<User> {
        try {
            const { data } = await api.get<User>('/users/me');
            return data;
        } catch (error) {
            console.error('Erro ao buscar usuário atual:', error);
            throw error;
        }
    }
};

export default authService;