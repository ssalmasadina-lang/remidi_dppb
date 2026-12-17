import { CheckCircle2, TriangleAlert, X } from 'lucide-react';

type Props = {
    message: string;
    variant?: 'success' | 'error';
    onClose?: () => void;
};

export default function Notice({ message, variant = 'success', onClose }: Props) {
    const Icon = variant === 'success' ? CheckCircle2 : TriangleAlert;
    return (
        <div className={`ag-notice ${variant === 'error' ? 'ag-notice-error' : ''}`} role={variant === 'error' ? 'alert' : 'status'}>
            <Icon size={20} className="mt-0.5 flex-none" style={{ color: variant === 'error' ? 'var(--ag-danger)' : 'var(--ag-leaf)' }} />
            <p className="flex-1 text-sm font-medium">{message}</p>
            {onClose && (
                <button type="button" onClick={onClose} aria-label="Tutup pesan" className="ag-muted hover:opacity-70">
                    <X size={18} />
                </button>
            )}
        </div>
    );
}
