'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/utils';

/**
 * A muted, looping clip that only loads and plays while it is on screen.
 * The poster shows until then, so a page full of videos stays light.
 *
 * @param {Object} props
 * @param {string} props.source
 * @param {string} [props.poster]
 * @param {string} [props.className]
 * @param {boolean} [props.eager] load straight away (for the first screen)
 */
export function LazyVideo({ source, poster, className, eager = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (typeof IntersectionObserver === 'undefined') {
      if (!reduceMotion) video.play().catch(() => {});
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = source;
          if (!reduceMotion) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '200px 0px' },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [source]);

  return (
    <video
      ref={ref}
      src={eager ? source : undefined}
      poster={poster}
      className={cn('pointer-events-none h-full w-full object-cover', className)}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'none'}
    />
  );
}
