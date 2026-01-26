<script setup lang="ts">
import { router } from '@inertiajs/vue3';
import { LogOut, LogInIcon } from 'lucide-vue-next';
import {
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import UserInfo from '@/components/UserInfo.vue';
import { useAuth } from '@/composables/useAuth';

const { logout, isAuthenticated } = useAuth();

</script>

<template>
    <DropdownMenuLabel class="p-0 font-normal">
        <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
            <UserInfo :show-email="true" />
        </div>
    </DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem :as-child="true">
        <button
            v-if="isAuthenticated()"
            class="block w-full cursor-pointer"
            @click="logout"
            as="button"
            data-test="logout-button"
        >
            <LogOut class="mr-2 h-4 w-4" />
            Выйти
        </button>
        <button
            v-else
            class="block w-full cursor-pointer"
            @click="router.visit('/admin/products')"
        >
            <LogInIcon class="mr-2 h-4 w-4" />
            Войти
        </button>
    </DropdownMenuItem>
</template>
