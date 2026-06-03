import { Metadata } from 'next';
import React from 'react';
import UslugePage from '@/app/usluge/page';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata: Metadata = {
  title: "Услуги Промышленного Альпинизма в Белграде | Vedro Nebo",
  description: "Каталог высотных работ без использования строительных лесов. Профессиональная герметизация межпанельных швов, гидроизоляция крыш, мойка окон на высоте, монтаж рекламы и спил опасных деревьев в Сербии.",
  keywords: ["высотные работы белград услуги", "герметизация швов услуги", "промышленный альпинизм белград каталог"],
  alternates: {
    canonical: 'https://visinskiradovibeograd.rs/ru/usluge',
    languages: {
      'sr': 'https://visinskiradovibeograd.rs/usluge',
      'ru': 'https://visinskiradovibeograd.rs/ru/usluge',
    },
  }
};

export default function RuUslugePage() {
  return (
    <LanguageProvider defaultLanguage="ru">
      <UslugePage />
    </LanguageProvider>
  );
}
