'use client';

import { useEffect, useState } from 'react';

import { MessageCircle } from 'lucide-react';

import { whatsappLink } from '@/data';

// A WhatsApp button that appears on phones once the visitor scrolls past the
// first screen.
export function WhatsappFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappLink('Hi Charan! I saw your portfolio and would like to talk about a project.')}
      target='_blank'
      rel='noopener noreferrer'
      aria-label='Chat with Charan on WhatsApp'
      className={`fixed bottom-5 left-5 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-emerald-500 px-5 text-sm font-semibold text-black shadow-2xl transition-all duration-300 md:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <MessageCircle size={20} /> WhatsApp
    </a>
  );
}
