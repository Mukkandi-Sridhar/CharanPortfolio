'use client';

import { useEffect, useState } from 'react';

import { CaseCard } from '@/components';
import { caseCategories, cases } from '@/data';
import { Contact, Navbar, Transition, WhatsappFloat } from '@/layout';

import { VideoModal } from '../../_layout/project/modal';

export default function Work() {
  const [activeTab, setActiveTab] = useState('All');
  const [selected, setSelected] = useState(null);

  // Open a filter straight from a link such as /work#reels
  useEffect(() => {
    const fromHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const match = caseCategories.find(category => category.toLowerCase() === hash);
      if (match) setActiveTab(match);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const filtered =
    activeTab === 'All' ? cases : cases.filter(item => item.category === activeTab);

  return (
    <Transition>
      <Navbar />
      <main className='min-h-screen bg-neutral-950 px-6 pb-24 pt-32 text-white sm:px-12'>
        <div className='mx-auto max-w-7xl space-y-12'>
          <div className='max-w-3xl space-y-5'>
            <p className='text-sm text-neutral-500'>Work</p>
            <h1 className='text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-tight'>
              Every edit, cut for the phone screen
            </h1>
            <p className='max-w-xl text-lg leading-relaxed text-neutral-400'>
              Reels, Shorts, ads and motion pieces. Tap any video to watch it
              with sound and see what went into it.
            </p>
          </div>

          <div className='-mx-6 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:flex-wrap sm:px-0'>
            {caseCategories.map(tab => {
              const count =
                tab === 'All' ? cases.length : cases.filter(item => item.category === tab).length;
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type='button'
                  onClick={() => setActiveTab(tab)}
                  className={`h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-white text-black'
                      : 'border border-white/15 text-neutral-300 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {tab === 'All' ? 'All edits' : tab}
                  <span className={active ? 'ml-2 text-neutral-500' : 'ml-2 text-neutral-600'}>{count}</span>
                </button>
              );
            })}
          </div>

          {filtered.length ? (
            <div className='grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-4'>
              {filtered.map(item => (
                <CaseCard key={item.id} item={item} onSelect={() => setSelected(item)} />
              ))}
            </div>
          ) : (
            <p className='text-neutral-500'>No edits in this category yet.</p>
          )}
        </div>
      </main>

      <VideoModal video={selected} onClose={() => setSelected(null)} />

      <Contact />
      <WhatsappFloat />
    </Transition>
  );
}
