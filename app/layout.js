import { Cairo } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  variable: '--font-cairo-var',
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700', '900'],
  display: 'swap',
});

export const metadata = {
  title: 'منصور للاستثمار القابضة',
  description: 'منظومة استثمارية متكاملة',
  icons: {
    icon: '/assets/logos/mansour-logo.svg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-cairo bg-brand-black text-white antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
