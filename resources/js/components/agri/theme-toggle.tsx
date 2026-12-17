import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

// Memakai kunci "appearance" yang sama dengan starter kit agar pilihan tema konsisten di semua halaman.
export default function ThemeToggle() {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        setDark(document.documentElement.classList.contains('dark'));
    }, []);

    const toggle = () => {
        const next = !dark;
        document.documentElement.classList.toggle('dark', next);
        document.documentElement.style.colorScheme = next ? 'dark' : 'light';
        try {
            localStorage.setItem('appearance', next ? 'dark' : 'light');
            document.cookie = `appearance=${next ? 'dark' : 'light'};path=/;max-age=31536000;SameSite=Lax`;
        } catch {
            /* penyimpanan dinonaktifkan: tema tetap berubah untuk sesi ini */
        }
        setDark(next);
    };

    return (
        <button
            type="button"
            onClick={toggle}
            className="grid h-10 w-10 place-items-center rounded-lg border border-white/20 hover:bg-white/10"
            aria-label={dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            title={dark ? 'Mode terang' : 'Mode gelap'}
        >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    );
}
