<script setup lang="ts">
import { Head, router } from '@inertiajs/vue3'
import { onMounted, ref } from 'vue'
import { useAuth } from '@/composables/useAuth'
import AppLayout from '@/layouts/AppLayout.vue'
import axios from '@/lib/axios'
import type { BreadcrumbItem } from '@/types'

const props = defineProps<{ id?: number }>()

const { isAuthenticated } = useAuth()

const isEdit = !!props.id

interface Category {
    id: number
    name: string
}

const categories = ref<Category[]>([])

const form = ref({
    name: '',
    description: '',
    price: 0,
    category_id: null as number | null,
})

const loading = ref(true)
const saving = ref(false)

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Товары',
        href: '/admin/products',
    },
    {
        title: isEdit ? 'Редактирование' : 'Создание',
        href: '',
    },
]

onMounted(async () => {
    if (!isAuthenticated()) {
        router.visit('/login')
        return
    }

    const catRes = await axios.get('/categories')
    categories.value = catRes.data.data

    if (isEdit && props.id) {
        const res = await axios.get(`/products/${props.id}`)
        Object.assign(form.value, {
            ...res.data.data,
            category_id: res.data.data.category.id,
        })
    }

    loading.value = false
})

const save = async () => {
    saving.value = true

    try {
        if (isEdit && props.id) {
            await axios.put(`/products/${props.id}`, form.value)
        } else {
            await axios.post('/products', form.value)
        }

        router.visit('/admin/products')
    } finally {
        saving.value = false
    }
}
</script>

<template>
    <Head :title="isEdit ? 'Редактировать товар' : 'Добавить товар'" />

    <AppLayout :breadcrumbs="breadcrumbs">
        <div
            class="flex h-full flex-1 flex-col gap-6 overflow-x-auto rounded-xl p-4"
        >
            <!-- LOADING -->
            <div
                v-if="loading"
                class="flex justify-center py-20 text-muted-foreground"
            >
                Загрузка…
            </div>

            <!-- FORM -->
            <div
                v-else
                class="max-w-2xl rounded-xl border bg-card p-6 shadow-sm"
            >
                <h1 class="mb-6 text-xl font-semibold">
                    {{ isEdit ? 'Редактировать товар' : 'Добавить товар' }}
                </h1>

                <form @submit.prevent="save" class="space-y-5">
                    <!-- NAME -->
                    <div>
                        <label class="mb-1 block text-sm font-medium">
                            Название
                        </label>
                        <input
                            v-model="form.name"
                            required
                            class="w-full rounded-md border px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                    </div>

                    <!-- CATEGORY -->
                    <div>
                        <label class="mb-1 block text-sm font-medium">
                            Категория
                        </label>
                        <select
                            v-model="form.category_id"
                            required
                            class="w-full rounded-md border px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        >
                            <option
                                v-for="c in categories"
                                :key="c.id"
                                :value="c.id"
                            >
                                {{ c.name }}
                            </option>
                        </select>
                    </div>

                    <!-- DESCRIPTION -->
                    <div>
                        <label class="mb-1 block text-sm font-medium">
                            Описание
                        </label>
                        <textarea
                            v-model="form.description"
                            rows="4"
                            class="w-full rounded-md border px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                    </div>

                    <!-- PRICE -->
                    <div>
                        <label class="mb-1 block text-sm font-medium">
                            Цена
                        </label>
                        <input
                            type="number"
                            v-model.number="form.price"
                            min="0.01"
                            step="0.01"
                            required
                            class="w-full rounded-md border px-3 py-2 text-sm focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                    </div>

                    <!-- ACTIONS -->
                    <div class="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            class="rounded-md border px-4 py-2 text-sm"
                            @click="router.visit('/admin/products')"
                        >
                            Отмена
                        </button>

                        <button
                            type="submit"
                            :disabled="saving"
                            class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
                        >
                            {{ saving ? 'Сохранение…' : 'Сохранить' }}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </AppLayout>
</template>
