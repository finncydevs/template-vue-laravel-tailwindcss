<template>
    <nav class="bg-apple-gray-900/80 backdrop-blur-lg sticky top-0 z-50 border-b border-white/10">
        <div class="container mx-auto px-4">
            <div class="flex items-center justify-between h-12">
                <Link href="/" class="text-white">
                    <svg class="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                        <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V201.84a210.85,210.85,0,0,1-122.77-39.25C32.13,122.3,4.16,55.62,2.86,0H171.42A162.28,162.28,0,0,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V201.84C282.33,141.77,282.33,141.77,282.33,141.77Z" transform="translate(0 0)"/>
                    </svg>
                </Link>

                <div class="hidden md:flex items-center space-x-6">
                    <Link v-for="link in navLinks" :key="link.name" :href="link.href" class="text-xs text-apple-gray-200 hover:text-white transition-colors">
                        {{ link.name }}
                    </Link>
                </div>

                <div class="flex items-center space-x-5">
                    <button class="text-apple-gray-200 hover:text-white transition-colors">
                        <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                        </svg>
                    </button>
                    <Link href="/cart" class="text-apple-gray-200 hover:text-white transition-colors">
                        <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
                        </svg>
                    </Link>
                    <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="md:hidden text-apple-gray-200 hover:text-white transition-colors">
                        <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

        <div v-if="isMobileMenuOpen" class="md:hidden bg-apple-gray-900 border-t border-white/10">
            <div class="px-4 pt-2 pb-4 space-y-3">
                <Link v-for="link in navLinks" :key="link.name" :href="link.href" class="block text-sm text-apple-gray-200 hover:text-white transition-colors">
                    {{ link.name }}
                </Link>
            </div>
        </div>
    </nav>
</template>

<script setup>
import { ref } from 'vue';
import { Link } from '@inertiajs/vue3';

const isMobileMenuOpen = ref(false);

const navLinks = [
    { name: 'Store', href: '/store' },
    { name: 'Mac', href: '/mac' },
    { name: 'iPad', href: '/ipad' },
    { name: 'iPhone', href: '/iphone' },
    { name: 'Watch', href: '/watch' },
    { name: 'AirPods', href: '/airpods' },
    { name: 'Support', href: '/support' },
];
</script>
