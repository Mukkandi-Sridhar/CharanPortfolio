// TODO(Charan): add the real profile links below.
// A link with an empty href is hidden, so the site never sends visitors
// to the plain Instagram or YouTube home page.
const allSocialMedias = [
  {
    href: '', // e.g. https://www.instagram.com/<charan-handle>/
    title: 'Instagram',
  },
  {
    href: '', // e.g. https://www.youtube.com/@<charan-channel>
    title: 'YouTube',
  },
  {
    href: 'https://wa.me/918790792645',
    title: 'WhatsApp',
  },
];

export const socialMedias = allSocialMedias.filter(({ href }) => href);
