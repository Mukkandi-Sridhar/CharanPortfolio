import {
  Contact,
  Description,
  Featured,
  Navbar,
  Process,
  Project,
  Services,
  ShowreelHero,
  Transition,
  WhatsappFloat,
} from '@/layout';

/** @type {import('next').Metadata} */
export const metadata = {
  title: 'Home | Kurni Charan Kumar',
  description:
    'Passionate Video Editor focused on creating engaging short-form content, Instagram Reels, YouTube Shorts, with storytelling, motion graphics, and sound design.',
};

export default function Home() {
  return (
    <Transition>
      <Navbar />
      <ShowreelHero />
      <main>
        <Featured />
        <Description />
        <Services />
        <Process />
        <Project />
      </main>
      <Contact />
      <WhatsappFloat />
    </Transition>
  );
}
