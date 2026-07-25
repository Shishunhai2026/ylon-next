import Link from 'next/link';

// Global 404 — rendered when the [locale] layout itself rejects a route,
// so it must provide its own <html> and <body>.
export default function GlobalNotFound() {
  return (
    <html lang="ru">
      <body>
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', fontWeight: 800 }}>404</div>
            <p style={{ marginBottom: '1.5rem' }}>Страница не найдена</p>
            <Link href="/">На главную</Link>
          </div>
        </div>
      </body>
    </html>
  );
}
