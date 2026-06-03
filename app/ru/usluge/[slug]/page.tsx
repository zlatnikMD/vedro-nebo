import React from 'react';
import { notFound } from 'next/navigation';
import ServiceDetailClient from '@/components/sections/ServiceDetailClient';
import { Metadata } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import { RU_TRANSLATIONS } from '@/utils/translations';
import { SERVICES_DATA } from '@/app/usluge/[slug]/page';

export async function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const data = SERVICES_DATA[resolvedParams.slug];
  if (!data) {
    return {};
  }

  const translatedTitle = RU_TRANSLATIONS[data.title] || data.title;
  const translatedDesc = RU_TRANSLATIONS[data.problemDesc] || data.problemDesc;

  return {
    title: `${translatedTitle} | Vedro Nebo`,
    description: translatedDesc.substring(0, 155) + '...',
    alternates: {
      canonical: `https://visinskiradovibeograd.rs/ru/usluge/${resolvedParams.slug}`,
      languages: {
        'sr': `https://visinskiradovibeograd.rs/usluge/${resolvedParams.slug}`,
        'ru': `https://visinskiradovibeograd.rs/ru/usluge/${resolvedParams.slug}`,
      },
    },
    openGraph: {
      title: `${translatedTitle} | Vedro Nebo`,
      description: translatedDesc.substring(0, 155) + '...',
      url: `https://visinskiradovibeograd.rs/ru/usluge/${resolvedParams.slug}`,
    }
  };
}

export default async function RuServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const data = SERVICES_DATA[slug];

  if (!data) {
    notFound();
  }

  const translatedCategory = RU_TRANSLATIONS[data.category] || data.category;
  const translatedCity = RU_TRANSLATIONS[data.cityName] || data.cityName;
  const translatedDesc = RU_TRANSLATIONS[data.problemDesc] || data.problemDesc;

  return (
    <LanguageProvider defaultLanguage="ru">
      {/* Structural Schema Markup for the Service & Location in Russian */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            'name': `Vedro Nebo ${translatedCategory} ${translatedCity}`,
            'image': 'https://visinskiradovibeograd.rs/hero-meta.jpg',
            'telephone': '+381640028111',
            'email': 'info@visinskiradovibeograd.rs',
            'address': {
              '@type': 'PostalAddress',
              'addressLocality': translatedCity,
              'addressCountry': 'RS'
            },
            'description': translatedDesc.substring(0, 160),
            'areaServed': {
              '@type': 'AdministrativeArea',
              'name': translatedCity
            }
          })
        }}
      />

      {/* Structural Schema Markup for FAQ in Russian */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            'mainEntity': data.faqs.map(f => ({
              '@type': 'Question',
              'name': RU_TRANSLATIONS[f.q] || f.q,
              'acceptedAnswer': {
                '@type': 'Answer',
                'text': RU_TRANSLATIONS[f.a] || f.a
              }
            }))
          })
        }}
      />

      <ServiceDetailClient data={data} slug={slug} />
    </LanguageProvider>
  );
}
