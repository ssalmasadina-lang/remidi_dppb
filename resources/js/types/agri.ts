export type Role = 'admin' | 'petani';

export type AgriPageProps = {
    agri: { role: Role | null };
    flash: { success?: string | null; error?: string | null };
    auth: { user: { id: number; name: string; email: string } | null };
    [key: string]: unknown;
};
