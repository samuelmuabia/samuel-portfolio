import type { Metadata, Viewport } from 'next';
import { getDictionary } from '@/lib/dictionaries';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import '../globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#020617',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang === 'de' ? 'de' : 'en';
  const dict = await getDictionary(locale);

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    authors: [{ name: 'Samuel Muabia Planet', url: 'https://github.com/samuelmuabia' }],
    creator: 'Samuel Muabia Planet',
    alternates: {
      languages: {
        en: '/en',
        de: '/de',
      },
    },
    openGraph: {
      type: 'profile',
      locale: locale === 'de' ? 'de_DE' : 'en_US',
      alternateLocale: locale === 'de' ? ['en_US'] : ['de_DE'],
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: 'Samuel Muabia Planet',
      images: [
        {
          url: '/profile.jpg',
          alt: 'Samuel Muabia Planet',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
      images: ['/profile.jpg'],
    },
    icons: {
      icon: '/favicon.png',
      apple: '/favicon.png',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang === 'de' ? 'de' : 'en';
  const dict = await getDictionary(locale);

  return (
    <html lang={locale}>
      <body>
        <Navbar dict={dict} />
        <main>{children}</main>
        <Footer dict={dict} />
      </body>
    </html>
  );
}
