export type Service = {
  slug: string;
  name: string;
  line: string;
  title: string;
  metaDescription: string;
  headline: string;
  intro: string;
  image: string;
  includes: { name: string; text: string }[];
  approach: { name: string; text: string }[];
  fit: string[];
  notFit: string;
  faqs: { q: string; a: string }[];
  work: string[];
};

export const SERVICES: Service[] = [
  {
    slug: 'website-development',
    name: 'Website Development',
    line: 'Modern, responsive, and scalable websites built to turn visitors into customers.',
    title: 'Website Development Services',
    metaDescription:
      'Fast, accessible, search-ready websites built with modern tools. See what a VUORA website project includes, how it runs and what you own at the end.',
    headline: 'Websites that load fast and earn the enquiry.',
    intro:
      'Most business websites lose people in two places: while the page loads, and at the moment someone looks for the next step. We build around both. You get a site that works on an ordinary phone and an ordinary connection, and that your team can run without calling us for every change.',
    image: 'ironhack-cover',
    includes: [
      { name: 'Front-end build', text: 'Semantic HTML, modern CSS and only the JavaScript a page needs. Built in Next.js, or on the platform your team already uses.' },
      { name: 'Content editing', text: 'A content system set up around your real pages, so changing a price or adding a project takes a minute.' },
      { name: 'Forms and integrations', text: 'Enquiry forms, booking tools, payment and CRM connections, tested with real submissions before launch.' },
      { name: 'Search foundations', text: 'Page titles, structured data, sitemap, redirects and clean addresses. These go in during the build, not afterwards.' },
      { name: 'Speed work', text: 'Images in modern formats at the right size, fonts loaded without a flash, and third-party scripts kept under control.' },
      { name: 'Handover', text: 'Your code, your accounts and a short recorded walkthrough of how to run the site.' },
    ],
    approach: [
      { name: 'Agree the pages', text: 'We start with a page list and the job each page has to do. If a page has no job, it goes.' },
      { name: 'Build in the open', text: 'You get a private link early and watch the site take shape, so nothing is a surprise at the end.' },
      { name: 'Test like a visitor', text: 'Phones, tablets, keyboards, slow connections. Whatever fails gets fixed before launch, not after.' },
    ],
    fit: [
      'Your current site is slow, hard to edit or breaks on phones',
      'You have a design and need it built properly',
      'You are launching something new and need the first version right',
    ],
    notFit: 'If you need a single page live tomorrow and it only has to last a week, a template will serve you better. We will say so.',
    faqs: [
      { q: 'Which technology do you use?', a: 'Next.js for most custom sites, because pages can be prepared in advance and arrive quickly. If your team already works in WordPress, Shopify or something else, we look at whether staying there is the better choice.' },
      { q: 'Can we edit the site ourselves?', a: 'Yes, if that is part of the scope. We set up editing for the parts you will change often, and leave the layout protected so a small edit cannot break a page.' },
      { q: 'Who owns the website?', a: 'You do. Once the project is paid for, the code, design files and accounts are yours.' },
      { q: 'Will our search rankings drop when the new site goes live?', a: 'Some movement is normal after any big change. We reduce the risk by listing every existing address, redirecting the ones that change and checking indexing after launch.' },
    ],
    work: ['ironhack', 'al-jameel', 'horizon-health'],
  },
  {
    slug: 'ui-ux-design',
    name: 'UI/UX Design',
    line: 'Intuitive digital experiences designed around your users, business goals, and product vision.',
    title: 'UI/UX Design Services',
    metaDescription:
      'Interface and user experience design for websites, apps and online stores. Flows, wireframes, visual design and prototypes your developers can build from.',
    headline: 'Interfaces people understand the first time.',
    intro:
      'Good interface design is mostly decisions: what goes first, what can wait and what should not be there at all. We make those decisions with you on paper, where changing your mind is cheap, and then design screens that hold up with real content in them.',
    image: 'bonnie-bio-tall',
    includes: [
      { name: 'User flows', text: 'The route from arrival to finished task, including what happens when something goes wrong.' },
      { name: 'Wireframes', text: 'Plain layouts that settle order and priority before colour and pictures join the conversation.' },
      { name: 'Visual design', text: 'Finished screens for phone, tablet and desktop, each composed for its size.' },
      { name: 'Clickable prototype', text: 'Something you can hold, show to customers and disagree about before code is written.' },
      { name: 'Component library', text: 'Buttons, fields, cards and every state they can be in, named so developers can find them.' },
      { name: 'Accessibility', text: 'Contrast, focus order, target sizes and labels are checked while we design, following WCAG 2.2 AA.' },
    ],
    approach: [
      { name: 'Watch the task', text: 'We look at what people try to do today, using your analytics, support messages and a few honest conversations.' },
      { name: 'Design the hard screen first', text: 'Checkout, sign-up, search results. If the difficult screen works, the easy ones follow.' },
      { name: 'Hand over properly', text: 'Developers get specifications, states and a designer who answers questions during the build.' },
    ],
    fit: [
      'People start your form or checkout and do not finish',
      'Your product grew feature by feature and now feels like it',
      'You need screens your own developers can build from',
    ],
    notFit: 'If the product idea itself is still open, start with a short planning phase. Finished screens will only slow you down.',
    faqs: [
      { q: 'What is the difference between UI and UX?', a: 'UX is how the thing works: the steps, the order, the wording, the errors. UI is what you see and touch: type, colour, spacing, buttons. We design them together because each one can spoil the other.' },
      { q: 'Do you design in Figma?', a: 'Yes. You keep the files, organised with named layers and components, so another designer could pick them up.' },
      { q: 'Can you improve an existing product without a full redesign?', a: 'Often, yes. A review of the main journeys usually finds a handful of changes worth making before anyone talks about starting again.' },
      { q: 'Do you test with real users?', a: 'We can. For many projects, a few short sessions with people who match your customers are enough to expose the biggest problems.' },
    ],
    work: ['bonnie-bio', 'pat-heard-fit', 'ebraw'],
  },
  {
    slug: 'brand-identity',
    name: 'Brand Identity',
    line: 'Distinctive visual identities that make your business recognizable and memorable.',
    title: 'Brand Identity Design',
    metaDescription:
      'Logo, colour, type and guidelines designed as one working system. See what a VUORA brand identity includes and which files you receive.',
    headline: 'An identity that still works at 16 pixels.',
    intro:
      'A logo is the smallest part of the job. The identity has to survive a browser tab, a delivery box, a badly lit shop sign and a presentation somebody makes at midnight. We design the whole kit, then stress it in the places it will actually live.',
    image: 'pat-heard-fit-cover',
    includes: [
      { name: 'Logo set', text: 'Main logo, compact mark and single-colour versions, drawn to stay clear at small sizes.' },
      { name: 'Colour', text: 'A palette with roles, not only swatches, and contrast checked for text and buttons.' },
      { name: 'Typography', text: 'Typefaces licensed for how you will use them, with sizes and pairings already worked out.' },
      { name: 'Image style', text: 'Direction for photography, illustration and icons, with examples of what belongs and what does not.' },
      { name: 'Templates', text: 'The things you will make every week: social posts, presentations, letterheads, email signatures.' },
      { name: 'Guidelines', text: 'A short, usable document. If a rule needs a paragraph to explain, we fix the rule.' },
    ],
    approach: [
      { name: 'Find the one idea', text: 'We look for something true about the business that competitors could not claim, and build from it.' },
      { name: 'Show it in use', text: 'You see directions on real items, side by side. A logo alone on a white page tells you very little.' },
      { name: 'Build the kit', text: 'Once a direction is chosen, we draw the full system and package every file you need.' },
    ],
    fit: [
      'You are starting out and need to look established from day one',
      'Your logo, website and packaging look like three different companies',
      'The business has changed and the identity has not',
    ],
    notFit: 'If customers already recognise you, a complete change can cost more than it gives back. Sometimes the right job is a careful tidy-up.',
    faqs: [
      { q: 'Which files will we get?', a: 'Vector files for print and signs, web formats for screens, and editable templates. We also include a simple note on which file to use where.' },
      { q: 'Can you keep our existing logo?', a: 'Yes. We can redraw it so it works at every size and build a stronger system around it.' },
      { q: 'Do you help with naming?', a: 'We can suggest names and check that web addresses are free. A legal trademark search should be done by a qualified professional.' },
      { q: 'Do we own the identity?', a: 'Yes, once the project is paid for. Typefaces are the exception: those are licensed from the foundries that make them, and we explain the terms.' },
    ],
    work: ['pat-heard-fit', 'al-jameel', 'foerdernetz'],
  },
  {
    slug: 'seo-services',
    name: 'SEO Services',
    line: 'Search-focused strategies that improve visibility and help the right audience discover your business.',
    title: 'SEO Services',
    metaDescription:
      'Technical fixes, page planning and content that answers real searches. How VUORA approaches SEO, what we report and what nobody can promise.',
    headline: 'Be the answer to the search that matters.',
    intro:
      'Search work goes wrong when it chases traffic. A thousand visitors who wanted something else are worth less than ten who were looking for you. We find the searches your customers make before they buy, and make sure you have the best page for each one.',
    image: 'al-jameel-cover',
    includes: [
      { name: 'Technical audit', text: 'Indexing, speed, duplicate pages, broken links and redirects, sorted by what to fix first.' },
      { name: 'Search research', text: 'The questions and phrases customers use, grouped by what the person wants to do.' },
      { name: 'Page plan', text: 'One clear page for each need, so your own pages stop competing with each other.' },
      { name: 'On-page work', text: 'Titles, headings, internal links, images and structured data on the pages that count.' },
      { name: 'Local search', text: 'Your Google Business Profile, contact details and location pages, kept accurate and consistent.' },
      { name: 'Plain reporting', text: 'What we did, what moved, what we will do next. Enquiries come before rankings.' },
    ],
    approach: [
      { name: 'Fix what blocks you', text: 'If a search engine cannot read a page, nothing else matters. Technical problems come first.' },
      { name: 'Improve what exists', text: 'Pages already close to the first page of results are usually the quickest gain.' },
      { name: 'Add what is missing', text: 'New pages only where customers are searching and you have something useful to say.' },
    ],
    fit: [
      'Customers search for what you sell and find someone else',
      'You have a new site, or are about to launch one',
      'You have paid for SEO before and could not tell what was done',
    ],
    notFit: 'If you need customers this week, search is too slow. Paid campaigns can start sooner while the search work builds.',
    faqs: [
      { q: 'Can you guarantee the first position on Google?', a: 'No, and nobody can. Google decides rankings. We can promise sound work, honest reporting and a clear reason for each change.' },
      { q: 'How long does it take?', a: 'Technical fixes can show within weeks. New content on a competitive subject usually needs several months. We tell you which kind of work yours is.' },
      { q: 'Do you buy links?', a: 'No. Paid links that pass ranking credit break Google\u2019s spam policies and can hurt your site.' },
      { q: 'Do AI search results change this?', a: 'They change what gets clicked. Clear, accurate pages with a real point of view are still what gets read, quoted and linked to.' },
    ],
    work: ['al-jameel', 'foerdernetz', 'horizon-health'],
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    line: 'Strategic campaigns and creative content that help businesses reach, engage, and convert customers.',
    title: 'Digital Marketing Services',
    metaDescription:
      'Paid campaigns, landing pages, social content and email planned as one system, with reporting that follows the money. See how VUORA runs marketing.',
    headline: 'Campaigns with somewhere good to land.',
    intro:
      'An advert only does half the job. The other half is the page it leads to. Because we design and build as well as promote, the message, the creative and the landing page are made by the same people and say the same thing.',
    image: 'foerdernetz-cover',
    includes: [
      { name: 'Campaign plan', text: 'Who you want to reach, what you will say, where, and how you will know it worked.' },
      { name: 'Paid search and social', text: 'Google and Meta campaigns set up in your own accounts, with budgets you control.' },
      { name: 'Landing pages', text: 'A focused page for each offer, designed and built by the same team.' },
      { name: 'Social content', text: 'Posts, short video and templates that look like your brand and not like everyone\u2019s feed.' },
      { name: 'Email', text: 'Welcome, follow-up and win-back emails people have agreed to receive.' },
      { name: 'Measurement', text: 'Conversion tracking set up before the money is spent, and one report you can read in five minutes.' },
    ],
    approach: [
      { name: 'Get the numbers straight', text: 'What a customer is worth and what you can afford to pay for one. Without that, no result means anything.' },
      { name: 'Test small', text: 'A few clear ideas on a modest budget. We keep what works and stop what does not.' },
      { name: 'Put money behind proof', text: 'Budgets go up when the numbers support it, not because the month has changed.' },
    ],
    fit: [
      'You have a good offer that not enough people see',
      'You are getting clicks and very few enquiries',
      'Your marketing is spread across suppliers who do not talk to each other',
    ],
    notFit: 'If the website cannot take an enquiry properly, fix that first. Sending paid traffic to it is an expensive way to find out.',
    faqs: [
      { q: 'What budget do we need?', a: 'It depends on your market and what a customer is worth to you. We work through that together and suggest a test budget before any commitment.' },
      { q: 'Who owns the ad accounts?', a: 'You do. We work inside your accounts, so the history and data stay with you if we ever part ways.' },
      { q: 'Do you guarantee leads?', a: 'No. We agree targets, report against them openly and stop spending on things that do not work.' },
      { q: 'Can you work with our in-house team?', a: 'Yes. You can hand us a whole campaign, or only the design, landing pages or tracking.' },
    ],
    work: ['foerdernetz', 'pat-heard-fit', 'medaesthetics'],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
