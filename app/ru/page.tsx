import { Metadata } from 'next';
import React from 'react';
import HomepageClient from '@/components/sections/HomepageClient';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata: Metadata = {
  title: "Vedro Nebo | Промышленные Альпинисты и Высотные Работы Белград",
  description: "Профессиональный промышленный альпинизм и веревочный доступ в Белграде и Сербии. Герметизация швов, ремонт крыш, мытье фасадов и кронирование деревьев без строительных лесов.",
  keywords: ["промышленный альпинизм белград", "высотные работы белград", "герметизация швов белград", "мойка окон на высоте", "ремонт кровли белград", "спил деревьев верхолазы"],
  alternates: {
    canonical: 'https://visinskiradovibeograd.rs/ru',
    languages: {
      'sr': 'https://visinskiradovibeograd.rs',
      'ru': 'https://visinskiradovibeograd.rs/ru',
    },
  }
};

export default function RuPage() {
  return (
    <LanguageProvider defaultLanguage="ru">
      <HomepageClient />
    </LanguageProvider>
  );
}
