import { Link, router, usePage } from '@inertiajs/react';
import { Pencil, Plus, Radio, Search, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import ConfirmDialog from '@/components/agri/confirm-dialog';
import AgriLayout from '@/layouts/agri-layout';
import type { AgriPageProps } from '@/types/agri';
import SensorTypeBadge, { satuan } from '../components/sensor-type';
import type { SensorData } from '../components/sensor-form';

type Paginator = {
    data: SensorData[];
    from: number | null;
    to: number | null;
    total: number;
    links: { url: string | null; label: string; active: boolean }[];
};

export default function Index({ sensors, filters }: { sensors: Paginator; filters: { search: string } }) {
    const { props } = usePage<AgriPageProps>();
    const isAdmin = props.agri?.role === 'admin';

    const [search, setSearch] = useState(filters.search ?? '');
    const [target, setTarget] = useState<SensorData | null>(null);
    const [deleting, setDeleting] = useState(false);
    const awal = useRef(true);

    // Pencarian: kirim ke server setelah pengguna berhenti mengetik 350 ms.
    useEffect(() => {
        if (awal.current) {
            awal.current = false;
            return;
        }
        const t = setTimeout(() => {
            router.get('/sensor', search ? { search } : {}, { preserveState: true, replace: true });
        }, 350);
        return () => clearTimeout(t);
    }, [search]);

    const hapus = () => {
        if (!target) return;
        setDeleting(true);
        router.delete(`/sensor/${target.id}`, {
            preserveScroll: true,
            onFinish: () => {
                setDeleting(false);
                setTarget(null);
            },
        });
    };

    const nomor = sensors.links.filter((l) => /^\d+$/.test(l.label));

    return (
        <AgriLayout title="Sensor">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="ag-display text-3xl font-extrabold">Sensor pertanian</h2>
                    <p className="ag-muted mt-1">{isAdmin ? 'Kelola sensor yang terpasang di lahan.' : 'Daftar sensor yang terpasang di lahan pertanian.'}</p>
                </div>
                {isAdmin && (
                    <Link href="/sensor/create" className="ag-btn ag-btn-primary"><Plus size={18} /> Tambah sensor</Link>
                )}
            </div>

            <div className="relative mt-6 max-w-md">
                <label htmlFor="cari" className="sr-only">Cari sensor</label>
                <Search size={18} className="ag-muted pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
                <input id="cari" type="search" className="ag-input" style={{ paddingLeft: '2.4rem' }} placeholder="Cari nama, jenis, atau lokasi…"
                    value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>

            <div className="ag-card mt-5 overflow-hidden">
                {sensors.data.length === 0 ? (
                    <div className="grid place-items-center gap-2 px-6 py-14 text-center">
                        <Radio size={32} className="ag-muted" />
                        <p className="font-semibold">{search ? `Tidak ada sensor untuk “${search}”` : 'Belum ada sensor'}</p>
                        <p className="ag-muted text-sm">{search ? 'Coba kata kunci lain atau hapus pencarian.' : isAdmin ? 'Tambahkan sensor pertama untuk mulai memantau lahan.' : 'Admin belum mendaftarkan sensor.'}</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="ag-table">
                            <thead>
                                <tr>
                                    <th>Nama sensor</th><th>Jenis</th><th>Lokasi lahan</th><th>Ambang batas</th>
                                    {isAdmin && <th className="text-right">Aksi</th>}
                                </tr>
                            </thead>
                            <tbody>
                                {sensors.data.map((s) => (
                                    <tr key={s.id}>
                                        <td>
                                            <p className="font-semibold">{s.nama_sensor}</p>
                                            {s.deskripsi && <p className="ag-muted mt-0.5 max-w-xs text-sm">{s.deskripsi}</p>}
                                        </td>
                                        <td><SensorTypeBadge jenis={s.jenis_sensor} /></td>
                                        <td>{s.lokasi_lahan}</td>
                                        <td className="whitespace-nowrap">{s.ambang_batas === null ? <span className="ag-muted">–</span> : `${s.ambang_batas} ${satuan(s.jenis_sensor)}`}</td>
                                        {isAdmin && (
                                            <td>
                                                <div className="flex justify-end gap-2">
                                                    <Link href={`/sensor/${s.id}/edit`} className="ag-btn ag-btn-sm" aria-label={`Edit ${s.nama_sensor}`}><Pencil size={14} /> Edit</Link>
                                                    <button type="button" className="ag-btn ag-btn-sm" style={{ color: 'var(--ag-danger)' }} onClick={() => setTarget(s)} aria-label={`Hapus ${s.nama_sensor}`}>
                                                        <Trash2 size={14} /> Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {sensors.total > 0 && (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-sm" style={{ borderColor: 'var(--ag-line)' }}>
                        <p className="ag-muted">Menampilkan {sensors.from}–{sensors.to} dari {sensors.total} sensor</p>
                        {nomor.length > 1 && (
                            <nav aria-label="Halaman" className="flex flex-wrap gap-1">
                                {sensors.links.map((l, i) => {
                                    const label = /^\d+$/.test(l.label) ? l.label : i === 0 ? 'Sebelumnya' : 'Berikutnya';
                                    if (!l.url) return <span key={i} className="ag-btn ag-btn-sm" style={{ opacity: 0.4 }}>{label}</span>;
                                    return (
                                        <Link key={i} href={l.url} preserveScroll className={`ag-btn ag-btn-sm ${l.active ? 'ag-btn-primary' : ''}`} aria-current={l.active ? 'page' : undefined}>{label}</Link>
                                    );
                                })}
                            </nav>
                        )}
                    </div>
                )}
            </div>

            <ConfirmDialog
                open={!!target}
                title="Hapus sensor ini?"
                description={`Sensor “${target?.nama_sensor}” beserta laporan yang terkait akan dihapus permanen.`}
                loading={deleting}
                onConfirm={hapus}
                onCancel={() => setTarget(null)}
            />
        </AgriLayout>
    );
}
