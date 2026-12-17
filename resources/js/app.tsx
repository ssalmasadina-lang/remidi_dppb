import '../css/app.css';
import '../css/agrisense.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { initializeTheme } from './hooks/use-appearance';

const appName = import.meta.env.VITE_APP_NAME || 'AgriSense';

// Halaman utama aplikasi: resources/js/pages/**
const appPages = import.meta.glob('./pages/**/*.tsx');

// Halaman tiap modul HMVC: Modules/<Modul>/resources/js/pages/**
const modulePages = import.meta.glob('../../Modules/*/resources/js/pages/**/*.tsx');

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),

    // Nama halaman bergaya "Modul::halaman", contoh: Inertia::render('Sensor::index')
    // => Modules/Sensor/resources/js/pages/index.tsx
    resolve: (name) => {
        if (name.includes('::')) {
            const [modul, halaman] = name.split('::');
            const path = `../../Modules/${modul}/resources/js/pages/${halaman}.tsx`;
            const importer = modulePages[path];

            if (!importer) {
                throw new Error(`Halaman modul tidak ditemukan: ${path}`);
            }

            return importer();
        }

        return resolvePageComponent(`./pages/${name}.tsx`, appPages);
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },

    progress: { color: '#2c7a44' },
});

initializeTheme();
