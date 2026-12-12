import { hasLocale } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Providers from '@/components/Providers';
import { SITE_URL } from '@/data/site';
import { routing } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';

  const title = isEn ? 'Marco Di Toro | Resume' : 'Marco Di Toro | Currículo';
  const description = isEn
    ? 'Full-Stack Developer, Software Engineering student and Telecommunications Technician.'
    : 'Técnico em Telecomunicações, Engenheiro de Software, desenvolvedor.';
  const ogDescription = isEn
    ? 'Professional resume of Marco Di Toro.'
    : 'Currículo profissional de Marco Di Toro.';

  const ogImage = `/og?lang=${isEn ? 'en' : 'pt'}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords:
      'Marco Di Toro, Engenheiro de Software, Software Engineer, Full-Stack Developer, TypeScript, React, Next.js, C#, Python, AWS, Inatel',
    authors: [{ name: 'Marco Di Toro' }],
    creator: 'Marco Di Toro',
    publisher: 'Marco Di Toro',
    robots: 'index, follow',
    openGraph: {
      type: 'website',
      locale: isEn ? 'en_US' : 'pt_BR',
      alternateLocale: isEn ? 'pt_BR' : 'en_US',
      url: `${SITE_URL}/${locale}`,
      title: 'Marco Di Toro',
      description: ogDescription,
      siteName: 'Marco Di Toro',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: 'Marco Di Toro',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Marco Di Toro',
      description: ogDescription,
      images: [ogImage],
    },
    alternates: {
      canonical: `${SITE_URL}/${locale}`,
      languages: {
        'pt-BR': `${SITE_URL}/pt`,
        'en-US': `${SITE_URL}/en`,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <Providers messages={messages} locale={locale}>
      <main role="main" id="main-content">
        {children}
      </main>
    </Providers>
  );
}
