import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        // 👇 Añadido por seguridad: si tienes JS con clases Tailwind o componentes Vue/React
        './resources/js/**/*.js',
        './resources/js/**/*.vue',
        './resources/js/**/*.ts',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },

            // ============================================================
            // 🎨 PALETA DE MARCA — cambia SOLO estos 11 hex para recolorear
            //    toda la aplicación (sidebar, botones, badges, alerts, etc.)
            // ============================================================
            colors: {
                brand: {
                    50:  '#fff7ed',  // fondos suaves (hover de nav, badges)
                    100: '#ffedd5',  // bordes suaves, separadores
                    200: '#fed7aa',
                    300: '#fdba74',
                    400: '#fb923c',
                    500: '#f97316',
                    600: '#ea580c',  // ← PRIMARIO (botones, links activos)
                    700: '#c2410c',  // ← HOVER
                    800: '#9a3412',
                    900: '#7c2d12',
                    950: '#431407',
                },
            },
        },
    },

    plugins: [forms],
};