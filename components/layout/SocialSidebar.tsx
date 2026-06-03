'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Check, Copy } from 'lucide-react';

// Custom inline SVG icons for social media platforms
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function SocialSidebar() {
  const { t } = useLanguage();
  const [currentUrl, setCurrentUrl] = useState('https://visinskiradovibeograd.rs');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const shareTitle = 'Vedro Nebo - Profesionalni Visinski Radovi i Industrijski Alpinizam Beograd';

  const shareLinks = [
    {
      name: 'Facebook',
      icon: FacebookIcon,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      tooltip: t('Podelite na Facebook-u'),
      color: 'hover:text-[#1877F2] hover:bg-[#1877F2]/10',
    },
    {
      name: 'Twitter',
      icon: TwitterIcon,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareTitle)}`,
      tooltip: t('Podelite na Twitter-u'),
      color: 'hover:text-[#1DA1F2] hover:bg-[#1DA1F2]/10',
    },
    {
      name: 'LinkedIn',
      icon: LinkedinIcon,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`,
      tooltip: t('Podelite na LinkedIn-u'),
      color: 'hover:text-[#0A66C2] hover:bg-[#0A66C2]/10',
    },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-45 hidden md:flex flex-col gap-3 p-2 rounded-2xl bg-white/20 dark:bg-zinc-950/20 backdrop-blur-md border border-zinc-300/40 dark:border-zinc-800/30 shadow-xl shadow-zinc-950/5">
      {shareLinks.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`group relative h-9 w-9 flex items-center justify-center rounded-xl transition-all duration-300 text-zinc-650 dark:text-zinc-400 ${link.color}`}
          aria-label={link.tooltip}
        >
          <link.icon className="w-4 h-4 transition-transform group-hover:scale-110" />
          
          {/* Discrete Tooltip */}
          <span className="absolute right-12 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 pointer-events-none px-3.5 py-1.5 rounded-lg bg-zinc-950 text-white text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shadow-lg shadow-black/10 border border-white/5">
            {link.tooltip}
          </span>
        </a>
      ))}

      {/* Instagram (Copy URL + Open Instagram helper) */}
      <button
        onClick={() => {
          handleCopyLink();
          window.open('https://www.instagram.com', '_blank');
        }}
        className="group relative h-9 w-9 flex items-center justify-center rounded-xl transition-all duration-300 text-zinc-650 dark:text-zinc-400 hover:text-[#E1306C] hover:bg-[#E1306C]/10 cursor-pointer"
        aria-label={t('Zaprati/Podeli na Instagramu')}
      >
        <InstagramIcon className="w-4 h-4 transition-transform group-hover:scale-110" />
        
        {/* Discrete Tooltip */}
        <span className="absolute right-12 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 pointer-events-none px-3.5 py-1.5 rounded-lg bg-zinc-950 text-white text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shadow-lg shadow-black/10 border border-white/5">
          {copied ? t('Kopirano! Otvaranje Instagrama...') : t('Kopirajte link i podelite na Instagramu')}
        </span>
      </button>

      {/* Copy link fallback button */}
      <button
        onClick={handleCopyLink}
        className="group relative h-9 w-9 flex items-center justify-center rounded-xl transition-all duration-300 text-zinc-650 dark:text-zinc-400 hover:text-primary hover:bg-primary/10 cursor-pointer border-t border-zinc-300/40 dark:border-zinc-800/30 pt-1 mt-1"
        aria-label={t('Kopiraj link')}
      >
        {copied ? (
          <Check className="w-4 h-4 text-green-500 transition-transform group-hover:scale-110" />
        ) : (
          <Copy className="w-4 h-4 transition-transform group-hover:scale-110" />
        )}
        
        {/* Discrete Tooltip */}
        <span className="absolute right-12 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 pointer-events-none px-3.5 py-1.5 rounded-lg bg-zinc-950 text-white text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shadow-lg shadow-black/10 border border-white/5">
          {copied ? t('Kopirano u privremenu memoriju!') : t('Kopirajte URL link')}
        </span>
      </button>
    </div>
  );
}
