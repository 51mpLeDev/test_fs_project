<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { onMounted, ref, watch } from 'vue';
import { useProducts } from '@/composables/useProducts';
import AppLayout from '@/layouts/AppLayout.vue';
import axios from '@/lib/axios';
import { home } from '@/routes';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Каталог',
        href: home().url,
    },
];

const { products, meta, links, fetchProducts, loading } = useProducts();

const categories = ref<any[]>([]);
const categoryId = ref<number | ''>('');

const load = (page = 1) => {
    fetchProducts({
        category_id: categoryId.value || undefined,
        page,
    });
};

onMounted(async () => {
    const res = await axios.get('/categories');
    categories.value = res.data.data;
    load();
});

watch(categoryId, () => {
    load(1);
});
</script>

<template>
    <Head title="Каталог товаров" />

    <AppLayout :breadcrumbs="breadcrumbs">
        <div
            class="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4"
        >
            <!-- HEADER -->
            <div
                class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
                <h1 class="text-2xl font-semibold tracking-tight">
                    Каталог товаров
                </h1>

                <!-- FILTER -->
                <div class="w-full sm:w-64">
                    <select
                        v-model="categoryId"
                        class="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm shadow-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    >
                        <option value="">Все категории</option>
                        <option
                            v-for="c in categories"
                            :key="c.id"
                            :value="c.id"
                        >
                            {{ c.name }}
                        </option>
                    </select>
                </div>
            </div>

            <!-- LOADING -->
            <div
                v-if="loading"
                class="flex justify-center py-20 text-muted-foreground"
            >
                Загрузка товаров…
            </div>

            <!-- EMPTY -->
            <div
                v-else-if="products.length === 0"
                class="rounded-xl border border-dashed p-10 text-center text-muted-foreground"
            >
                Товары не найдены
            </div>

            <!-- PRODUCTS GRID -->
            <div
                v-else
                class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
            >
                <div
                    v-for="p in products"
                    :key="p.id"
                    class="group flex flex-col rounded-xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                    <!-- CATEGORY -->
                    <div
                        class="mb-1 text-xs font-medium text-primary uppercase"
                    >
                        {{ p.category.name }}
                    </div>

                    <!-- TITLE -->
                    <h3 class="mb-2 text-base leading-snug font-semibold">
                        <a
                            :href="`/product/${p.id}`"
                            class="transition group-hover:text-primary"
                        >
                            {{ p.name }}
                        </a>
                    </h3>

                    <!-- DESCRIPTION -->
                    <p class="mb-4 line-clamp-3 text-sm text-muted-foreground">
                        {{ p.description || 'Описание отсутствует' }}
                    </p>

                    <!-- FOOTER -->
                    <div class="mt-auto flex items-center justify-between">
                        <div class="text-lg font-bold">{{ p.price }} ₽</div>

                        <a
                            :href="`/product/${p.id}`"
                            class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                        >
                            Подробнее
                        </a>
                    </div>
                </div>
            </div>
            <!-- PAGINATION -->
            <div
                v-if="meta"
                class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
                <span class="text-sm text-muted-foreground">
                    Показано
                    {{ (meta.current_page - 1) * meta.per_page + 1 }}
                    –
                    {{
                        Math.min(meta.current_page * meta.per_page, meta.total)
                    }}
                    из {{ meta.total }}
                </span>

                <div class="flex gap-2">
                    <button
                        class="rounded-md border px-3 py-1.5 text-sm transition disabled:opacity-50"
                        :disabled="!links?.prev"
                        @click="load(meta.current_page - 1)"
                    >
                        ← Назад
                    </button>

                    <button
                        class="rounded-md border px-3 py-1.5 text-sm transition disabled:opacity-50"
                        :disabled="!links?.next"
                        @click="load(meta.current_page + 1)"
                    >
                        Вперёд →
                    </button>
                </div>
            </div>
        </div>
    </AppLayout>
</template>
