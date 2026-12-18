// Site settings. Facts that appear on several pages live here so they change in one place.

export default {
  siteName: 'No Alumni',

  // Where the site is served from.
  // Preview (now): GitHub's project address, https://mattlafleur-cle.github.io/noalumni-site/, so every link
  // carries the /noalumni-site prefix. At switch-over to www.noalumni.com, set basePath to '' and
  // canonicalDomain to 'https://www.noalumni.com', and add the custom domain in Settings > Pages.
  basePath: '',
  canonicalDomain: 'https://www.noalumni.com',
  // Absolute origin used for share images and structured data while there is no canonical domain yet.
  previewOrigin: 'https://mattlafleur-cle.github.io',

  // Search indexing stays OFF during the preview so it never competes with the live Wix site.
  // Every page carries noindex until this is true (which requires canonicalDomain).
  allowIndexing: true, // Turned on 2026-11-13 at launch (Matt).

  // IndexNow key: public by design. The build publishes it as /<key>.txt so search engines (Bing and others,
  // which also feed ChatGPT search and Copilot) can confirm change notifications come from this site.
  indexNowKey: '95e42adafb792e1a40c282af42025672',

  founded: '2023',
  // How the organization describes itself to search and answer engines (structured data, llms.txt).
  summary: 'No Alumni is a national community, movement, and network based in Northeast Ohio, established in 2023, that celebrates every path to success, including the skilled trades and other careers that do not require a college degree. No Alumni also helps businesses, schools, and organizations with AI consulting, training and upskilling, The 6 Types of Working Genius, and workplace culture consulting, for clients and companies across the United States and around the world.',
  // Home base and reach (Matt, 2026-11-13): based in Northeast Ohio, with clients across the globe.
  location: { region: 'Northeast Ohio', state: 'OH', country: 'US' },
  areaServedLine: 'Based in Northeast Ohio, working with clients and companies across the country and around the world.',

  tagline: 'A national community and movement celebrating every path to success, and helping teams and organizations thrive.',

  booking: {
    call: 'https://fantastical.app/mattlafleur/new-game-readiness-assessment', // "Schedule a quick call" on the Wix home page
    intro: 'https://fantastical.app/mattlafleur/no-alumni-intro', // the Wix /book-online page forwards here
    // /onward "Book a next-steps conversation" button. Matt is building a dedicated Cal.com event (2026-12-15);
    // paste its link here. Until then the button uses the call link above.
    onward: '',
  },

  contact: {
    email: 'connect@noalumni.com',
    phone: '216-550-4689',
  },

  // Form destinations (Formspree). The calculator endpoint is the one the Wix calculator already used.
  // The contact form reuses it for now (submissions are labeled "Website contact form"); a separate
  // Formspree form can replace it later without other changes.
  forms: {
    calculator: 'https://formspree.io/f/xzepjdvq',
    contact: 'https://formspree.io/f/xzepjdvq',
  },

  // Site analytics: Cloudflare Web Analytics (free, no cookies, no personal data). Paste the site token from
  // dash.cloudflare.com > Analytics & Logs > Web Analytics to turn it on. Empty means no analytics script at all.
  analytics: { cloudflareToken: '' },

  shopUrl: 'https://noalumni.shop/',
  eventsUrl: 'https://www.eventbrite.com/o/no-alumni-121363530237',
  workingGeniusAssessmentUrl: 'https://myformflow.io/no-alumni/workinggenius',
  trustpilotUrl: 'https://www.trustpilot.com/review/noalumni.com',

  podcast: {
    name: 'New Game Old Game',
    description: 'The No Alumni podcast: real stories from people who took a different path.',
  },

  socials: [
    { name: 'Facebook', url: 'https://www.facebook.com/share/1G2vV5yt9T/?mibextid=wwXIfr' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/no-alumni/' },
    { name: 'YouTube', url: 'https://www.youtube.com/@NewGameOldGame' },
    { name: 'Spotify', url: 'https://open.spotify.com/show/6qaP0hZ1FRLQagyIPeHW8x' },
    { name: 'Apple Podcasts', url: 'https://podcasts.apple.com/us/podcast/new-game-old-game/id1862546674' },
  ],

  // Short links kept from the Wix site. Each becomes a tiny noindex page that forwards to the target.
  // GitHub Pages paths are case-sensitive, so printed event links get an uppercase alias too.
  redirects: [
    { from: 'jma', to: 'https://results.noalumni.com/jma/start' },
    { from: 'JMA', to: 'https://results.noalumni.com/jma/start' },
    { from: 'ppa', to: 'https://results.noalumni.com/ppa/start' },
    { from: 'PPA', to: 'https://results.noalumni.com/ppa/start' },
    { from: 'commodore', to: 'https://results.noalumni.com/commodore/' },
    { from: 'commodore-2027', to: 'https://results.noalumni.com/commodore-2027/', title: 'Working Genius Partnership | Commodore x No Alumni', description: 'Building on the Aruba session: Working Genius for Commodore\'s whole team, in three 12-month investment options.' },
    { from: 'bni-leaders', to: 'https://results.noalumni.com/bni-leaders/', title: 'Working Genius for BNI Leaders | No Alumni and Maple Creek Advisors', description: 'A three-hour Working Genius session for BNI area leaders from Kentucky, Ohio, and Indiana on January 22, 2027, from No Alumni and Maple Creek Advisors.' },
    { from: 'carlos', to: 'https://results.noalumni.com/carlos/', title: 'Working Genius for Sana Medical | No Alumni and Maple Creek Advisors', description: 'A Working Genius team session proposal for Sana Medical, prepared for Prof. Dr. Carlos Van Mieghem by No Alumni and Maple Creek Advisors.' },
    { from: 'c', to: 'https://results.noalumni.com/commodore-results/', title: 'Your Working Genius Results | Commodore Aruba Team Retreat', description: 'Commodore team: enter your last name to download your Working Genius results.' },
    { from: 'podcast', to: '/new-game-old-game/' },
    { from: 'newgameoldgame', to: '/new-game-old-game/' },
    { from: 'book-online', to: 'https://fantastical.app/mattlafleur/no-alumni-intro' },
    // Retired Wix pages: send old links somewhere useful instead of a dead end.
    { from: 'copy-of-view-merch', to: '/shop/' },
    { from: 'individual-join', to: '/contact-us/' },
    { from: 'individualjoin', to: '/contact-us/' },
    { from: 'business-join', to: '/contact-us/' },
    { from: 'businessjoin', to: '/contact-us/' },
    { from: 'employer-join', to: '/contact-us/' },
    { from: 'employerjoin', to: '/contact-us/' },
  ],
};
