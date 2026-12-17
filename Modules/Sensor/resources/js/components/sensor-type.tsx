import { CloudRain, Droplets, FlaskConical, Radio, Thermometer } from 'lucide-react';

const peta: Record<string, { icon: typeof Radio; satuan: string }> = {
    'Kelembapan Tanah': { icon: Droplets, satuan: '%' },
    Suhu: { icon: Thermometer, satuan: '°C' },
    pH: { icon: FlaskConical, satuan: 'pH' },
    'Curah Hujan': { icon: CloudRain, satuan: 'mm' },
};

export function satuan(jenis: string): string {
    return peta[jenis]?.satuan ?? '';
}

export default function SensorTypeBadge({ jenis }: { jenis: string }) {
    const Icon = peta[jenis]?.icon ?? Radio;
    return (
        <span className="ag-badge">
            <Icon size={14} />
            {jenis}
        </span>
    );
}
