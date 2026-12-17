import AgriLayout from '@/layouts/agri-layout';
import SensorForm from '../components/sensor-form';

export default function Create({ jenisOptions }: { jenisOptions: string[] }) {
    return (
        <AgriLayout title="Tambah Sensor">
            <div className="mx-auto max-w-2xl">
                <h2 className="ag-display text-3xl font-extrabold">Tambah sensor</h2>
                <p className="ag-muted mb-6 mt-1">Daftarkan sensor baru agar bisa dipantau petani.</p>
                <div className="ag-card ag-card-pad">
                    <SensorForm jenisOptions={jenisOptions} />
                </div>
            </div>
        </AgriLayout>
    );
}
