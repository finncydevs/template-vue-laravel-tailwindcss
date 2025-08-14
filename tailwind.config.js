// tailwind.config.js

import defaultTheme from "tailwindcss/defaultTheme";
import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
        "./storage/framework/views/*.php",
        "./resources/views/**/*.blade.php",
        "./resources/js/**/*.vue", // Ini yang paling penting
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ["Inter", ...defaultTheme.fontFamily.sans],
            },
            colors: {
                "apple-gray": {
                    100: "#f5f5f7",
                    200: "#e8e8ed",
                    300: "#d2d2d7",
                    500: "#86868b",
                    600: "#6e6e73",
                    700: "#424245",
                    800: "#333333",
                    900: "#1d1d1f", // Main text / black
                },
                "apple-blue": "#0071e3",
            },
        },
    },

    plugins: [forms],
};
