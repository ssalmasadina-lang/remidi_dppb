<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>403 – Akses Ditolak | AgriSense</title>
    <style>
        :root { --bg:#f4f7f2; --ink:#14281d; --muted:#5b6b61; --leaf:#2f7d46; --danger:#b8452f; --card:#fff; --line:#d9e2d8; }
        @media (prefers-color-scheme: dark) { :root { --bg:#0e1712; --ink:#e8f0e6; --muted:#9bb0a2; --leaf:#6fc287; --danger:#ef8a74; --card:#16231b; --line:#27382d; } }
        * { box-sizing: border-box; }
        body { margin:0; min-height:100vh; display:grid; place-items:center; padding:1.5rem; background:var(--bg); color:var(--ink); font-family: "Instrument Sans", system-ui, sans-serif; }
        main { max-width: 30rem; background:var(--card); border:1px solid var(--line); border-radius:1rem; padding:2.25rem; }
        .code { font-size:4.5rem; font-weight:700; line-height:1; color:var(--danger); margin:0 0 .5rem; }
        h1 { font-size:1.35rem; margin:0 0 .5rem; }
        p { color:var(--muted); line-height:1.6; margin:0 0 1.5rem; }
        a { display:inline-block; background:var(--leaf); color:#fff; text-decoration:none; padding:.65rem 1.1rem; border-radius:.6rem; font-weight:600; }
        a:focus-visible { outline:2px solid var(--danger); outline-offset:3px; }
    </style>
</head>
<body>
    <main role="alert">
        <p class="code">403</p>
        <h1>Akses ditolak</h1>
        <p>{{ $exception->getMessage() ?: 'Anda tidak memiliki hak akses ke halaman ini.' }} Halaman ini hanya untuk admin AgriSense.</p>
        <a href="{{ url('/dashboard') }}">Kembali ke dashboard</a>
    </main>
</body>
</html>
