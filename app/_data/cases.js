// One list for every edit on the site. The home page, the Work page and the
// video viewer all read from here.
//
// TODO(Charan): the titles below describe what each clip shows. Replace them
// with real project names, and fill in client, goal and result. Leave a field
// as null until there is a real answer; the site then shows "Details coming
// soon" instead of making anything up.
export const cases = [
  {
    id: 'talking-head-captions',
    source: '/videos/Video2.mp4',
    poster: '/posters/video2.jpg',
    title: 'Talking-head Reel with word-by-word captions',
    category: 'Reels',
    featured: true,
    client: null,
    goal: null,
    work: ['Cut', 'Captions', 'Sound'],
    result: null,
  },
  {
    id: 'travel-map-explainer',
    source: '/videos/Video5.mp4',
    poster: '/posters/video5.jpg',
    title: 'Travel explainer with illustrated map graphics',
    category: 'Motion',
    featured: true,
    client: null,
    goal: null,
    work: ['Cut', 'Motion graphics', 'Sound'],
    result: null,
  },
  {
    id: 'split-screen-creator',
    source: '/videos/Video4.mp4',
    poster: '/posters/video4.jpg',
    title: 'Split-screen creator edit',
    category: 'Ads',
    featured: true,
    client: null,
    goal: null,
    work: ['Cut', 'Layout', 'Captions'],
    result: null,
  },
  {
    id: 'b-roll-story',
    source: '/videos/Video1.mp4',
    poster: '/posters/video1.jpg',
    title: 'B-roll story with kinetic captions',
    category: 'Reels',
    featured: false,
    client: null,
    goal: null,
    work: ['Cut', 'Captions', 'Sound'],
    result: null,
  },
  {
    id: 'classroom-short',
    source: '/videos/Video3.mp4',
    poster: '/posters/video3.jpg',
    title: 'Classroom talking-head Short',
    category: 'Shorts',
    featured: false,
    client: null,
    goal: null,
    work: ['Cut', 'Captions'],
    result: null,
  },
];

export const caseCategories = ['All', 'Reels', 'Shorts', 'Ads', 'Motion'];

export const whatsappNumber = '918790792645';

/** @param {string} text */
export function whatsappLink(text) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}
