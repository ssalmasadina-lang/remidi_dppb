import AgriLayout from '@/layouts/agri-layout';
import SensorForm, { type SensorData } from '../components/sensor-form';

export default function Edit({ sensor, jenisOptions }: { sensor: SensorData; jenisOptions: string[] }) {
    return (
        <AgriLayout title="Edit Sensor">
            <div className="mx-auto max-w-2xl">
                <h2 className="ag-display text-3xl font-extrabold">Edit sensor</h2>
                <p className="ag-muted mb-6 mt-1">Ubah data {sensor.nama_sensor}.</p>
                <div className="ag-card ag-card-pad">
                    <SensorForm sensor={sensor} jenisOptions={jenisOptions} />
                </div>
            </div>
        </AgriLayout>
    );
}
