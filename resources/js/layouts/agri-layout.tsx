import { Head, Link, router, usePage } from '@inertiajs/react';
import { ClipboardList, LayoutDashboard, LogOut, Menu, Plus, Radio, Sprout, UserRound, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import FlashMessage from '@/components/agri/flash-message';
import ThemeToggle from '@/components/agri/theme-toggle';
import type { AgriPageProps } from '@/types/agri';

type Props = { title: string; children: ReactNode };

export default function AgriLayout({ title, children }: Props) {
    const { url, props } = usePage<AgriPageProps>();
    const role = props.agri?.role;
    const isAdmin = role === 'admin';
    const [open, setOpen] = useState(false);
    const [busy, setBusy] = useState(false);

    // Tanda loading saat Inertia memproses permintaan.
    useEffect(() => {
        const off1 = router.on('start', () => setBusy(true));
        const off2 = router.on('finish', () => setBusy(false));
        return () => {
            off1();
            off2();
        };
    }, []);

    useEffect(() => setOpen(false), [url]);

    const path = url.split('?')[0];
    const items = [
        { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, active: path === '/dashboard', show: true },
        { href: '/sensor', label: 'Sensor', icon: Radio, active: path.startsWith('/sensor') && path !== '/sensor/create', show: true },
        { href: '/sensor/create', label: 'Tambah Sensor', icon: Plus, active: path === '/sensor/create', show: isAdmin },
        { href: '/laporan', label: 'Laporan', icon: ClipboardList, active: path.startsWith('/laporan'), show: true },
        { href: '/settings/profile', label: 'Profile', icon: UserRound, active: path.startsWith('/settings'), show: true },
    ].filter((i) => i.show);

    return (
        <div className="ag-app flex min-h-screen flex-col">
            <Head title={title} />
            {busy && <div className="ag-loadbar" role="progressbar" aria-label="Memuat" />}

            <header className="ag-header">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
                    <Link href="/dashboard" className="flex min-w-0 items-center gap-3">
                        <span className="ag-mark"><Sprout size={22} /></span>
                        <h1 className="min-w-0 leading-tight">
                            <span className="ag-display text-xl font-extrabold">AgriSense</span>
                            <span className="hidden sm:inline"> – </span>
                            <span className="block text-xs opacity-80 sm:inline sm:text-base sm:opacity-100">Monitoring Sensor Pertanian Kabupaten Bandung</span>
                        </h1>
                    </Link>
                    <div className="flex flex-none items-center gap-2">
                        <span className="ag-badge hidden sm:inline-flex" style={{ background: 'var(--ag-sprout)', color: '#14281d' }}>
                            {isAdmin ? 'Admin' : 'Petani'}
                        </span>
                        <ThemeToggle />
                        <button
                            type="button"
                            className="grid h-10 w-10 place-items-center rounded-lg border border-white/20 hover:bg-white/10 md:hidden"
                            onClick={() => setOpen((v) => !v)}
                            aria-expanded={open}
                            aria-controls="menu-utama"
                            aria-label={open ? 'Tutup menu' : 'Buka menu'}
                        >
                            {open ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </header>

            <nav className="ag-nav" aria-label="Navigasi utama">
                <ul id="menu-utama" className={`mx-auto max-w-6xl px-2 md:flex md:flex-wrap md:items-center ${open ? 'block' : 'hidden md:flex'}`}>
                    {items.map((item) => (
                        <li key={item.href}>
                            <Link href={item.href} aria-current={item.active ? 'page' : undefined}>
                                <item.icon size={18} />
                                {item.label}
                            </Link>
                        </li>
                    ))}
                    <li className="md:ml-auto">
                        <Link href="/logout" method="post" as="button">
                            <LogOut size={18} />
                            Logout
                        </Link>
                    </li>
                </ul>
            </nav>

            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
                <FlashMessage />
                {children}
            </main>

            <footer className="ag-footer">
                <p>© 2025 AgriSense Bandung</p>
            </footer>
        </div>
    );
}
