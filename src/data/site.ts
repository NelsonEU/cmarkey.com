// All the site's content. The page is generated from here.

export const profile = {
  name: 'Camille Markey',
  firstName: 'Camille',
  lastName: 'Markey',
  url: 'https://cmarkey.com/',
  // <title> and meta description: keep them under ~60 and ~155 characters.
  title: 'Camille Markey · Customer Care & Multilingual Communication',
  description:
    'Camille Markey, Customer Care Officer based in Belgium. Translator by training (FR · EN · ES): IT support, QA, documentation and internal communication.',
  email: 'hello@cmarkey.com',
  linkedin: 'https://www.linkedin.com/in/camille-markey/',
  instagram: 'https://www.instagram.com/caminimagine',
  blog: 'https://capailleurs.cmarkey.com/',
  blogIntro:
    'When I travel, I like to keep a record of it all. That’s how Cap Ailleurs, my travel blog, was born: my itineraries, my favourite finds, the things that went wrong and lots of photos. It starts with three weeks in Japan, a country I’ve loved since I was 10.',
  // Generated from this file by `npm run cv`: run it again after changing the content.
  cv: '/camille-markey-cv.pdf',
  // For the JSON-LD. Update together with the current job in `experience`.
  jobTitle: 'Customer Care Officer',
  employer: 'Venthone S.A.',
  // BCP 47 codes, for the JSON-LD. The sticker shows `languages`.
  knowsLanguage: ['fr', 'en', 'es'],
  intro: 'Translator turned Customer Care Officer. I solve IT issues, write guides and make sure nobody gets lost.',
  location: 'Belgium based!',
  languages: 'FR · EN · ES',
};

export type Job = {
  when: string;
  current?: boolean;
  role: string;
  where: string;
  summary?: string;
  bullets?: string[];
};

// Newest first. Set `current: true` for the `right now!` note and the yellow date pill.
export const experience: Job[] = [
  {
    when: 'Jul 2022 → today',
    current: true,
    role: 'Customer Care Officer',
    where: 'Venthone S.A. · Capellen, Luxembourg',
    summary: 'First point of contact for our users and colleagues, from IT help to QA, internal communication and documentation.',
    bullets: [
      'IT support on our platforms, workstations and software (via TeamViewer): bug fixing and user requests',
      'QA testing of newly developed features',
      'Internal communication campaigns sent through our CRM',
      'Guides, tutorials and presentations for internal and external users',
      'Statistical reports and analyses, meeting organisation',
      'IT onboarding and offboarding: workstation setup, tool training, access and security',
      'IT asset management: hardware tracking and maintenance',
    ],
  },
  {
    when: 'Nov 2019 → Jun 2022',
    role: 'Logistics Assistant',
    where: 'Aderco Marine',
    summary: 'Oversaw supply chain operations, prepared the documentation (reviews, invoices, packing lists…) and was the go-to contact for customers on logistics issues.',
    bullets: [
      'Research ideal shipping techniques, routing and carriers',
      'Book outbound orders with freight forwarders',
      'Track shipment details, locations and ETAs',
      'Ensure safe, on-schedule pick-up and delivery',
    ],
  },
  {
    when: 'Feb → Jun 2019',
    role: 'Community Manager',
    where: 'Faculty of Letters, Translation and Communication — ULB',
    summary: 'With four teammates, I ran the Master’s Instagram account. More interaction with the community and better content made the account grow.',
  },
  {
    when: 'Sep → Dec 2018 · Internship',
    role: 'Communication Assistant',
    where: 'Société d’Art Lyrique du Royaume',
    bullets: ['Prepared the communication plan', 'Negotiated partnerships with the media', 'Organised a press conference'],
  },
];

export type Study = {
  // One airport code per line on the boarding-pass stub.
  codes: string[];
  city: string;
  // Stub colour; peach by default.
  color?: 'sun' | 'sky' | 'mint';
  when: string;
  school: string;
  note: string;
};

// Newest first.
export const education: Study[] = [
  {
    codes: ['BRU'],
    city: 'Brussels',
    when: '2017 → 2019',
    school: 'Université Libre de Bruxelles',
    note: 'Master’s in Multilingual Communication (EN / ES / IT). Specialisation: Multiculturality. Thesis on the communication of First Ladies in the digital age — Michelle Obama.',
  },
  {
    codes: ['AGP'],
    city: 'Málaga',
    color: 'sun',
    when: 'Sep 2016 → Jan 2017',
    school: 'Universidad de Málaga',
    note: 'Erasmus exchange in Translation and Interpreting.',
  },
  {
    codes: ['BRU'],
    city: 'Brussels',
    color: 'sky',
    when: '2014 → 2017',
    school: 'Université Saint-Louis',
    note: 'Bachelor’s in Translation and Interpreting (EN / ES) — cum laude.',
  },
  {
    codes: ['SYD', 'BCN'],
    city: 'Sydney & Barcelona',
    color: 'mint',
    when: '2013 → 2014',
    school: 'EF Education First',
    note: 'Four months in each city to master the local languages. IELTS 6.5/9 · DELE 80%.',
  },
];

export type Skill = {
  label: string;
  color: 'sun' | 'peach' | 'sky' | 'mint' | 'outline';
  tilt?: 'l' | 'l-sm' | 'r';
};

export const skills: Skill[] = [
  { label: 'Foreign languages', color: 'sun', tilt: 'l' },
  { label: 'Communication', color: 'peach' },
  { label: 'Organisation', color: 'sky', tilt: 'r' },
  { label: 'Teamwork', color: 'mint' },
  { label: 'IT support', color: 'peach', tilt: 'r' },
  { label: 'QA testing', color: 'sun' },
  { label: 'Writing guides', color: 'mint', tilt: 'l-sm' },
  { label: 'CRM campaigns', color: 'sky' },
  { label: 'Video editing', color: 'outline', tilt: 'r' },
  { label: 'Microsoft Office', color: 'outline' },
  { label: 'Procreate', color: 'outline', tilt: 'l-sm' },
];

export type Language = { name: string; level: string };

export const languages: Language[] = [
  { name: 'French', level: 'Native' },
  { name: 'English', level: 'Upper intermediate (B2)' },
  { name: 'Spanish', level: 'Conversational' },
  { name: 'Italian', level: 'Basic, I understand more than I speak' },
];

export type Love = {
  label: string;
  // `d` attributes of the icon's <path>s, drawn in a 24×24 stroked SVG.
  icon: string[];
  href?: string;
};

export const loves: Love[] = [
  { label: 'City trips', icon: ['M22 2L11 13', 'M22 2l-7 20-4-9-9-4 20-7z'] },
  { label: 'Japan, since age 10', icon: ['M2 5c6 1.5 14 1.5 20 0', 'M4 9h16', 'M7 5.8V21', 'M17 5.8V21', 'M12 6.4V9'] },
  { label: 'Manga & books', icon: ['M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z', 'M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z'] },
  {
    label: 'Drawing · @caminimagine',
    icon: ['M17 3l4 4L8 20H4v-4L17 3z', 'M14 6l4 4'],
    href: profile.instagram,
  },
  { label: 'Skiing every winter', icon: ['M12 2v20', 'M3.5 7l17 10', 'M20.5 7l-17 10', 'M9 4l3 2 3-2', 'M9 20l3-2 3 2'] },
  { label: 'Summer hikes', icon: ['M2 20l7-12 4 6 3-4 6 10z'] },
];
