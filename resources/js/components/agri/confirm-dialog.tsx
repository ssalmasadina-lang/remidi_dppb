import { Loader2 } from 'lucide-react';
import { useEffect, useRef } from 'react';

type Props = {
    open: boolean;
    title: string;
    description: string;
    confirmLabel?: string;
    loading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
};

export default function ConfirmDialog({ open, title, description, confirmLabel = 'Hapus', loading = false, onConfirm, onCancel }: Props) {
    const cancelRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;
        cancelRef.current?.focus();
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !loading && onCancel();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, loading, onCancel]);

    if (!open) return null;

    return (
        <div className="ag-overlay" onClick={() => !loading && onCancel()}>
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="dlg-title"
                aria-describedby="dlg-desc"
                className="ag-card ag-card-pad w-full max-w-md"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 id="dlg-title" className="ag-display text-xl font-bold">{title}</h2>
                <p id="dlg-desc" className="ag-muted mt-2 text-sm leading-relaxed">{description}</p>
                <div className="mt-6 flex justify-end gap-2">
                    <button ref={cancelRef} type="button" className="ag-btn" onClick={onCancel} disabled={loading}>Batal</button>
                    <button type="button" className="ag-btn ag-btn-danger" onClick={onConfirm} disabled={loading}>
                        {loading && <Loader2 size={16} className="animate-spin" />}
                        {loading ? 'Menghapus…' : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
