export type Project = {
  slug: string;
  name: string;
  kind: string;
  title: string;
  metaDescription: string;
  headline: string;
  intro: string;
  job: string;
  decisions: { name: string; text: string }[];
  shots: { image: string; alt: string; caption: string }[];
  cover: string;
  coverAlt: string;
  tall?: string;
  colour: string;
  ink: string;
};

/** Order here is the order on the Work page. */
export const PROJECTS: Project[] = [
  {
    slug: 'bonnie-bio',
    name: 'Bonnie Bio',
    kind: 'Compostable products',
    title: 'Bonnie Bio: online store design',
    metaDescription:
      'How we designed the Bonnie Bio website: a bright online store for compostable plastic alternatives, with the certifications up front.',
    headline: 'A green shop that avoids the green clich\u00e9s.',
    intro:
      'Bonnie Bio sells compostable alternatives to everyday plastic, from bin bags to paper cups. The design had to feel friendly without going soft on the facts.',
    job: 'Shoppers in this category have heard a lot of vague claims. The page has to show what the products are, prove that the certifications exist and explain what to do with a bag when you are finished with it.',
    decisions: [
      { name: 'Products before promises', text: 'The packaging itself fills the first screen. You know what is for sale before you read a word.' },
      { name: 'Certification near the top', text: 'Organic, halaal, kosher and cruelty-free marks sit directly under the products, where a doubtful shopper looks next.' },
      { name: 'Disposal as a story', text: 'Five small scenes follow a bag from the bin to a potted plant. It answers the question buyers actually have.' },
    ],
    shots: [
      { image: 'bonnie-bio-a', alt: 'Bonnie Bio product grid with four compostable products', caption: 'Four product families, one clear action each.' },
      { image: 'bonnie-bio-b', alt: 'Illustrated sequence of a compostable bag breaking down and feeding a plant', caption: 'What happens to the bag after you throw it away.' },
    ],
    cover: 'bonnie-bio-cover',
    coverAlt: 'Bonnie Bio home page with compostable packaging on a pale green background',
    tall: 'bonnie-bio-tall',
    colour: '#D9FBD8',
    ink: '#06041F',
  },
  {
    slug: 'al-jameel',
    name: 'Al Jameel',
    kind: 'Hajj, Umrah and travel',
    title: 'Al Jameel: travel website design',
    metaDescription:
      'Website design for Al Jameel Tour & Travel, covering Hajj and Umrah packages, flights and visas on desktop and mobile.',
    headline: 'Planning a pilgrimage, one calm step at a time.',
    intro:
      'Al Jameel arranges Hajj and Umrah journeys along with flights, visas, holidays and cruises. We designed the site for desktop and phone.',
    job: 'A pilgrimage is a once-in-a-lifetime trip for many families, often planned by a son or daughter on behalf of parents. The site has to reassure first, then make it easy to ask about a package.',
    decisions: [
      { name: 'The journey leads', text: 'Photography of the holy cities opens the page. The other travel services follow without competing for attention.' },
      { name: 'Two ways forward', text: 'Every package offers Book Now and View Detail, for people who are ready and people who are still comparing.' },
      { name: 'Registrations in view', text: 'Company and industry registrations have their own panel, because a traveller paying in advance wants to check.' },
    ],
    shots: [
      { image: 'al-jameel-a', alt: 'Al Jameel service cards for Umrah, Hajj, flights, visas, holidays and cruises', caption: 'Six services in one consistent pattern.' },
      { image: 'al-jameel-b', alt: 'Al Jameel contact form beside blue suitcases at an airport', caption: 'The enquiry form asks for four details and a message.' },
      { image: 'al-jameel-mobile', alt: 'Al Jameel home page on a phone', caption: 'The phone layout is its own design, with the booking button always at the top.' },
    ],
    cover: 'al-jameel-cover',
    coverAlt: 'Al Jameel home page showing raised hands in prayer and the Kaaba',
    colour: '#D8F1FD',
    ink: '#06041F',
  },
  {
    slug: 'ironhack',
    name: 'Ironhack',
    kind: 'Web development course',
    title: 'Ironhack: course landing page design',
    metaDescription:
      'Landing page design for an Ironhack web development course in Spain, with the application form on the first screen.',
    headline: 'A long decision, made easier to start.',
    intro:
      'A landing page for a web development course in Spain, offered full time or part time. It carries a lot of information without losing the reader.',
    job: 'Changing career is a big decision with a real price attached. The page has to let keen visitors apply at once, and give careful ones every answer they need further down.',
    decisions: [
      { name: 'Form on the first screen', text: 'People who arrive ready can apply without scrolling. Everyone else can carry on reading.' },
      { name: 'Price in plain sight', text: 'The cost sits beside the headline facts. Hiding it would only waste everybody\u2019s time.' },
      { name: 'The course as a timeline', text: 'Preparation and three modules run down the page in order, so you can picture the weeks.' },
    ],
    shots: [
      { image: 'ironhack-a', alt: 'Ironhack course format cards comparing full time and part time', caption: 'Full time and part time, compared like for like.' },
      { image: 'ironhack-b', alt: 'Ironhack curriculum shown as a timeline of modules', caption: 'The curriculum, in the order you would study it.' },
    ],
    cover: 'ironhack-cover',
    coverAlt: 'Ironhack landing page with a bright blue background and an application form',
    colour: '#2C2BE8',
    ink: '#FFFFFF',
  },
  {
    slug: 'pat-heard-fit',
    name: 'Pat Heard Fit',
    kind: 'Fitness coaching',
    title: 'Pat Heard Fit: coaching website design',
    metaDescription:
      'Website design for fitness coach Pat Heard: weekly live workouts, courses and product picks, built around one confident personality.',
    headline: 'One coach, one voice, all the way down the page.',
    intro:
      'Pat Heard coaches people towards better heart health, with a focus on women over 50. The site brings her live workouts, courses and recommendations together.',
    job: 'People choose a coach because they like the person. The design has to put Pat in the room, then give visitors a small first step before asking them to buy a course.',
    decisions: [
      { name: 'Pat comes first', text: 'She fills the first screen, dumbbell towards the camera. No stock photography, no anonymous athletes.' },
      { name: 'A free first step', text: 'The weekly live workout comes before the paid courses, so there is an easy way to begin.' },
      { name: 'Torn paper, red tape', text: 'Rough edges and strips of tape give the page a pinboard feel and separate the sections without boxes.' },
    ],
    shots: [
      { image: 'pat-heard-fit-a', alt: 'Three weekly live workouts shown as portrait photographs', caption: 'The weekly live session, with no equipment needed.' },
      { image: 'pat-heard-fit-b', alt: 'Three wellness courses with a buy button on each', caption: 'Three courses, each described in one line.' },
    ],
    cover: 'pat-heard-fit-cover',
    coverAlt: 'Pat Heard holding a dumbbell towards the camera on her website',
    tall: 'pat-heard-fit-tall',
    colour: '#FFD9D9',
    ink: '#06041F',
  },
  {
    slug: 'foerdernetz',
    name: 'F\u00f6rderNetz Deutschland',
    kind: 'Funding advice',
    title: 'F\u00f6rderNetz Deutschland: website design',
    metaDescription:
      'Website design for F\u00f6rderNetz Deutschland, which helps companies apply for salary funding when they train employees.',
    headline: 'Public funding, without the paperwork voice.',
    intro:
      'F\u00f6rderNetz Deutschland helps companies apply for salary allowances when they train their staff. The subject is dry and the money is real.',
    job: 'A business owner sees a large number and suspects a catch. The page has to explain the offer in a sentence, show how the process works and answer objections before the call.',
    decisions: [
      { name: 'The offer in one line', text: 'The headline states how much, for how long and the condition that matters most: no repayment.' },
      { name: 'Three steps, drawn', text: 'Analysis, application, payment. A connecting line shows the visitor where their work ends and the adviser\u2019s begins.' },
      { name: 'Objections in the open', text: 'The questions include \u201cWhere\u2019s the catch?\u201d. If people are thinking it, the page should say it.' },
    ],
    shots: [
      { image: 'foerdernetz-a', alt: 'F\u00f6rderNetz facts section with photographs of advisers', caption: 'Company facts beside people, not icons.' },
      { image: 'foerdernetz-b', alt: 'Three connected steps for applying for funding', caption: 'The whole process, readable in ten seconds.' },
    ],
    cover: 'foerdernetz-cover',
    coverAlt: 'F\u00f6rderNetz Deutschland home page with coins and a savings jar',
    colour: '#BFE3EE',
    ink: '#06041F',
  },
  {
    slug: 'medaesthetics',
    name: 'MedAesthetics Pro',
    kind: 'Skin clinic',
    title: 'MedAesthetics Pro: clinic landing page',
    metaDescription:
      'Landing page design for MedAesthetics Pro, a skin clinic offering non-surgical treatments, with a clear route to a consultation.',
    headline: 'Clinical, but never cold.',
    intro:
      'A landing page for a clinic that offers non-surgical skin tightening. It explains four treatments and leads to one consultation.',
    job: 'Visitors are curious, a little nervous and comparing several clinics. The page has to explain each treatment in ordinary words and make the first conversation feel like no commitment.',
    decisions: [
      { name: 'Four treatments, one pattern', text: 'Every card answers the same questions in the same order, so treatments can be compared fairly.' },
      { name: 'One action throughout', text: 'Each section leads to the same consultation. There is never a question about what to do next.' },
      { name: 'The visit, step by step', text: 'What happens at the consultation is spelled out, including what you take home.' },
    ],
    shots: [
      { image: 'medaesthetics-a', alt: 'Two treatment cards with benefits and timelines', caption: 'Who it suits and how long it takes, on every card.' },
      { image: 'medaesthetics-b', alt: 'Four steps from consultation to follow-up', caption: 'From the first conversation to follow-up.' },
    ],
    cover: 'medaesthetics-cover',
    coverAlt: 'MedAesthetics Pro landing page with a doctor in a mask',
    colour: '#DCE8FF',
    ink: '#06041F',
  },
  {
    slug: 'horizon-health',
    name: 'Horizon Health',
    kind: 'Behavioral health',
    title: 'Horizon Health: website design',
    metaDescription:
      'Website design for Horizon Health, which helps hospitals run behavioral health programs. Clear routes for a specialist audience.',
    headline: 'Five services, sorted in five seconds.',
    intro:
      'Horizon Health works with hospitals on behavioral health programs. Its visitors are professionals who already know the subject and want to find the right door.',
    job: 'Hospital leaders arrive with a specific problem: starting a program, improving one or solving a particular issue. The page has to sort them quickly and stay serious in tone.',
    decisions: [
      { name: 'Services as the first screen', text: 'Five labelled cards sit directly under the headline. Nobody has to open a menu to find out what is offered.' },
      { name: 'Tabs by situation', text: 'Starting, improving or solving. The tabs use the visitor\u2019s own problem as the label.' },
      { name: 'A quiet palette', text: 'Deep blue, white and a serif headline suit the subject and keep attention on the words.' },
    ],
    shots: [
      { image: 'horizon-health-a', alt: 'Horizon Health tabs for starting, improving and solving challenges', caption: 'Three situations, three routes.' },
    ],
    cover: 'horizon-health-cover',
    coverAlt: 'Horizon Health home page with five service cards and a chart on a tablet',
    colour: '#D5E8F8',
    ink: '#06041F',
  },
  {
    slug: 'ebraw',
    name: 'ebRaw',
    kind: 'Fashion store',
    title: 'ebRaw: fashion store design',
    metaDescription:
      'Online store design for ebRaw, a fashion shop: a bold first screen, collections in a mosaic and quick actions on every product.',
    headline: 'A shop window you can click.',
    intro:
      'ebRaw is a fashion store design covering clothing, bags, make-up and watches. The layout borrows from window displays: one hero, then a lively wall.',
    job: 'Fashion shoppers browse with their eyes. The page has to keep products large and let people add something to the bag the moment they like it.',
    decisions: [
      { name: 'A product in the banner', text: 'The first screen carries a small card you can buy from. The banner sells something, not just a mood.' },
      { name: 'Collections as a mosaic', text: 'Uneven tiles give each collection its own size and stop the page reading like a spreadsheet.' },
      { name: 'Actions where the hand is', text: 'Save, compare and add to bag appear on the product itself.' },
    ],
    shots: [
      { image: 'ebraw-a', alt: 'ebRaw collection mosaic with bags, make-up and watches', caption: 'Four collections, four sizes.' },
      { image: 'ebraw-b', alt: 'ebRaw gift voucher countdown beside a floral hair band', caption: 'A timed offer with room to breathe.' },
    ],
    cover: 'ebraw-cover',
    coverAlt: 'ebRaw home page with a shopper in sunglasses carrying bags',
    colour: '#FFD3DF',
    ink: '#06041F',
  },
  {
    slug: 'urbanera',
    name: 'UrbanEra',
    kind: 'Fashion store',
    title: 'UrbanEra: fashion store design',
    metaDescription:
      'Online store design for UrbanEra: a dark campaign image, a quiet interface and product photography that does the selling.',
    headline: 'Turn the interface down, turn the clothes up.',
    intro:
      'UrbanEra is a fashion store that opens like a campaign. One dark photograph, a thin menu and nothing in the way.',
    job: 'With clothes at this level, a busy page makes them look cheaper. The design has to hold back and let the photographs carry the price.',
    decisions: [
      { name: 'One image, full width', text: 'The campaign photograph runs edge to edge, with a menu light enough to disappear.' },
      { name: 'The same grey behind everything', text: 'Consistent product photography makes a mixed collection look like one collection.' },
      { name: 'Small type, wide spacing', text: 'Thin geometric lettering keeps the store calm and leaves room for the pictures.' },
    ],
    shots: [
      { image: 'urbanera-a', alt: 'UrbanEra product row with four outfits', caption: 'Large product photographs, with colours shown underneath.' },
    ],
    cover: 'urbanera-cover',
    coverAlt: 'UrbanEra home page with a model in dark glasses and a leather jacket',
    colour: '#16161C',
    ink: '#FFFFFF',
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
