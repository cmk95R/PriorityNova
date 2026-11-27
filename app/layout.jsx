import './globals.css';

export const metadata = {
  title: 'Priority Nova | Planificación Financiera & Arquitectura Patrimonial',
  description: 'Evolución de Priority Group. Consultora en Planificación Financiera en Buenos Aires. Retiro, ahorro en moneda dura, protección familiar y seguros patrimoniales.',
  keywords: 'Priority Nova, Priority Group, planificación financiera, retiro, ahorro en dólares, jubilación privada, seguros patrimoniales, Zurich, SMG Life, CABA',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Manrope:wght@300;400;500;600;700;800&family=Newsreader:ital,opsz,wght@1,6..72,400;1,6..72,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF9F6] text-[#0F172A] antialiased">
        {children}
      </body>
    </html>
  );
}
