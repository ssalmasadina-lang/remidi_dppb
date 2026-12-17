import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { AgriPageProps } from '@/types/agri';
import Notice from './notice';

// Menampilkan pesan berhasil/gagal dari session flash setelah tambah, ubah, dan hapus data.
export default function FlashMessage() {
    const { flash } = usePage<AgriPageProps>().props;
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        setHidden(false);
        const t = setTimeout(() => setHidden(true), 6000);
        return () => clearTimeout(t);
    }, [flash]);

    if (hidden) return null;
    if (flash?.success) return <Notice message={flash.success} onClose={() => setHidden(true)} />;
    if (flash?.error) return <Notice variant="error" message={flash.error} onClose={() => setHidden(true)} />;
    return null;
}
