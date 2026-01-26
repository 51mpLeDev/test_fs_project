<script setup lang="ts">
import { Head, router } from '@inertiajs/vue3';
import axios from 'axios';
import { onMounted } from 'vue';
import { useAuth } from '@/composables/useAuth';
import { useProducts } from '@/composables/useProducts';
import AppLayout from '@/layouts/AppLayout.vue';
import type { BreadcrumbItem } from '@/types';

const { isAuthenticated } = useAuth();

const { products, meta, links, loading, fetchProducts } = useProducts();

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Товары',
        href: '/admin/products',
    },
];

const load = (page = 1) => {
    fetchProducts({ page });
};

const remove = async (id: number) => {
    if (!confirm('Удалить товар?')) return;
    await axios.delete(`/products/${id}`);
    load(meta.value?.current_page ?? 1);
};

onMounted(() => {
    if (!isAuthenticated()) {
        router.visit('/login');
        return;
    }

    load();
});
</script>

<template>
    <Head title="Управление товарами" />

    <AppLayout :breadcrumbs="breadcrumbs">
        <div
            class="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4"
        >
            <!-- HEADER -->
            <div class="flex items-center justify-between">
                <h1 class="text-xl font-semibold">Управление товарами</h1>

                <button
                    class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                    @click="router.visit('/admin/products/create')"
                >
                    + Добавить товар
                </button>
            </div>

            <!-- LOADING -->
            <div
                v-if="loading"
                class="flex justify-center py-20 text-muted-foreground"
            >
                Загрузка…
            </div>

            <!-- EMPTY -->
            <div
                v-else-if="products.length === 0"
                class="rounded-xl border border-dashed p-10 text-center text-muted-foreground"
            >
                Товары не найдены
            </div>

            <!-- TABLE -->
            <div
                v-else
                class="overflow-hidden rounded-xl border bg-card shadow-sm"
            >
                <table class="w-full text-sm">
                    <thead class="border-b bg-muted/40">
                        <tr>
                            <th class="px-4 py-3 text-left font-medium">ID</th>
                            <th class="px-4 py-3 text-left font-medium">
                                Название
                            </th>
                            <th class="px-4 py-3 text-left font-medium">
                                Категория
                            </th>
                            <th class="px-4 py-3 text-left font-medium">
                                Цена
                            </th>
                            <th class="px-4 py-3 text-right font-medium"></th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr
                            v-for="p in products"
                            :key="p.id"
                            class="border-b last:border-0 hover:bg-muted/30"
                        >
                            <td class="px-4 py-3">{{ p.id }}</td>
                            <td class="px-4 py-3 font-medium">
                                {{ p.name }}
                            </td>
                            <td class="px-4 py-3 text-muted-foreground">
                                {{ p.category.name }}
                            </td>
                            <td class="px-4 py-3">{{ p.price }} ₽</td>
                            <td class="px-4 py-3 text-right">
                                <div class="flex justify-end gap-2">
                                    <button
                                        class="rounded-md border px-3 py-1.5 text-xs transition hover:bg-muted"
                                        @click="
                                            router.visit(
                                                `/admin/products/${p.id}/edit`,
                                            )
                                        "
                                    >
                                        Ред.
                                    </button>

                                    <button
                                        class="rounded-md border border-red-200 px-3 py-1.5 text-xs text-red-600 transition hover:bg-red-50"
                                        @click="remove(p.id)"
                                    >
                                        Удалить
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <!-- PAGINATION -->
                <div
                    v-if="meta"
                    class="flex items-center justify-between border-t bg-muted/20 px-4 py-3 text-sm"
                >
                    <span class="text-muted-foreground">
                        Показано
                        {{ (meta.current_page - 1) * meta.per_page + 1 }}
                        –
                        {{
                            Math.min(
                                meta.current_page * meta.per_page,
                                meta.total,
                            )
                        }}
                        из {{ meta.total }}
                    </span>

                    <div class="flex gap-2">
                        <button
                            class="rounded-md border px-3 py-1.5 transition disabled:opacity-50"
                            :disabled="!links?.prev"
                            @click="load(meta.current_page - 1)"
                        >
                            ← Назад
                        </button>

                        <button
                            class="rounded-md border px-3 py-1.5 transition disabled:opacity-50"
                            :disabled="!links?.next"
                            @click="load(meta.current_page + 1)"
                        >
                            Вперёд →
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </AppLayout>
</template>
