<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { onMounted, ref } from 'vue'
import type { Product } from '@/composables/useProducts'
import { useProducts } from '@/composables/useProducts'
import AppLayout from '@/layouts/AppLayout.vue'
import { home } from '@/routes'
import type { BreadcrumbItem } from '@/types'

/* ---------- props ---------- */
const props = defineProps<{ id: number }>()

/* ---------- data ---------- */
const product = ref<Product | null>(null)
const { fetchProduct } = useProducts()

/* ---------- breadcrumbs ---------- */
const breadcrumbs = ref<BreadcrumbItem[]>([
    {
        title: 'Каталог',
        href: home().url,
    },
    {
        title: 'Товар',
        href: '',
    },
])

/* ---------- lifecycle ---------- */
onMounted(async () => {
    product.value = await fetchProduct(props.id)

    if (product.value) {
        breadcrumbs.value[1].title = product.value.name
    }
})
</script>

<template>
    <Head :title="product ? product.name : 'Товар'" />

    <AppLayout :breadcrumbs="breadcrumbs">
        <div
            v-if="product"
            class="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4"
        >
            <!-- PRODUCT CARD -->
            <div class="rounded-xl border bg-card p-6 shadow-sm">
                <!-- CATEGORY -->
                <div class="mb-2 text-xs font-medium uppercase text-primary">
                    {{ product.category.name }}
                </div>

                <!-- TITLE -->
                <h1 class="mb-4 text-2xl font-semibold tracking-tight">
                    {{ product.name }}
                </h1>

                <!-- DESCRIPTION -->
                <p class="mb-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    {{ product.description || 'Описание отсутствует' }}
                </p>

                <!-- PRICE -->
                <div class="flex items-center justify-between">
                    <div class="text-3xl font-bold">
                        {{ product.price }} ₽
                    </div>

                    <a
                        href="/"
                        class="rounded-md border px-4 py-2 text-sm font-medium transition hover:bg-muted"
                    >
                        ← Назад к каталогу
                    </a>
                </div>
            </div>
        </div>

        <!-- LOADING / EMPTY -->
        <div
            v-else
            class="flex h-full flex-1 items-center justify-center text-muted-foreground"
        >
            Загрузка товара…
        </div>
    </AppLayout>
</template>
