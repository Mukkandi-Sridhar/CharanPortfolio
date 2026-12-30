'use client';

import { useState } from 'react';

import { ArrowLeft, ArrowRight, MapPin, Phone, Send } from 'lucide-react';

import { whatsappLink } from '@/data';
import { Contact, Navbar, Transition } from '@/layout';

// TODO(Charan): change these choices to match the work and prices you offer.
const videoTypes = ['Instagram Reels', 'YouTube Shorts', 'Brand or social ad', 'Motion graphics', 'Something else'];
const volumes = ['Just one video', '2 to 5 videos', '6 to 15 a month', 'More than 15 a month'];
const deadlines = ['This week', 'In 2 weeks', 'This month', 'No rush'];

const STEPS = ['What you need', 'How much', 'Timing and details'];

export default function ContactPage() {
  const [step, setStep] = useState(0);
  const [type, setType] = useState('');
  const [volume, setVolume] = useState('');
  const [deadline, setDeadline] = useState('');
  const [budget, setBudget] = useState('');
  const [note, setNote] = useState('');

  const canNext = (step === 0 && type) || (step === 1 && volume) || step === 2;

  const message = [
    'Hi Charan! I saw your portfolio and have a project.',
    type && `Type: ${type}`,
    volume && `How many: ${volume}`,
    deadline && `Needed by: ${deadline}`,
    budget.trim() && `Budget: ${budget.trim()}`,
    note.trim() && `Details: ${note.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = e => {
    e.preventDefault();
    window.open(whatsappLink(message), '_blank', 'noopener');
  };

  return (
    <Transition>
      <Navbar />
      <main className='min-h-screen bg-neutral-950 px-6 pb-24 pt-32 text-white sm:px-12'>
        <div className='mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr]'>
          <div className='space-y-6'>
            <p className='text-sm text-neutral-500'>Start a project</p>
            <h1 className='text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[0.95] tracking-tight'>
              Tell me what you need
            </h1>
            <p className='max-w-md text-lg leading-relaxed text-neutral-400'>
              Answer three quick questions. Your answers open in WhatsApp as a
              ready message, so you can send it in one tap.
            </p>

            <div className='space-y-3 pt-4 text-sm'>
              <a href='tel:+918790792645' className='flex items-center gap-3 text-neutral-300 hover:text-white'>
                <Phone size={16} /> +91 87907 92645
              </a>
              <p className='flex items-center gap-3 text-neutral-300'>
                <MapPin size={16} /> India, working with clients anywhere
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className='rounded-3xl border border-white/10 bg-neutral-900 p-6 sm:p-8'
          >
            <div className='mb-8 flex gap-2'>
              {STEPS.map((label, index) => (
                <div key={label} className='flex-1 space-y-2'>
                  <div
                    className={`h-1 rounded-full transition-colors ${index <= step ? 'bg-emerald-400' : 'bg-white/10'}`}
                  />
                  <p className={`text-xs ${index === step ? 'text-white' : 'text-neutral-500'}`}>{label}</p>
                </div>
              ))}
            </div>

            {step === 0 ? (
              <Choice label='What kind of video?' options={videoTypes} value={type} onChange={setType} />
            ) : null}

            {step === 1 ? (
              <Choice label='How many videos?' options={volumes} value={volume} onChange={setVolume} />
            ) : null}

            {step === 2 ? (
              <div className='space-y-6'>
                <Choice label='When do you need it?' options={deadlines} value={deadline} onChange={setDeadline} />
                <label className='block space-y-2'>
                  <span className='text-sm text-neutral-300'>Budget (optional)</span>
                  <input
                    id='brief-budget'
                    value={budget}
                    onChange={e => setBudget(e.target.value)}
                    placeholder='For example ₹5,000 for 5 Reels'
                    className='h-12 w-full rounded-xl border border-white/10 bg-neutral-950 px-4 text-base text-white placeholder:text-neutral-600 focus:border-emerald-400 focus:outline-none'
                  />
                </label>
                <label className='block space-y-2'>
                  <span className='text-sm text-neutral-300'>Anything else? (optional)</span>
                  <textarea
                    id='brief-note'
                    rows={3}
                    value={note}
                    onChange={e => setNote(e.target.value)}
                    placeholder='Your niche, a reference video, or a link to your page'
                    className='w-full resize-none rounded-xl border border-white/10 bg-neutral-950 px-4 py-3 text-base text-white placeholder:text-neutral-600 focus:border-emerald-400 focus:outline-none'
                  />
                </label>
              </div>
            ) : null}

            <div className='mt-8 flex items-center justify-between gap-3'>
              <button
                type='button'
                onClick={() => setStep(s => Math.max(0, s - 1))}
                className={`inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm text-neutral-300 hover:text-white ${step === 0 ? 'invisible' : ''}`}
              >
                <ArrowLeft size={16} /> Back
              </button>

              {step < 2 ? (
                <button
                  type='button'
                  disabled={!canNext}
                  onClick={() => setStep(s => s + 1)}
                  className='inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black transition-opacity disabled:opacity-30'
                >
                  Next <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  type='submit'
                  className='inline-flex h-12 items-center gap-2 rounded-full bg-emerald-500 px-6 text-sm font-semibold text-black hover:bg-emerald-400'
                >
                  <Send size={16} /> Open in WhatsApp
                </button>
              )}
            </div>
          </form>
        </div>
      </main>
      <Contact />
    </Transition>
  );
}

/** @param {{ label: string; options: string[]; value: string; onChange: (v: string) => void }} props */
function Choice({ label, options, value, onChange }) {
  return (
    <fieldset className='space-y-3'>
      <legend className='mb-3 text-lg font-medium'>{label}</legend>
      <div className='grid grid-cols-1 gap-2 sm:grid-cols-2'>
        {options.map(option => (
          <button
            key={option}
            type='button'
            onClick={() => onChange(option)}
            className={`min-h-[48px] rounded-xl border px-4 text-left text-sm transition-colors ${
              value === option
                ? 'border-emerald-400 bg-emerald-400/10 text-white'
                : 'border-white/10 text-neutral-300 hover:border-white/30'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
