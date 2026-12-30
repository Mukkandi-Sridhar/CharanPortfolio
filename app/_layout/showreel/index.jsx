'use client';

import { useState } from 'react';

import { motion } from 'framer-motion';
import { MessageCircle, Play, Volume2 } from 'lucide-react';
import Link from 'next/link';

import { LazyVideo } from '@/components';
import { cases, whatsappLink } from '@/data';

import { VideoModal } from '../project/modal';

// TODO(Charan): swap these three clips for a real 20 to 30 second showreel
// once it is cut. Until then the hero plays three of the featured edits.
const heroClips = cases.filter(item => item.featured).slice(0, 3);

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  enter: i => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 * i, ease: [0.33, 1, 0.68, 1] },
  }),
};

export function ShowreelHero() {
  const [selected, setSelected] = useState(null);
  const [main, left, right] = heroClips;

  return (
    <header className='relative overflow-hidden bg-neutral-950 text-white'>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 opacity-60'
        style={{
          background:
            'radial-gradient(60% 50% at 75% 40%, rgba(74,96,232,0.35), transparent 70%), radial-gradient(40% 40% at 15% 90%, rgba(255,122,26,0.18), transparent 70%)',
        }}
      />

      <div className='relative mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-16 pt-28 sm:px-12 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-24'>
        {/* Words */}
        <div className='order-2 space-y-7 lg:order-1'>
          <motion.p
            custom={0}
            variants={fadeUp}
            initial='initial'
            animate='enter'
            className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-neutral-300'
          >
            <span className='h-2 w-2 rounded-full bg-emerald-400' />
            Video editor for Reels, Shorts and ads
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial='initial'
            animate='enter'
            className='text-[clamp(2.6rem,7vw,5.6rem)] font-medium leading-[0.95] tracking-tight'
          >
            Kurni Charan
            <br />
            <span className='text-neutral-500'>Kumar</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial='initial'
            animate='enter'
            className='max-w-md text-lg leading-relaxed text-neutral-300'
          >
            I turn raw footage into short videos that hold attention: a strong
            hook in the first seconds, clean captions, and sound that lands.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial='initial'
            animate='enter'
            className='flex flex-wrap gap-3'
          >
            <Link
              href='#work'
              className='inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black transition-transform hover:scale-[1.03]'
            >
              <Play size={16} className='fill-black' /> Watch work
            </Link>
            <a
              href={whatsappLink('Hi Charan! I saw your portfolio and would like to talk about a project.')}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10'
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Phone frames */}
        <div className='relative order-1 flex h-[56svh] items-center justify-center lg:order-2 lg:h-[78vh]'>
          {left ? (
            <PhoneFrame
              item={left}
              className='absolute left-[2%] top-[14%] hidden w-[30%] -rotate-6 opacity-80 sm:block'
            />
          ) : null}
          {right ? (
            <PhoneFrame
              item={right}
              className='absolute right-[2%] top-[20%] hidden w-[30%] rotate-6 opacity-80 sm:block'
            />
          ) : null}
          {main ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
              className='relative z-10 h-full'
              style={{ aspectRatio: '9 / 16' }}
            >
              <PhoneFrame item={main} eager className='h-full w-full' />
              <button
                type='button'
                onClick={() => setSelected(main)}
                className='absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-black shadow-xl backdrop-blur transition-transform hover:scale-105'
              >
                <Volume2 size={14} /> Sound on
              </button>
            </motion.div>
          ) : null}
        </div>
      </div>

      <VideoModal video={selected} onClose={() => setSelected(null)} />
    </header>
  );
}

/** @param {{ item: { source: string; poster?: string }; className?: string; eager?: boolean }} props */
function PhoneFrame({ item, className = '', eager = false }) {
  return (
    <div
      className={`overflow-hidden rounded-[2rem] border-[6px] border-neutral-800 bg-neutral-900 shadow-[0_30px_80px_rgba(0,0,0,0.6)] ${className}`}
      style={{ aspectRatio: '9 / 16' }}
    >
      <LazyVideo source={item.source} poster={item.poster} eager={eager} />
    </div>
  );
}
