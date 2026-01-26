import { ref } from 'vue';
import axios from '@/lib/axios';

export interface Product {
    id: number
    name: string
    description?: string
    price: number
    category: {
        id: number
        name: string
    }
}

interface PaginationMeta {
    current_page: number
    last_page: number
    per_page: number
    total: number
}

interface PaginationLinks {
    prev: string | null
    next: string | null
}

export function useProducts() {
    const products = ref<Product[]>([]);
    const meta = ref<PaginationMeta | null>(null);
    const links = ref<PaginationLinks | null>(null);
    const loading = ref(false);

    const fetchProducts = async (
        params: {
            category_id?: number;
            page?: number;
        } = {},
    ) => {
        loading.value = true;

        const res = await axios.get('/products', {
            params,
        });

        products.value = res.data.data;
        meta.value = res.data.meta;
        links.value = res.data.links;

        loading.value = false;
    };

    return {
        products,
        meta,
        links,
        loading,
        fetchProducts,
    };
}
