import { ArrowUpRight, Clapperboard, Megaphone, Smartphone, Sparkles } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    title: 'Instagram Reels',
    text: 'Fast cuts, a hook in the first seconds and captions people can read on mute.',
    icon: Smartphone,
    filter: 'reels',
  },
  {
    title: 'YouTube Shorts',
    text: 'Vertical edits paced for watch time, with clean audio and on-screen text.',
    icon: Clapperboard,
    filter: 'shorts',
  },
  {
    title: 'Brand and social ads',
    text: 'Short ads that show the product early and end with a clear next step.',
    icon: Megaphone,
    filter: 'ads',
  },
  {
    title: 'Motion graphics',
    text: 'Animated titles, maps, callouts and transitions that explain things quickly.',
    icon: Sparkles,
    filter: 'motion',
  },
];

export function Services() {
  return (
    <section className='px-6 py-24 sm:px-12'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-12 max-w-2xl space-y-3'>
          <p className='text-sm text-muted-foreground'>What I edit</p>
          <h2 className='text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-none tracking-tight'>
            Short-form, from raw clips to ready to post
          </h2>
        </div>

        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {services.map(({ title, text, icon: Icon, filter }) => (
            <Link
              key={title}
              href={`/work#${filter}`}
              className='group flex min-h-[220px] flex-col justify-between rounded-3xl border border-border bg-muted/50 p-6 transition-colors hover:border-foreground/30 hover:bg-muted'
            >
              <div className='flex items-start justify-between'>
                <span className='flex h-11 w-11 items-center justify-center rounded-2xl bg-foreground text-background'>
                  <Icon size={20} />
                </span>
                <ArrowUpRight
                  size={20}
                  className='text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground'
                />
              </div>
              <div className='space-y-2'>
                <h3 className='text-xl font-medium'>{title}</h3>
                <p className='text-sm leading-relaxed text-muted-foreground'>{text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
