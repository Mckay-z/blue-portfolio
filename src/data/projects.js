/**
 * ALL PROJECT CONTENT LIVES HERE.
 *
 * To add a project:
 *   1. Drop the image(s) into a folder inside /designs (for example designs/my-project/).
 *   2. Add one object to the `projects` array below.
 *   3. Run `npm run dev` or `npm run build`. Web-sized images are generated automatically.
 *
 * Fields
 *   title        Project name shown on the card and in the detail view.
 *   category     Must match an `id` in `categories` below.
 *   description  One line about the project.
 *   role         What you did on it.
 *   tools        List of tools used.
 *   folder       Folder inside /designs that holds the images.
 *   images       (optional) Files to show, in order. Leave it out to use every image in the folder.
 *                Each item is a file name, or { file, alt } if you want your own alt text.
 *   cover        (optional) File used on the grid card. Defaults to the first image.
 *   link         (optional) Live site URL. Shown as a button in the detail view.
 *
 * Anything that still says "TODO" is a placeholder waiting for your words.
 * Project names below are descriptive working titles, not client names.
 */

export const categories = [
  { id: 'flyers', label: 'Flyers & social posts' },
  { id: 'web', label: 'Web & UI' },
  { id: 'branding', label: 'Branding' },
  { id: 'fashion', label: 'Fashion designs' },
]

const TODO_DESC = 'TODO: add a one-line description.'
const TODO_ROLE = 'TODO: add your role.'
const TODO_TOOLS = ['TODO: add tools']

export const projects = [
  // ---------- WEB & UI ----------
  {
    title: 'Black in Rehab',
    category: 'web',
    description: 'Website for the Black in Rehab Foundation, a global community for rehabilitation professionals, covering events, retreats, scholarships and giving.',
    role: 'Designed and built the website.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Payload CMS', 'Framer Motion'],
    link: 'https://www.blackinrehab.com/',
    folder: 'black-in-rehab',
  },
  {
    title: 'Vakae Luxury Retreat',
    category: 'web',
    description: 'Website for Vakae Luxe, a luxury travel company that plans group trips, celebrations, romantic getaways and cruises.',
    role: 'Designed and built the website.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    link: 'https://vakae.vercel.app/',
    folder: 'vakae',
    images: ['screenshot-67.png', 'screenshot-68.png', 'screenshot-69.png', 'screenshot-70.png'],
  },
  {
    title: 'Afel portfolio',
    category: 'web',
    description: 'Portfolio website for Afel, an Afrobeat artist from Accra, with links to Spotify, Apple Music, YouTube Music and Audiomack.',
    role: 'Designed and built the website.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Sanity CMS', 'Framer Motion'],
    link: 'https://afel-one.vercel.app/',
    folder: 'afel',
    images: ['screenshot-71.png', 'screenshot-72.png', 'screenshot-73.png', 'screenshot-74.png'],
  },
  {
    title: 'Bechem United website',
    category: 'web',
    description: 'Official website for Bechem United FC, built at Silver Rock Technology.',
    role: 'Designed and built the website at Silver Rock Technology.',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Sanity CMS', 'Framer Motion'],
    // TODO: this is a Vercel preview link and asks visitors to log in. Swap it for the public address when the site has one.
    link: 'https://bufc-website-16z6-cgjmn8i70-mckayzs-projects.vercel.app/',
    folder: 'bechem-united',
    images: ['screenshot-75.png', 'screenshot-76.png', 'screenshot-77.png', 'screenshot-78.png'],
  },
  {
    title: 'My first portfolio',
    category: 'web',
    description: 'My first portfolio website, with a dark mode switch, built without a framework.',
    role: 'Designed and built the website.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://portfolio-nu-roan-29.vercel.app/',
    folder: 'first-portfolio',
    images: ['screenshot-79.png', 'screenshot-80.png', 'screenshot-81.png', 'screenshot-82.png'],
  },

  // ---------- FLYERS & SOCIAL POSTS ----------
  {
    title: 'App promo flyers',
    category: 'flyers',
    description: 'Promo flyers for a streaming app update, with phone mockups, feature highlights and download buttons.',
    role: 'Designed the flyers.',
    tools: ['Canva'],
    folder: 'qr-codes',
    images: [
      ...Array.from({ length: 15 }, (_, i) => `${i + 1}.jpg`),
      'afriplay-banner-1.png', 'afriplay-banner-2.png', 'afriplay-outro.png',
    ],
  },
  {
    title: 'Film and TV posters',
    category: 'flyers',
    description: 'Posters and promo graphics for films and TV series, including "now trending" banners.',
    role: 'Designed the posters.',
    tools: ['Canva'],
    folder: 'qr-codes',
    images: [
      '16.jpg', '22.jpg', '23.jpg', '24.jpg', '26.jpg',
      'afriplay trending now trending.jpg', 'Now trending Glo.jpg', 'For You.jpg',
      'The Big Fat Lie.jpg', 'Fate of Alakada.jpg', 'Dear Affy.jpg', 'Day of Destiny.jpg',
      'Tide.jpg', 'Remorse.jpg', 'Table for four.jpg', 'Saving Grace.jpg',
    ],
  },
  {
    title: 'Football and sports graphics',
    category: 'flyers',
    description: 'Graphics for a women’s football club and sports promos: jersey sale, season launch, fixtures and results.',
    role: 'Designed the graphics.',
    tools: ['Canva'],
    folder: 'qr-codes',
    images: [
      '35.jpg', '36.jpg', '37.jpg', '40.jpg', '41.jpg', '42.jpg', '43.jpg', 'fixtures.jpg', '45.jpg', 'glo sports.jpg', 'glo sports (2).jpg', 'tva sports.jpg',
    ],
  },
  {
    title: 'Event flyers',
    category: 'flyers',
    description: 'Flyers for nightlife and party events: ladies’ nights, play house and rewind parties, a pool party and an artist night.',
    role: 'Designed the flyers.',
    tools: ['Canva'],
    folder: 'spintex',
    images: [
      '1.jpg', '2.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg', '9.jpg', '10.jpg', '11.jpg', '12.jpg', '13.jpg', '14.jpg', '15.jpg', '16.jpg', '17.jpg', '18.jpg', '19.jpg', '20.jpg', '21.jpg', '22.jpg', '23.jpg', '24.jpg', '25.jpg', '26.jpg', '27.jpg', '30.jpg', '31.jpg', '32.jpg', '33.jpg', '34.jpg', 'Reservation Menu.jpg',
      'Artist night in spintex.jpg', 'Artist night in spintex (2).jpg', 'Artist night in spintex (3).jpg', 'Artist night in spintex (4).jpg', 'Artist night in spintex (5).jpg', '40.jpg',
    ],
  },
  {
    title: 'Walako Lounge logo',
    category: 'branding',
    description: 'Logo set for Walako Lounge: a crown wordmark, a plain wordmark and mascot versions.',
    role: 'Designed the logos.',
    tools: ['Canva'],
    folder: 'walako-lounge',
  },
  {
    title: 'Afel logo',
    category: 'branding',
    description: 'Script logo for the Afrobeat artist Afel, with an eye drawn into the A. Shown in ink and in gold.',
    role: 'Designed the logo.',
    tools: ['Canva'],
    folder: 'afel-logo',
  },
  {
    title: 'Fashion designs',
    category: 'fashion',
    description: 'T-shirt graphics with front and back mockups, in white and black.',
    role: 'Designed the T-shirt graphics and mockups.',
    tools: ['Canva'],
    folder: 'fashion',
  },
]
