<script setup lang="ts">
import { Head, router } from '@inertiajs/vue3';
import { ref, onMounted } from 'vue';

import InputError from '@/components/InputError.vue';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { useAuth } from '@/composables/useAuth';
import AuthBase from '@/layouts/AuthLayout.vue';

const { isAuthenticated } = useAuth();

onMounted(() => {
    if (isAuthenticated()) {
        router.visit('/admin/products');
    }
});

defineProps<{
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
}>();

const { login } = useAuth();

const form = ref({
    email: '',
    password: '',
    remember: false,
});

const processing = ref(false);

const errors = ref<{
    email?: string;
    password?: string;
    general?: string;
}>({});

const submit = async () => {
    errors.value = {};
    processing.value = true;

    try {
        await login(form.value.email, form.value.password);
        router.visit('/admin/products');
    } catch (e: any) {
        if (e.response?.status === 422) {
            errors.value = e.response.data.errors ?? {};
        } else if (e.response?.status === 401) {
            errors.value.general = 'Неправильный email или пароль';
        } else {
            errors.value.general = 'Что-то пошло не так';
        }
    } finally {
        processing.value = false;
    }
};
</script>

<template>
    <AuthBase
        title="Войдите в аккаунт"
        description="Введите ваш email и пароль"
    >
        <Head title="Вход" />

        <div
            v-if="status"
            class="mb-4 text-center text-sm font-medium text-green-600"
        >
            {{ status }}
        </div>

        <form @submit.prevent="submit" class="flex flex-col gap-6">
            <div class="grid gap-6">
                <div class="grid gap-2">
                    <Label for="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        v-model="form.email"
                        required
                        autofocus
                        autocomplete="email"
                        placeholder="email@example.com"
                    />
                    <InputError :message="errors.email" />
                </div>

                <div class="grid gap-2">
                    <div class="flex items-center justify-between">
                        <Label for="password">Пароль</Label>
                    </div>

                    <Input
                        id="password"
                        type="password"
                        v-model="form.password"
                        required
                        autocomplete="current-password"
                        placeholder="Password"
                    />
                    <InputError :message="errors.password" />
                </div>

                <InputError v-if="errors.general" :message="errors.general" />

                <Button
                    type="submit"
                    class="mt-4 w-full"
                    :disabled="processing"
                >
                    <Spinner v-if="processing" />
                    Войти
                </Button>
            </div>
        </form>
    </AuthBase>
</template>
