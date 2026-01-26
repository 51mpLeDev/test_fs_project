<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/composables/useAuth';
import { useInitials } from '@/composables/useInitials';

type Props = {
    showEmail?: boolean;
};

withDefaults(defineProps<Props>(), {
    showEmail: false,
});

const { getInitials } = useInitials();

const { user, fetchUser, isAuthenticated } = useAuth();

const currentUser = computed(() => user.value);

onMounted(() => {
    if (isAuthenticated() && !user.value) {
        fetchUser();
    }
});

const showAvatar = computed(() => currentUser.value?.avatar && currentUser.value?.avatar !== '');
</script>

<template>
    <Avatar class="h-8 w-8 overflow-hidden rounded-lg">
        <AvatarImage v-if="showAvatar" :src="currentUser?.avatar!" :alt="currentUser?.name" />
        <AvatarFallback class="rounded-lg text-black dark:text-white">
            {{ getInitials(currentUser?.name) }}
        </AvatarFallback>
    </Avatar>

    <div class="grid flex-1 text-left text-sm leading-tight">
        <span class="truncate font-medium">{{ currentUser?.name }}</span>
        <span v-if="showEmail" class="truncate text-xs text-muted-foreground">{{
            currentUser?.email
        }}</span>
    </div>
</template>
