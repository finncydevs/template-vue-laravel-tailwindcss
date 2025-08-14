<script setup>
import { Head } from '@inertiajs/vue3';

// Menerima props yang kita kirim dari route di Laravel
defineProps({
    pageTitle: String,
    pageContent: String,
});

</script>

<template>
    <Head :title="pageTitle" />

    <div class="bg-white dark:bg-apple-gray-100">
        <div class="container mx-auto px-6 py-24 text-center">

            <h1 class="text-5xl md:text-7xl font-bold text-red-400 tracking-tight leading-tight">
               hello World
            </h1>

            <p class="max-w-3xl mx-auto mt-6 text-xl text-apple-gray-700 leading-relaxed">
                {{ pageContent }}
            </p>

            <div class="mt-12">
                <a href="#" class="bg-apple-blue text-white font-semibold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
                    Get Started
                </a>
            </div>

        </div>
    </div>
</template>
