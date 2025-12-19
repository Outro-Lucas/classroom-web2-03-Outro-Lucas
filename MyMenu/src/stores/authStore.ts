import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import authService from '@/services/authService';
import type { User } from '@/types';

export const useAuthStore = defineStore('auth', () => {
    const router = useRouter();
    const user = ref<User | null>(null);
    const token = ref<string | null>(localStorage.getItem('authToken'));
    const isLoading = ref(false);
    const error = ref<string | null>(null);
    const isAuthenticated = computed(() => !!token.value);

    async function register(userData: { name: string; email: string; password: string }) {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await authService.register({
                username: userData.name,
                email: userData.email,
                password: userData.password,
            });

            token.value = response.jwt;
            user.value = response.user;
            localStorage.setItem('authToken', response.jwt);

            router.push({ name: 'home' });
        } catch (err: any) {
            error.value = err.response?.data?.error?.message || 'Erro no registro';
        } finally {
            isLoading.value = false;
        }
    }

    async function login(credentials: { identifier: string; password: string }) {
        isLoading.value = true;
        error.value = null;
        try {
            const response = await authService.login({
                identifier: credentials.identifier,
                password: credentials.password
            });

            token.value = response.jwt;
            user.value = response.user;
            localStorage.setItem('authToken', response.jwt);

            // Verifica se há redirect na query
            const redirect = router.currentRoute.value.query.redirect as string;
            router.push(redirect || { name: 'home' });
        } catch (err: any) {
            error.value = err.response?.data?.error?.message || 'Erro no login';
        } finally {
            isLoading.value = false;
        }
    }

    function logout() {
        user.value = null;
        token.value = null;
        localStorage.removeItem('authToken');
        router.push({ name: 'home' });
    }

    return {
        user,
        token,
        isLoading,
        error,
        isAuthenticated,
        register,
        login,
        logout
    };
});