// TODO(Charan): add real turnaround times and how many revisions are
// included, once decided. No timings are shown until then.
const steps = [
  {
    title: 'Share your footage',
    text: 'Send the raw clips, a reference you like, and what the video should do.',
  },
  {
    title: 'First cut',
    text: 'I build the hook, pacing, captions and sound, and send a draft to review.',
  },
  {
    title: 'Revisions',
    text: 'You point out changes with timestamps and I tighten the edit.',
  },
  {
    title: 'Final files',
    text: 'You get export-ready files in 9:16, plus 1:1 or 16:9 if you need them.',
  },
];

export function Process() {
  return (
    <section className='bg-neutral-950 px-6 py-24 text-white sm:px-12'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-12 max-w-2xl space-y-3'>
          <p className='text-sm text-neutral-500'>How we work together</p>
          <h2 className='text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-none tracking-tight'>
            Four simple steps
          </h2>
        </div>

        <ol className='grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4'>
          {steps.map(({ title, text }, index) => (
            <li key={title} className='space-y-4 bg-neutral-950 p-7'>
              <span className='flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-sm text-neutral-300'>
                {index + 1}
              </span>
              <h3 className='text-xl font-medium'>{title}</h3>
              <p className='text-sm leading-relaxed text-neutral-400'>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
