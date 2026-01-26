import { router } from '@inertiajs/vue3'
import axios from 'axios'

const instance = axios.create({
    baseURL: '/api',
    headers: {
        Accept: 'application/json',
    },
})

const token = localStorage.getItem('token')
if (token) {
    instance.defaults.headers.common.Authorization = `Bearer ${token}`
}

instance.interceptors.response.use(
    r => r,
    error => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token')
            delete instance.defaults.headers.common.Authorization
            router.visit('/login')
        }
        return Promise.reject(error)
    }
)

export default instance
