import { Link, usePage } from '@inertiajs/react';
import { ClipboardList, Paperclip, Radio, Users } from 'lucide-react';
import AgriLayout from '@/layouts/agri-layout';
import type { AgriPageProps } from '@/types/agri';

type LaporanRingkas = {
    id: number;
    sensor: string | null;
    pelapor: string | null;
    deskripsi_laporan: string;
    url_bukti: string | null;
    dibuat: string;
};

type Props = {
    admin: {
        total_sensor: number;
        total_laporan: number;
        total_petani: number;
        per_jenis: { jenis_sensor: string; total: number }[];
        laporan_terbaru: LaporanRingkas[];
    } | null;
    petani: { total_sensor: number; laporan_saya: LaporanRingkas[] } | null;
};

export default function Dashboard({ admin, petani }: Props) {
    const { props } = usePage<AgriPageProps>();
    const role = props.agri?.role; // role dikirim lewat shared props (middleware ShareAgriProps)
    const nama = props.auth?.user?.name ?? '';

    return (
        <AgriLayout title="Dashboard">
            {role === 'admin' && admin ? <AdminDashboard data={admin} nama={nama} /> : null}
            {role !== 'admin' && petani ? <PetaniDashboard data={petani} nama={nama} /> : null}
        </AgriLayout>
    );
}

function AdminDashboard({ data, nama }: { data: NonNullable<Props['admin']>; nama: string }) {
    const maks = Math.max(1, ...data.per_jenis.map((j) => Number(j.total)));
    const stats = [
        { label: 'Sensor terpasang', nilai: data.total_sensor, icon: Radio },
        { label: 'Laporan masuk', nilai: data.total_laporan, icon: ClipboardList },
        { label: 'Petani terdaftar', nilai: data.total_petani, icon: Users },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="ag-display text-3xl font-extrabold">Dashboard admin</h2>
                <p className="ag-muted mt-1">Selamat datang, {nama}. Ini kondisi jaringan sensor hari ini.</p>
            </div>

            <dl className="ag-card grid divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0" style={{ borderColor: 'var(--ag-line)' }}>
                {stats.map((s) => (
                    <div key={s.label} className="flex items-center gap-4 p-5" style={{ borderColor: 'var(--ag-line)' }}>
                        <span className="grid h-12 w-12 flex-none place-items-center rounded-xl" style={{ background: 'var(--ag-soft)', color: 'var(--ag-leaf)' }}>
                            <s.icon size={22} />
                        </span>
                        <div>
                            <dt className="ag-muted text-sm">{s.label}</dt>
                            <dd className="ag-display text-3xl font-extrabold">{s.nilai}</dd>
                        </div>
                    </div>
                ))}
            </dl>

            <div className="grid gap-6 lg:grid-cols-5">
                <section className="ag-card ag-card-pad lg:col-span-2" aria-labelledby="per-jenis">
                    <h3 id="per-jenis" className="ag-display text-lg font-bold">Sensor per jenis</h3>
                    <ul className="mt-4 space-y-4">
                        {data.per_jenis.map((j) => (
                            <li key={j.jenis_sensor}>
                                <div className="mb-1 flex justify-between text-sm">
                                    <span>{j.jenis_sensor}</span>
                                    <span className="font-semibold">{j.total}</span>
                                </div>
                                <div className="h-2 rounded-full" style={{ background: 'var(--ag-soft)' }}>
                                    <div className="h-2 rounded-full" style={{ width: `${(Number(j.total) / maks) * 100}%`, background: 'var(--ag-leaf)' }} />
                                </div>
                            </li>
                        ))}
                        {data.per_jenis.length === 0 && <li className="ag-muted text-sm">Belum ada sensor. Tambahkan sensor pertama di menu Sensor.</li>}
                    </ul>
                </section>

                <section className="ag-card lg:col-span-3" aria-labelledby="terbaru">
                    <div className="flex items-center justify-between p-5 pb-3">
                        <h3 id="terbaru" className="ag-display text-lg font-bold">Laporan terbaru</h3>
                        <Link href="/laporan" className="text-sm font-semibold" style={{ color: 'var(--ag-leaf)' }}>Lihat semua</Link>
                    </div>
                    <ListLaporan items={data.laporan_terbaru} tampilPelapor kosong="Belum ada laporan dari petani." />
                </section>
            </div>
        </div>
    );
}

function PetaniDashboard({ data, nama }: { data: NonNullable<Props['petani']>; nama: string }) {
    return (
        <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="ag-display text-3xl font-extrabold">Halo, {nama}</h2>
                    <p className="ag-muted mt-1">
                        Ada {data.total_sensor} sensor yang bisa Anda pantau. Anda sudah mengirim {data.laporan_saya.length} laporan.
                    </p>
                </div>
                <Link href="/laporan" className="ag-btn ag-btn-primary">Kirim laporan sensor</Link>
            </div>

            <section className="ag-card" aria-labelledby="laporan-saya">
                <h3 id="laporan-saya" className="ag-display p-5 pb-3 text-lg font-bold">Laporan saya</h3>
                <ListLaporan items={data.laporan_saya} kosong="Anda belum mengirim laporan. Jika ada sensor rusak atau pembacaan tidak normal, kirim laporan dari menu Laporan." />
            </section>
        </div>
    );
}

function ListLaporan({ items, tampilPelapor = false, kosong }: { items: LaporanRingkas[]; tampilPelapor?: boolean; kosong: string }) {
    if (items.length === 0) return <p className="ag-muted px-5 pb-6 text-sm">{kosong}</p>;

    return (
        <ul>
            {items.map((l) => (
                <li key={l.id} className="border-t px-5 py-4" style={{ borderColor: 'var(--ag-line)' }}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold">{l.sensor ?? 'Sensor dihapus'}</p>
                        <span className="ag-muted text-xs">{l.dibuat}</span>
                    </div>
                    <p className="ag-muted mt-1 text-sm">{l.deskripsi_laporan}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                        {tampilPelapor && <span className="ag-badge">{l.pelapor}</span>}
                        {l.url_bukti && (
                            <a href={l.url_bukti} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold" style={{ color: 'var(--ag-water)' }}>
                                <Paperclip size={14} /> Lihat Bukti
                            </a>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
}
