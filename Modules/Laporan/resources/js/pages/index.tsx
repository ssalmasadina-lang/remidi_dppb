import { usePage } from '@inertiajs/react';
import { ClipboardList, Loader2, Paperclip, Pencil, Send, Trash2, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import ConfirmDialog from '@/components/agri/confirm-dialog';
import Notice from '@/components/agri/notice';
import AgriLayout from '@/layouts/agri-layout';
import type { AgriPageProps } from '@/types/agri';
import { request, type ApiError } from '../lib/request';

type SensorOpt = { id: number; nama_sensor: string; jenis_sensor: string };
type Laporan = {
    id: number;
    user_id: number;
    sensor_id: number;
    sensor: string | null;
    jenis: string | null;
    pelapor: string | null;
    deskripsi_laporan: string;
    nama_file: string | null;
    url_bukti: string | null;
    dibuat: string;
    can_edit: boolean;
    can_delete: boolean;
};
type Errors = Record<string, string[]>;
type Pesan = { teks: string; jenis: 'success' | 'error' } | null;

const MAKS_BYTE = 2 * 1024 * 1024;
const TIPE_OK = ['image/jpeg', 'image/png', 'application/pdf'];

export default function Index({ sensors }: { sensors: SensorOpt[] }) {
    const { props } = usePage<AgriPageProps>();
    const isAdmin = props.agri?.role === 'admin';

    const [items, setItems] = useState<Laporan[]>([]);
    const [loading, setLoading] = useState(true);
    const [pesan, setPesan] = useState<Pesan>(null);

    const [sensorId, setSensorId] = useState('');
    const [deskripsi, setDeskripsi] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [editing, setEditing] = useState<Laporan | null>(null);
    const [errors, setErrors] = useState<Errors>({});
    const [saving, setSaving] = useState(false);

    const [target, setTarget] = useState<Laporan | null>(null);
    const [deleting, setDeleting] = useState(false);

    const fileRef = useRef<HTMLInputElement>(null);
    const formRef = useRef<HTMLFormElement>(null);

    // TAMPIL: ambil data laporan lewat AJAX (fetch) tanpa refresh halaman.
    const muat = useCallback(async () => {
        setLoading(true);
        try {
            const res = await request<{ data: Laporan[] }>('/laporan/data');
            setItems(res.data);
        } catch {
            setPesan({ teks: 'Data laporan gagal dimuat. Muat ulang halaman atau coba lagi.', jenis: 'error' });
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        muat();
    }, [muat]);

    const reset = () => {
        setEditing(null);
        setSensorId('');
        setDeskripsi('');
        setFile(null);
        setErrors({});
        if (fileRef.current) fileRef.current.value = '';
    };

    const pilihFile = (f: File | null) => {
        setFile(null);
        setErrors((e) => ({ ...e, file_bukti: [] }));
        if (!f) return;
        if (!TIPE_OK.includes(f.type)) return setErrors((e) => ({ ...e, file_bukti: ['File bukti harus berformat JPG, PNG, atau PDF.'] }));
        if (f.size > MAKS_BYTE) return setErrors((e) => ({ ...e, file_bukti: ['Ukuran file bukti maksimal 2 MB.'] }));
        setFile(f);
    };

    // TAMBAH & UBAH: kirim FormData (teks + file) lewat fetch.
    const kirim = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setErrors({});
        setPesan(null);

        const fd = new FormData();
        fd.append('sensor_id', sensorId);
        fd.append('deskripsi_laporan', deskripsi);
        if (file) fd.append('file_bukti', file);

        try {
            let res: { message: string; data: Laporan };
            if (editing) {
                fd.append('_method', 'PUT'); // method spoofing: PHP tidak membaca multipart pada PUT
                res = await request(`/laporan/${editing.id}`, { method: 'POST', body: fd });
                setItems((list) => list.map((l) => (l.id === res.data.id ? res.data : l)));
            } else {
                res = await request('/laporan', { method: 'POST', body: fd });
                setItems((list) => [res.data, ...list]);
            }
            setPesan({ teks: res.message, jenis: 'success' });
            reset();
        } catch (err) {
            const apiErr = err as ApiError;
            if (apiErr.status === 422 && apiErr.errors) setErrors(apiErr.errors);
            else setPesan({ teks: apiErr.message || 'Laporan gagal disimpan. Coba lagi.', jenis: 'error' });
        } finally {
            setSaving(false);
        }
    };

    const mulaiEdit = (l: Laporan) => {
        setEditing(l);
        setSensorId(String(l.sensor_id));
        setDeskripsi(l.deskripsi_laporan);
        setFile(null);
        setErrors({});
        if (fileRef.current) fileRef.current.value = '';
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // HAPUS
    const hapus = async () => {
        if (!target) return;
        setDeleting(true);
        try {
            const res = await request<{ message: string }>(`/laporan/${target.id}`, { method: 'DELETE' });
            setItems((list) => list.filter((l) => l.id !== target.id));
            if (editing?.id === target.id) reset();
            setPesan({ teks: res.message, jenis: 'success' });
        } catch (err) {
            setPesan({ teks: (err as ApiError).message || 'Laporan gagal dihapus.', jenis: 'error' });
        } finally {
            setDeleting(false);
            setTarget(null);
        }
    };

    const err = (k: string) => errors[k]?.[0];

    return (
        <AgriLayout title="Laporan">
            <div>
                <h2 className="ag-display text-3xl font-extrabold">{isAdmin ? 'Semua laporan sensor' : 'Laporan kondisi sensor'}</h2>
                <p className="ag-muted mt-1">
                    {isAdmin ? 'Pantau laporan dari seluruh petani. Anda dapat melihat dan menghapus laporan.' : 'Laporkan sensor yang rusak atau pembacaannya tidak normal, lengkap dengan foto atau dokumen bukti.'}
                </p>
            </div>

            {pesan && <div className="mt-5"><Notice message={pesan.teks} variant={pesan.jenis} onClose={() => setPesan(null)} /></div>}

            <div className={`mt-6 grid gap-6 ${isAdmin ? '' : 'lg:grid-cols-5'}`}>
                {!isAdmin && (
                    <form ref={formRef} onSubmit={kirim} noValidate className="ag-card ag-card-pad space-y-5 self-start lg:col-span-2 lg:sticky lg:top-6">
                        <div className="flex items-center justify-between">
                            <h3 className="ag-display text-lg font-bold">{editing ? 'Ubah laporan' : 'Laporan baru'}</h3>
                            {editing && (
                                <button type="button" className="ag-btn ag-btn-sm" onClick={reset}><X size={14} /> Batal ubah</button>
                            )}
                        </div>

                        <div>
                            <label htmlFor="sensor_id" className="ag-label">Sensor</label>
                            <select id="sensor_id" className="ag-input" value={sensorId} onChange={(e) => setSensorId(e.target.value)} aria-invalid={!!err('sensor_id')}>
                                <option value="">Pilih sensor</option>
                                {sensors.map((s) => <option key={s.id} value={s.id}>{s.nama_sensor} ({s.jenis_sensor})</option>)}
                            </select>
                            {err('sensor_id') && <p className="ag-error">{err('sensor_id')}</p>}
                        </div>

                        <div>
                            <label htmlFor="deskripsi_laporan" className="ag-label">Kondisi sensor</label>
                            <textarea id="deskripsi_laporan" rows={4} className="ag-input" value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)}
                                placeholder="Ceritakan apa yang terjadi pada sensor…" aria-invalid={!!err('deskripsi_laporan')} />
                            {err('deskripsi_laporan') && <p className="ag-error">{err('deskripsi_laporan')}</p>}
                        </div>

                        <div>
                            <label htmlFor="file_bukti" className="ag-label">File bukti (opsional)</label>
                            <input ref={fileRef} id="file_bukti" type="file" accept=".jpg,.jpeg,.png,.pdf" className="ag-input"
                                onChange={(e) => pilihFile(e.target.files?.[0] ?? null)} aria-invalid={!!err('file_bukti')} />
                            {err('file_bukti') ? <p className="ag-error">{err('file_bukti')}</p> : (
                                <p className="ag-hint">
                                    JPG, PNG, atau PDF, maksimal 2 MB.
                                    {editing?.nama_file && !file && ` File saat ini: ${editing.nama_file}. Kosongkan jika tidak ingin menggantinya.`}
                                </p>
                            )}
                        </div>

                        <button type="submit" className="ag-btn ag-btn-primary w-full" disabled={saving}>
                            {saving ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                            {saving ? 'Mengirim…' : editing ? 'Simpan perubahan' : 'Kirim laporan'}
                        </button>
                    </form>
                )}

                <section className={isAdmin ? '' : 'lg:col-span-3'} aria-live="polite" aria-busy={loading}>
                    {loading ? (
                        <div className="ag-card flex items-center justify-center gap-3 px-6 py-14">
                            <Loader2 className="animate-spin" size={20} /> <span className="ag-muted">Memuat laporan…</span>
                        </div>
                    ) : items.length === 0 ? (
                        <div className="ag-card grid place-items-center gap-2 px-6 py-14 text-center">
                            <ClipboardList size={32} className="ag-muted" />
                            <p className="font-semibold">Belum ada laporan</p>
                            <p className="ag-muted text-sm">{isAdmin ? 'Laporan dari petani akan muncul di sini.' : 'Isi formulir di samping untuk mengirim laporan pertama Anda.'}</p>
                        </div>
                    ) : (
                        <ul className="space-y-4">
                            {items.map((l) => (
                                <li key={l.id} className="ag-card ag-card-pad" style={editing?.id === l.id ? { borderColor: 'var(--ag-water)' } : undefined}>
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <div>
                                            <p className="font-semibold">{l.sensor ?? 'Sensor sudah dihapus'}</p>
                                            <p className="ag-muted text-xs">{l.jenis}{isAdmin && l.pelapor ? ` · dilaporkan ${l.pelapor}` : ''} · {l.dibuat}</p>
                                        </div>
                                    </div>
                                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed">{l.deskripsi_laporan}</p>
                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                        {l.url_bukti ? (
                                            <a href={l.url_bukti} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: 'var(--ag-water)' }}>
                                                <Paperclip size={15} /> Lihat Bukti{l.nama_file ? ` (${l.nama_file})` : ''}
                                            </a>
                                        ) : <span className="ag-muted text-sm">Tanpa bukti</span>}
                                        <div className="flex gap-2">
                                            {l.can_edit && <button type="button" className="ag-btn ag-btn-sm" onClick={() => mulaiEdit(l)}><Pencil size={14} /> Ubah</button>}
                                            {l.can_delete && (
                                                <button type="button" className="ag-btn ag-btn-sm" style={{ color: 'var(--ag-danger)' }} onClick={() => setTarget(l)}><Trash2 size={14} /> Hapus</button>
                                            )}
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>

            <ConfirmDialog
                open={!!target}
                title="Hapus laporan ini?"
                description="Laporan dan file bukti yang dilampirkan akan dihapus permanen."
                loading={deleting}
                onConfirm={hapus}
                onCancel={() => setTarget(null)}
            />
        </AgriLayout>
    );
}
