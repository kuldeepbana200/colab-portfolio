import braynAiImage from '../../braynai.webp';
import founderReachImage from '../../FounderReach.webp';
import mangalKamnaImage from '../../MangalKamna.webp';
import sdeasImage from '../../sdeass.webp';
import zogiraaImage from '../../zogiraa.webp';

// Project copy and links are based on the repositories and deployment records
// reviewed for this portfolio. Keep descriptions factual as the work evolves.
export const projects = [
   {
    number: '01',
    name: 'MangalKamna Hospital',
    type: 'HOSPITAL WEBSITE',
    year: '2026',
    credit: 'DEBAJYOTI CHATTERJEE',
    description: 'A hospital website with dedicated pages for departments, doctors, medical services, appointments, patient information, emergency services, news, testimonials, contact and gallery content, supported by an admin content area.',
    tags: ['NEXT.JS', 'TYPESCRIPT', 'APPWRITE', 'NODEMAILER'],
    link: 'https://mangalkamnahospital.com',
    source: 'https://github.com/tilak-raaz/mangalkamna',
    linkLabel: 'LIVE WEBSITE',
    image: mangalKamnaImage,
    imageAlt: 'Homepage screenshot of the MangalKamna Hospital website',
  },
  {
    number: '02',
    name: 'SDEAS Welfare Foundation',
    type: 'NONPROFIT WEBSITE',
    year: '2026',
    credit: 'DEBAJYOTI CHATTERJEE',
    description: 'A public-facing Next.js website for a youth-focused foundation, bringing its programs, ongoing projects, articles, gallery, members, partnerships and contact routes into one place.',
    tags: ['NEXT.JS', 'REACT', 'APPWRITE', 'MOTION'],
    source: 'https://github.com/MyselfDebajyoti/ngo-website',
    image: sdeasImage,
    imageAlt: 'Homepage screenshot of the SDEAS Welfare Foundation website',
  },
  {
    number: '03',
    name: 'Zogiraa',
    type: 'MARKETPLACE EXPERIENCE',
    year: '2025',
    credit: 'DEBAJYOTI CHATTERJEE',
    description: 'A Next.js marketplace experience that brings product categories, goods, deals, popular services and find-and-hire pathways into a single browsing experience.',
    tags: ['NEXT.JS', 'REACT', 'JAVASCRIPT', 'TAILWIND CSS'],
    link: 'https://zogiraa-project.vercel.app',
    source: 'https://github.com/MyselfDebajyoti/zogiraa_project',
    linkLabel: 'LIVE WEBSITE',
    image: zogiraaImage,
    imageAlt: 'Homepage screenshot of the Zogiraa marketplace website',
  },
  {
    number: '04',
    name: 'FounderReach',
    type: 'FOUNDER OUTREACH PLATFORM',
    year: '2026',
    credit: 'KULDEEP SINGH RAJPUT',
    description: 'A founder-discovery and outreach workspace with account profiles, resume review, saved founder and company records, editable email drafts and outreach tracking. Email delivery is intentionally restricted to a configured test inbox.',
    tags: ['REACT', 'TYPESCRIPT', 'JAVA 21', 'SPRING BOOT', 'POSTGRESQL'],
    link: 'https://founderreach-production.up.railway.app',
    source: 'https://github.com/kuldeepbana200/Founder_reach',
    linkLabel: 'LIVE APP',
    image: founderReachImage,
    imageAlt: 'Application screenshot of FounderReach',
  },
  {
    number: '05',
    name: 'Brayn AI',
    type: 'AI SAAS PLATFORM',
    year: '2025',
    credit: 'KULDEEP SINGH RAJPUT',
    description: 'A full-stack AI workspace with Gemini article generation, ClipDrop background removal, markdown content editing, Cloudinary image hosting, authentication and Razorpay subscription flows.',
    tags: ['REACT', 'NODE.JS', 'EXPRESS', 'MONGODB', 'GEMINI API'],
    source: 'https://github.com/kuldeepbana200/BraynAi',
    image: braynAiImage,
    imageAlt: 'Application screenshot of Brayn AI',
  },
 
];
