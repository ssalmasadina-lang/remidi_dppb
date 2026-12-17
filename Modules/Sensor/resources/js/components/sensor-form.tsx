import { Link, useForm } from '@inertiajs/react';
import { Loader2 } from 'lucide-react';
import type { FormEvent } from 'react';

export type SensorData = {
    id: number;
    nama_sensor: string;
    jenis_sensor: string;
    lokasi_lahan: string;
    deskripsi: string | null;
    ambang_batas: number | null;
};

type Props = { sensor?: SensorData; jenisOptions: string[] };

export default function SensorForm({ sensor, jenisOptions }: Props) {
    const form = useForm({
        nama_sensor: sensor?.nama_sensor ?? '',
        jenis_sensor: sensor?.jenis_sensor ?? '',
        lokasi_lahan: sensor?.lokasi_lahan ?? '',
        deskripsi: sensor?.deskripsi ?? '',
        ambang_batas: sensor?.ambang_batas?.toString() ?? '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (sensor) form.put(`/sensor/${sensor.id}`);
        else form.post('/sensor');
    };

    const err = form.errors;

    return (
        <form onSubmit={submit} className="space-y-5" noValidate>
            <div>
                <label htmlFor="nama_sensor" className="ag-label">Nama sensor</label>
                <input id="nama_sensor" className="ag-input" value={form.data.nama_sensor} onChange={(e) => form.setData('nama_sensor', e.target.value)}
                    placeholder="Contoh: Soil-03 Pangalengan" aria-invalid={!!err.nama_sensor} aria-describedby={err.nama_sensor ? 'e-nama' : undefined} />
                {err.nama_sensor && <p id="e-nama" className="ag-error">{err.nama_sensor}</p>}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label htmlFor="jenis_sensor" className="ag-label">Jenis sensor</label>
                    <select id="jenis_sensor" className="ag-input" value={form.data.jenis_sensor} onChange={(e) => form.setData('jenis_sensor', e.target.value)}
                        aria-invalid={!!err.jenis_sensor}>
                        <option value="">Pilih jenis sensor</option>
                        {jenisOptions.map((j) => <option key={j} value={j}>{j}</option>)}
                    </select>
                    {err.jenis_sensor && <p className="ag-error">{err.jenis_sensor}</p>}
                </div>
                <div>
                    <label htmlFor="ambang_batas" className="ag-label">Ambang batas (opsional)</label>
                    <input id="ambang_batas" type="number" inputMode="numeric" className="ag-input" value={form.data.ambang_batas}
                        onChange={(e) => form.setData('ambang_batas', e.target.value)} placeholder="Contoh: 35" aria-invalid={!!err.ambang_batas} />
                    {err.ambang_batas ? <p className="ag-error">{err.ambang_batas}</p> : <p className="ag-hint">Angka bulat. Satuan mengikuti jenis sensor.</p>}
                </div>
            </div>

            <div>
                <label htmlFor="lokasi_lahan" className="ag-label">Lokasi lahan</label>
                <input id="lokasi_lahan" className="ag-input" value={form.data.lokasi_lahan} onChange={(e) => form.setData('lokasi_lahan', e.target.value)}
                    placeholder="Contoh: Kebun teh Malabar, Pangalengan" aria-invalid={!!err.lokasi_lahan} />
                {err.lokasi_lahan && <p className="ag-error">{err.lokasi_lahan}</p>}
            </div>

            <div>
                <label htmlFor="deskripsi" className="ag-label">Deskripsi (opsional)</label>
                <textarea id="deskripsi" rows={4} className="ag-input" value={form.data.deskripsi} onChange={(e) => form.setData('deskripsi', e.target.value)}
                    aria-invalid={!!err.deskripsi} />
                {err.deskripsi && <p className="ag-error">{err.deskripsi}</p>}
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
                <Link href="/sensor" className="ag-btn">Batal</Link>
                <button type="submit" className="ag-btn ag-btn-primary" disabled={form.processing}>
                    {form.processing && <Loader2 size={16} className="animate-spin" />}
                    {form.processing ? 'Menyimpan…' : sensor ? 'Simpan perubahan' : 'Tambah sensor'}
                </button>
            </div>
        </form>
    );
}
