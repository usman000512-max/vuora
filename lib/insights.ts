export type Block =
  | { h: string }
  | { p: string }
  | { list: string[] }
  | { table: { head: string[]; rows: string[][] } };

export type Article = {
  slug: string;
  title: string;
  metaDescription: string;
  summary: string;
  topic: string;
  date: string;
  body: Block[];
  service: string;
};

export const ARTICLES: Article[] = [
  {
    slug: 'before-you-ask-for-a-website-quote',
    title: 'What to prepare before you ask for a website quote',
    metaDescription:
      'Six things to write down before you contact a web agency. They make quotes easier to compare and stop the price from growing later.',
    summary: 'Six things to write down first. They make quotes comparable and stop the price growing later.',
    topic: 'Planning',
    date: '2026-12-22',
    service: 'website-development',
    body: [
      { p: 'Ask three agencies for \u201ca website\u201d and you will get three prices that have nothing to do with each other. That is rarely dishonesty. Each one has guessed at a different project.' },
      { p: 'An hour with a blank page fixes most of it. You do not need a formal document. You need answers to six questions.' },
      { h: '1. What should happen because this site exists?' },
      { p: 'Pick one main result: more enquiries, fewer support calls, online orders, better applicants. If you write down four, put them in order. The first one will decide the design.' },
      { h: '2. Which pages do you need?' },
      { p: 'List them. Next to each page, write what a visitor should be able to do there. You will probably remove a few as you go, and every page you remove makes the project cheaper.' },
      { h: '3. Who writes the words and takes the photographs?' },
      { p: 'This is the question that delays most websites. If the answer is \u201cus\u201d, name a person and a date. If the answer is \u201cyou\u201d, ask for it to be priced.' },
      { h: '4. What does it have to connect to?' },
      { list: ['Booking or appointment systems', 'Payment providers', 'Your customer database or email tool', 'Stock or accounting software'] },
      { p: 'Connections are where estimates go wrong. Name the exact product, not only the type.' },
      { h: '5. What do you already have?' },
      { p: 'Your domain name, hosting, logo files, analytics access and a list of pages that bring in visitors today. Check who controls the domain. You would be surprised how often it is a supplier nobody has spoken to in years.' },
      { h: '6. What is the budget, roughly?' },
      { p: 'People worry that naming a figure means every quote will match it. In practice it tells an honest agency what to leave out. A range is enough.' },
      { h: 'Then compare like with like' },
      { p: 'Send the same page to everyone. When the quotes come back, look at what is not included before you look at the total. Content, redirects from the old site, testing on phones and support after launch are the usual gaps.' },
    ],
  },
  {
    slug: 'core-web-vitals-for-business-owners',
    title: 'Core Web Vitals, explained for the person who owns the website',
    metaDescription:
      'LCP, INP and CLS in plain language: what Google measures, what counts as good, and the fixes that usually matter most.',
    summary: 'What Google measures, what counts as good, and the few fixes that usually matter.',
    topic: 'Performance',
    date: '2026-12-22',
    service: 'website-development',
    body: [
      { p: 'Google uses three measurements to describe how a page feels to use. They have unhelpful names and a simple meaning. Does it appear quickly? Does it react when I touch it? Does it stay still?' },
      { table: { head: ['Measure', 'The question it answers', 'Good result'], rows: [['LCP', 'When does the main content appear?', '2.5 seconds or less'], ['INP', 'How quickly does the page react to a tap or key press?', '200 milliseconds or less'], ['CLS', 'How much does the layout jump about?', '0.1 or less']] } },
      { p: 'The result is judged at the 75th percentile. In other words, three out of four visits need to be good, on the phones and connections your visitors really have.' },
      { h: 'Test scores and real visits are different things' },
      { p: 'A tool such as Lighthouse loads your page once under fixed conditions. That is useful for finding faults. The Core Web Vitals report in Google Search Console uses data from real Chrome users, and that is the one to watch. A perfect test score with poor real-user data means the test is not like your customers.' },
      { h: 'What usually makes LCP slow' },
      { list: ['A very large image at the top of the page', 'Slow hosting, so nothing arrives for the first second', 'Fonts and scripts that must finish before anything is drawn'] },
      { p: 'Start with the image. Saving it at the size it is shown, in a modern format such as AVIF or WebP, often helps more than everything else combined.' },
      { h: 'What usually makes INP poor' },
      { p: 'Too much JavaScript. Chat widgets, tracking tags and sliders all compete for the same processor. List every third-party script on your site and ask who uses it. If nobody can say, remove it.' },
      { h: 'What usually makes CLS poor' },
      { p: 'Images without set dimensions, adverts that push content down, and cookie banners that arrive late. The fix is to reserve the space before the thing arrives.' },
      { h: 'Does it affect rankings?' },
      { p: 'Page experience is something Google\u2019s systems take into account, but relevance comes first. A fast page that does not answer the question will not beat a slower one that does. The stronger reason to care is that people leave slow pages.' },
    ],
  },
  {
    slug: 'redesign-or-rebuild',
    title: 'Redesign or rebuild? Five questions that settle it',
    metaDescription:
      'How to tell whether your website needs a new look, a new build or just a few repairs. Five questions to answer before you spend.',
    summary: 'A new look, a new build or a few repairs. How to tell before you spend.',
    topic: 'Planning',
    date: '2026-12-22',
    service: 'ui-ux-design',
    body: [
      { p: '\u201cWe need a new website\u201d can mean three quite different jobs. A repair keeps the site and fixes specific problems. A redesign changes how it looks and is organised. A rebuild replaces what is underneath. They differ a great deal in cost, so it is worth knowing which one you need.' },
      { h: '1. Can your team make everyday changes?' },
      { p: 'Try it. Change a phone number, add a page, swap a photograph. If that takes a developer, the problem is under the surface and a new look will not cure it. Lean towards a rebuild.' },
      { h: '2. Do people find it and then leave?' },
      { p: 'Healthy visitor numbers with few enquiries usually point to design and wording. The technology may be perfectly fine. Look at the pages where people drop out before you replace the whole thing.' },
      { h: '3. Is it slow everywhere, or on certain pages?' },
      { p: 'One slow page often has one cause, such as a huge video or a forgotten plugin. If every page is slow with nothing obvious to blame, the platform or hosting deserves a harder look.' },
      { h: '4. Has the business changed?' },
      { p: 'If you now sell different things to different people, the structure of the site is wrong, whatever it looks like. That is a redesign at least. Start with the page list and leave the colours for later.' },
      { h: '5. Is it safe to keep?' },
      { p: 'Software that no longer receives security updates is a risk that grows. If your platform or its key plugins have been abandoned, plan a rebuild while it is still your choice.' },
      { h: 'If you are still unsure' },
      { p: 'Choose the smaller job. A repair that takes two weeks teaches you what a six-month project should contain. It is much harder to go the other way.' },
    ],
  },
  {
    slug: 'move-website-without-losing-search-traffic',
    title: 'How to move to a new website without losing your search traffic',
    metaDescription:
      'A practical checklist for launching a new website safely: page lists, 301 redirects, sitemaps, Search Console and what to watch afterwards.',
    summary: 'A launch checklist: page lists, redirects, sitemaps and what to watch afterwards.',
    topic: 'Search',
    date: '2026-12-22',
    service: 'seo-services',
    body: [
      { p: 'A new website can wipe out years of search visibility in an afternoon. The usual cause is simple. Addresses change, nobody tells the search engines, and every link to the old pages leads nowhere.' },
      { h: 'Before you build' },
      { list: ['Export every address on the current site. Use the sitemap, your analytics and Search Console together, because each one misses something.', 'Mark the pages that bring in visitors or have links from other websites.', 'Decide what happens to each one: keep it, move it, merge it or retire it.'] },
      { p: 'If a page works, keep its address. The safest redirect is the one you never need.' },
      { h: 'While you build' },
      { p: 'Write a redirect list with two columns, old address and new address. Point each old page to the closest match. Sending everything to the home page feels tidy, but search engines may treat it as a missing page, and so will the person who clicked.' },
      { p: 'Use permanent redirects, known as 301s. Keep titles, headings and main content on your strongest pages close to what they were. Change the look now and rewrite later if you can.' },
      { p: 'Block the test version from search engines while you work, ideally with a password.' },
      { h: 'On launch day' },
      { list: ['Remove the block. Forgetting this is the most expensive small mistake in the business.', 'Test the redirect list, starting with the pages that matter most.', 'Submit the new sitemap in Google Search Console.', 'Check that forms, phone links and analytics work on a real phone.'] },
      { h: 'In the weeks after' },
      { p: 'Expect some movement. Look at the indexing report in Search Console for pages that are missing or blocked, and fix real errors as they appear. If one important page falls while the rest hold steady, look at its redirect first.' },
      { p: 'Keep the redirects in place for at least a year. Longer is better, and it costs almost nothing.' },
    ],
  },
  {
    slug: 'contact-forms-people-finish',
    title: 'Designing a contact form people actually finish',
    metaDescription:
      'Fewer fields, better labels and useful error messages. Practical rules for a contact form that brings in more complete enquiries.',
    summary: 'Fewer fields, better labels and error messages that help.',
    topic: 'Design',
    date: '2026-12-22',
    service: 'ui-ux-design',
    body: [
      { p: 'A contact form is the last few seconds of a long journey. Someone searched, compared, read your pages and decided to write to you. It deserves more care than the default plugin gives it.' },
      { h: 'Ask only what you need to reply' },
      { p: 'A name, a way to answer and what they want. Everything else can wait for the conversation. For each extra field, ask what you would do differently with the answer. If the honest reply is \u201cnothing yet\u201d, take it out.' },
      { h: 'Keep labels outside the box' },
      { p: 'Grey hints inside a field vanish as soon as someone types. People then have to delete their answer to remember the question. Put a permanent label above every field.' },
      { h: 'Accept the way people write' },
      { p: 'Phone numbers come with spaces, dashes and brackets. Let them. Tidying it up is the computer\u2019s job. Use the correct input type, so that phones show the right keyboard and can fill in saved details.' },
      { h: 'Say what is wrong and how to fix it' },
      { table: { head: ['Instead of', 'Write'], rows: [['Invalid input', 'Enter an email address, like name@example.com'], ['Required field', 'Tell us your name so we know who to reply to'], ['Error 500', 'Your message was not sent. Please email us instead']] } },
      { p: 'Show the message beside the field, in words as well as colour. Never clear what the person has already typed.' },
      { h: 'Be honest at the end' },
      { p: 'Say clearly whether the message was sent, and what happens next. If something failed, give another way to reach you. Then test the form yourself every month. Forms break quietly, and the first sign is often that nobody has written for a while.' },
    ],
  },
];

export const articleBySlug = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const readingMinutes = (a: Article) => {
  const words = a.body
    .map((b) => ('p' in b ? b.p : 'h' in b ? b.h : 'list' in b ? b.list.join(' ') : b.table.rows.flat().join(' ')))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
};
