import { router } from '@inertiajs/vue3'
import { ref } from 'vue'
import axios from '@/lib/axios'

const token = ref<string | null>(localStorage.getItem('token'))
const user = ref<any | null>(null);

export function useAuth() {
    const login = async (email: string, password: string) => {
        const { data } = await axios.post('/login', { email, password })
        token.value = data.data.token;
        localStorage.setItem('token', data.data.token);
        axios.defaults.headers.common.Authorization = `Bearer ${data.data.token}`
    }

    const fetchUser = async () => {
        try {
            const { data } = await axios.get('/user');
            user.value = data;
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (e: any) {
            logout();
        }
    };

    const logout = () => {
        token.value = null
        localStorage.removeItem('token')
        delete axios.defaults.headers.common.Authorization
        router.visit('/login')
    }

    const isAuthenticated = () => !!token.value

    return { token, user, login, logout, isAuthenticated, fetchUser };
}
