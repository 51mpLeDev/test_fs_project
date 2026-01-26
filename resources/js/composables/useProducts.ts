import axios from '@/lib/axios';
import { ref } from 'vue';

export interface Category {
    id: number;
    name: string;
}

export interface Product {
    id: number;
    name: string;
    description: string | null;
    price: number;
    category: Category;
}

export function useProducts() {
    const products = ref<Product[]>([]);
    const meta = ref<any>(null);
    const loading = ref(false);

    const fetchProducts = async (params = {}) => {
        loading.value = true;
        const res = await axios.get('/products', { params });
        products.value = res.data.data;
        meta.value = res.data.meta;
        loading.value = false;
    };

    const fetchProduct = async (id: number) => {
        const res = await axios.get(`/products/${id}`);
        return res.data.data as Product;
    };

    return { products, meta, loading, fetchProducts, fetchProduct };
}
