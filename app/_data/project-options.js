// Only five real edits are in /public/videos right now. Each sliding row
// needs at least four cards to fill wide screens, so some edits repeat.
// TODO(Charan): add more finished edits to /public/videos and list them here.
export const projectOptions = {
  first: [
    { type: 'video', source: '/videos/Video1.mp4', title: 'Viral Reel Cut 01' },
    { type: 'video', source: '/videos/Video2.mp4', title: 'Instagram Reel 02' },
    { type: 'video', source: '/videos/Video3.mp4', title: 'YouTube Short 03' },
    { type: 'video', source: '/videos/Video4.mp4', title: 'Social Ad Motion 04' },
  ],
  second: [
    { type: 'video', source: '/videos/Video5.mp4', title: 'Short-Form Edit 05' },
    { type: 'video', source: '/videos/Video1.mp4', title: 'Viral Reel Cut 01' },
    { type: 'video', source: '/videos/Video2.mp4', title: 'Instagram Reel 02' },
    { type: 'video', source: '/videos/Video3.mp4', title: 'YouTube Short 03' },
  ],
};
