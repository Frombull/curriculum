import { getLocale } from 'next-intl/server';
import './globals.css';

const themeInitScript = `(() => {
  try {
    const stored = localStorage.getItem('theme');
    const shouldDark = stored === 'dark';
    const root = document.documentElement;
    if (shouldDark) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
      root.style.backgroundColor = '#132626';
      root.style.color = '#e0e0e0';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
      root.style.backgroundColor = '#008080';
      root.style.color = '#000000';
    }
  } catch (_) {}
})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // lang já certo no HTML do servidor; na troca de idioma quem atualiza é o Providers
  const locale = await getLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#008080" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#132626" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/profile_picture.jpg" />
      </head>
      <body>{children}</body>
    </html>
  );
}
