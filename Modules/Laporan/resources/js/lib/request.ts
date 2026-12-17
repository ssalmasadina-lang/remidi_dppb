export type ApiError = { status: number; message?: string; errors?: Record<string, string[]> };

function xsrfToken(): string {
    const cookie = document.cookie.split('; ').find((row) => row.startsWith('XSRF-TOKEN='));
    return cookie ? decodeURIComponent(cookie.split('=')[1]) : '';
}

/**
 * Pembungkus fetch() untuk endpoint JSON Laravel.
 * - Accept: application/json agar validasi gagal dibalas 422 (JSON), bukan redirect.
 * - X-XSRF-TOKEN: token CSRF dibaca dari cookie XSRF-TOKEN.
 * - Content-Type tidak diisi manual saat memakai FormData (browser mengatur boundary-nya).
 */
export async function request<T>(url: string, init: RequestInit = {}): Promise<T> {
    const res = await fetch(url, {
        credentials: 'same-origin',
        ...init,
        headers: {
            Accept: 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            'X-XSRF-TOKEN': xsrfToken(),
            ...(init.headers ?? {}),
        },
    });

    const body = await res.json().catch(() => ({}));

    if (!res.ok) {
        throw { status: res.status, ...body } as ApiError;
    }

    return body as T;
}
