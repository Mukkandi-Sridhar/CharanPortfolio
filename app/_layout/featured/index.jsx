'use client';

import { useState } from 'react';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { CaseCard } from '@/components';
import { cases } from '@/data';

import { VideoModal } from '../project/modal';

export function Featured() {
  const [selected, setSelected] = useState(null);
  const featured = cases.filter(item => item.featured);

  return (
    <section id='work' className='scroll-mt-10 bg-neutral-950 px-6 pb-24 pt-10 text-white sm:px-12'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-10 flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-10'>
          <div className='space-y-3'>
            <p className='text-sm text-neutral-500'>Selected work</p>
            <h2 className='text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-none tracking-tight'>
              Edits that stop the scroll
            </h2>
          </div>
          <Link
            href='/work'
            className='inline-flex items-center gap-1 text-sm font-medium text-neutral-300 underline-offset-4 hover:text-white hover:underline'
          >
            See all {cases.length} edits <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className='-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-8 sm:overflow-visible sm:px-0'>
          {featured.map(item => (
            <CaseCard
              key={item.id}
              item={item}
              onSelect={() => setSelected(item)}
              className='w-[72vw] shrink-0 snap-center sm:w-auto'
            />
          ))}
        </div>
      </div>

      <VideoModal video={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
