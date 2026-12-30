'use client';

import { Play } from 'lucide-react';

import { cn } from '@/utils';

import { LazyVideo } from './lazy-video';

/**
 * @param {Object} props
 * @param {{ source: string; poster?: string; title: string; category: string; work?: string[] }} props.item
 * @param {() => void} props.onSelect
 * @param {'dark' | 'light'} [props.tone]
 * @param {string} [props.className]
 */
export function CaseCard({ item, onSelect, tone = 'dark', className }) {
  const dark = tone === 'dark';

  return (
    <button
      type='button'
      onClick={onSelect}
      className={cn(
        'group flex w-full flex-col gap-4 text-left focus:outline-none',
        className,
      )}
    >
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-[1.75rem] border shadow-xl transition-transform duration-500 group-hover:-translate-y-1 group-focus-visible:ring-2 group-focus-visible:ring-primary',
          dark ? 'border-white/10 bg-neutral-900' : 'border-black/10 bg-neutral-200',
        )}
        style={{ aspectRatio: '9 / 16' }}
      >
        <LazyVideo source={item.source} poster={item.poster} />

        <div className='absolute inset-x-0 top-0 flex justify-between p-4'>
          <span className='rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur'>
            {item.category}
          </span>
        </div>

        <div className='absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/30'>
          <span className='flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black opacity-90 shadow-2xl transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100'>
            <Play size={16} className='fill-black' /> Watch with sound
          </span>
        </div>
      </div>

      <div className='space-y-2 px-1'>
        <h3 className={cn('text-lg font-medium leading-snug', dark ? 'text-white' : 'text-foreground')}>
          {item.title}
        </h3>
        {item.work?.length ? (
          <p className={cn('text-sm', dark ? 'text-neutral-400' : 'text-muted-foreground')}>
            {item.work.join(' · ')}
          </p>
        ) : null}
      </div>
    </button>
  );
}
