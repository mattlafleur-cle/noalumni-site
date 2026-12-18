// Page content. Copy is carried over from the Wix site (captured 2026-11-13), with em dashes removed,
// casing cleaned up, and light structure added. Each page: { key, path, title, description, body }.
import { esc, faqSection, siteUrl, areaServed, ver, noSlot } from './layout.mjs';
import { onwardPage } from './onward.mjs';
import { growthPages, TYPES, INDUSTRIES, podcastPage, mapleCreekPage, mapleWgPage } from './growth.mjs';
import { conciergeCasePage, caseCard } from './case-studies.mjs';
import { reviews, trustpilot, clients, surveyStats, surveyQuotes, featuredQuotes, namedQuotes } from './reviews.mjs';

const typesList = [
  ['W', 'Wonder', 'Pondering the possibility of greater potential and opportunity.'],
  ['I', 'Invention', 'Creating original and novel ideas and solutions.'],
  ['D', 'Discernment', 'Using intuition and instinct to evaluate ideas and plans.'],
  ['G', 'Galvanizing', 'Rallying and inspiring people to act around an idea.'],
  ['E', 'Enablement', 'Giving people the support and help they need.'],
  ['T', 'Tenacity', 'Pushing projects and tasks through to completion.'],
];

const offers = [
  {
    id: 'ai',
    tag: 'AI',
    name: 'AI consulting, coaching, and services',
    body: 'We help organizations turn AI into real results. From identifying practical use cases to building custom workflows and training your team, we make AI simple, ethical, and effective, so you can work smarter and stay ahead.',
  },
  {
    id: 'training',
    tag: 'Upskilling',
    name: 'Certifications, training, and upskilling',
    body: 'We provide engaging programs that build practical skills for today’s workforce and tomorrow’s opportunities. Through certifications, workshops, and tailored training, we help individuals and teams grow their capabilities, boost performance, and stay competitive in a changing world.',
  },
  {
    id: 'community',
    tag: 'Community',
    name: 'Partner and marketplace community',
    body: 'Our community connects learners, professionals, and organizations in a shared space for growth. It’s where ideas, opportunities, and resources come together, helping people discover new pathways, collaborate across industries, find great talent, and unlock career and business potential.',
  },
  {
    id: 'working-genius',
    tag: 'Team energy',
    name: 'The 6 Types of Working Genius',
    body: 'We use the Working Genius framework to help individuals and teams discover their natural strengths, reduce frustration, and get more done with greater joy. It gives your team a common language for collaboration, showing where each person thrives in the stages of work, so teams can work smarter, faster, and more effectively together.',
    more: '/working-genius/',
  },
  {
    id: 'culture',
    tag: 'Culture',
    name: 'Workplace culture consulting',
    body: 'We partner with organizations to design healthier, more effective workplace cultures. Through practical tools and tailored strategies, we help teams build trust, improve communication, and align around shared values, creating environments where people thrive and performance follows.',
    more: '/drag-calculator/',
    moreLabel: 'See what turnover is costing you',
  },
];

// Team, in the order Matt set on 2026-11-13. Dave's email link pointed to matt@ on Wix; fixed here.
export const team = [
  { id: 'greg-snyder', title: 'Chief Executive Officer and Facilitation Master', name: 'Greg Snyder', email: 'greg@noalumni.com', photo: '/assets/team/greg.webp' },
  { id: 'matt-lafleur', title: 'Chief Integrator and Absolute Financial Clarity', name: 'Matt LaFleur', email: 'matt@noalumni.com', photo: '/assets/team/matt.webp' },
  { id: 'dave-hall', title: 'Director of Design & Artistry', name: 'Dave Hall', email: 'dave@noalumni.com', photo: '/assets/team/dave.webp' },
  { id: 'josh-muller', title: 'Chief Visionary and Business Coach', name: 'Josh Muller', email: 'josh@noalumni.com', photo: '/assets/team/josh.webp' },
  { id: 'nolan-snyder', title: 'Director of Operations & Partnerships', name: 'Nolan Snyder', email: 'nolan@noalumni.com', photo: '/assets/team/nolan.webp' },
];

const offerList = 'AI consulting, coaching, and services; certifications, training, and upskilling; a partner and marketplace community; The 6 Types of Working Genius; and workplace culture consulting';

const FAQ = {
  home: [
    ['What is No Alumni?', 'No Alumni is a national community, movement, and network based in Northeast Ohio, established in 2023, that celebrates every path to success. We promote, illuminate, and equip skilled workers, entrepreneurs, and changemakers, and we help businesses, schools, and organizations build cultures where people thrive.'],
    ['Is No Alumni against college?', 'No. We are not anti-college; we are pro-options. College is not for everyone, and that is okay. We believe everyone deserves a seat at the table and that every path, including the skilled trades and other non-college careers, has value.'],
    ['Where is No Alumni based?', 'No Alumni is based in Northeast Ohio. We work with clients and companies across the United States and around the world.'],
    ['Who is No Alumni for?', 'No Alumni is for the builders, creators, leaders, and dreamers who follow a different path, whether you are in the field, on the jobsite, or leading a team. It is also for employers, schools, and organizations that want to attract, develop, and keep great people.'],
    ['What services does No Alumni offer?', `No Alumni offers ${offerList}. Each is tailored to the organization, from a single workshop to an ongoing partnership.`],
    ['How do I get started with No Alumni?', 'Schedule a quick call or email connect@noalumni.com. We will talk about your team, school, or organization and suggest a practical next step.'],
  ],
  offer: [
    ['How does No Alumni help organizations use AI?', 'We help organizations turn AI into real results: identifying practical use cases, building custom workflows, and training teams, so AI is simple, ethical, and effective.'],
    ['What training and certifications does No Alumni provide?', 'We provide certifications, workshops, and tailored training that build practical skills, including soft skills, digital marketing, financial literacy, and AI-powered learning, along with microcredentials and hybrid training.'],
    ['What is workplace culture consulting?', 'Workplace culture consulting helps an organization design a healthier, more effective culture. We use practical tools and tailored strategies to help teams build trust, improve communication, and align around shared values.'],
    ['What is the No Alumni partner and marketplace community?', 'It connects learners, professionals, and organizations in one place for growth, so people can discover new pathways, collaborate across industries, find great talent, and unlock career and business potential.'],
    ['Which No Alumni service is right for my organization?', 'Most organizations start with a short conversation about where work gets stuck, then choose a service that fits. You can also use the free Turnover Drag Calculator to see what turnover may be costing you.'],
  ],
  wg: [
    ['What are the 6 Types of Working Genius?', 'The six types are Wonder (pondering greater potential and opportunity), Invention (creating original ideas and solutions), Discernment (evaluating ideas and plans using intuition and instinct), Galvanizing (rallying people to act), Enablement (giving people the support and help they need), and Tenacity (pushing work through to completion).'],
    ['What is the difference between a working genius, a competency, and a frustration?', 'Each person has two areas of working genius that give them energy and joy, two working competencies they can do fairly well for a while, and two working frustrations that drain their energy.'],
    ['Who created The 6 Types of Working Genius?', 'The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. No Alumni uses it with teams and organizations.'],
    ['How do I take the Working Genius assessment?', 'Use the Take the assessment button on this page. After you finish, we can walk you through your results, or map your whole team.'],
    ['How does Working Genius help reduce turnover?', 'When people spend more of their day on work that gives them energy, they are more engaged and less likely to burn out. A team map shows where work stalls, which geniuses are missing, and who can take on what.'],
  ],
  who: [
    ['What is the mission of No Alumni?', 'Our mission is to promote, illuminate, and equip. We promote the voices of people who chose a different path, illuminate real stories of how they got where they are, and equip people and businesses with tools, training, and community resources.'],
    ['Who is on the No Alumni team?', 'No Alumni was co-founded by Greg Snyder, Matt LaFleur, and Dave Hall. The team includes Greg Snyder, Matt LaFleur, Dave Hall, Josh Muller, and Nolan Snyder.'],
    ['When was No Alumni founded?', 'No Alumni was established in 2023.'],
    ['Where does No Alumni work?', 'No Alumni is based in Northeast Ohio and works with clients and companies across the United States and around the world.'],
    ['How can I get involved with No Alumni?', 'Follow us on social media, listen to the New Game Old Game podcast, wear No Alumni gear, or contact us to book a speaker, bring our message to your school, or start a conversation with your business or team.'],
  ],
  contact: [
    ['How do I contact No Alumni?', 'Email connect@noalumni.com, call 216-550-4689, use the form on this page, or schedule a quick call online.'],
    ['Can I book a No Alumni speaker?', 'Yes. Contact us to book a speaker for your event, school, or organization.'],
    ['Does No Alumni work with schools?', 'Yes. Contact us to bring our message to your school or career-tech program, or to talk about training and workforce development for students.'],
  ],
  work: [
    ['What do clients say about No Alumni?', `No Alumni has a ${trustpilot.score} out of 5 rating on Trustpilot from ${trustpilot.count} reviews (as of ${trustpilot.asOf}), and in anonymous surveys from two recent events, ${surveyStats.pctFiveLabel.toLowerCase()} of participants rated their session 5 out of 5 for usefulness and every rating was a 4 or 5. Reviewers most often mention clearer teamwork and communication, a better understanding of what energizes and drains each person, and Greg Snyder's practical, easygoing facilitation.`],
    ['What kinds of organizations has No Alumni worked with?', 'Reviewers include a small construction company that has worked with No Alumni for over a year, a physical therapy practice that used Working Genius to hire, office teams, community organizations, and families.'],
    ['Where do the reviews and comments on this page come from?', 'The client reviews come from No Alumni’s public Trustpilot profile at trustpilot.com/review/noalumni.com, where you can read every review in full. The participant comments come from anonymous surveys sent after sessions, quoted word for word. The named workshop quote is shared word for word with the participant’s written permission.'],
  ],
  calc: [
    ['How much does employee turnover cost?', 'Published benchmarks put the cost of replacing an employee at roughly 50% to 200% of their annual salary, depending on the role level (SHRM and Gallup), and as high as 213% for executives (Center for American Progress). Those figures cover replacement cost only, so the real cost is usually higher.'],
    ['How does the Turnover Drag Calculator estimate the cost?', 'It multiplies the number of people who left in the past 12 months by their average annual pay, then applies a replacement-cost range for the typical role level: 50% to 75% for entry-level or hourly roles, 30% to 50% for teachers and instructional staff, 100% to 150% for mid-level, skilled trade, or technical roles, 150% to 200% for management or specialized roles, and 200% to 213% for executives.'],
    ['What does the turnover estimate leave out?', 'The estimate covers replacement cost only. It leaves out lost productivity, customer impact, and management time, and in schools, lost instructional continuity and the effect on students.'],
    ['What can an organization do to reduce turnover costs?', 'Most of the cost traces back to team misalignment, unclear roles, and communication friction rather than a shortage of talent. A readiness assessment shows where the cost is coming from, and a team workshop such as Working Genius addresses it directly.'],
    ['Is the Turnover Drag Calculator free?', 'Yes. The calculator is free. Enter four things about your team to see the estimated range, then share your email if you want the next step we would recommend.'],
  ],
};

const stars = '<span class="stars" aria-hidden="true">★★★★★</span>';
const reviewCard = (r) => `<figure class="review"><figcaption><span class="tag">${r.topic}</span>${stars}</figcaption><blockquote><p class="review-title">${esc(r.title)}</p><p>${esc(r.text)}</p></blockquote><p class="review-src">${r.date} · <a href="${r.url}" rel="noopener">Read on Trustpilot</a></p></figure>`;
const quoteStrip = (list) => `<div class="grid grid-3">${list.map((r) => `<figure class="pull"><blockquote><p>“${esc(r.pull)}”</p></blockquote><figcaption>${r.topic} · <a href="${r.url}" rel="noopener">Trustpilot review, ${r.date}</a></figcaption></figure>`).join('')}</div>`;

const initials = (n) => n.split(' ').map((p) => p[0]).join('');

const ctaBand = (site, link, heading = 'Ready to start a conversation?', text = 'Book a speaker, bring our message to your school, or talk with us about your business or team.') => `
<section class="section-tight">
  <div class="wrap">
    <div class="band">
      <h2>${heading}</h2>
      <p class="lead">${text}</p>
      <div class="btn-row">
        <a class="btn btn-fill" href="${site.booking.call}" rel="noopener">Schedule a quick call</a>
        <a class="btn btn-outline" href="${link('/contact-us/')}">Contact us</a>
      </div>
      ${noSlot(site)}
    </div>
  </div>
</section>`;

export function pages(site, link) {
  const base = siteUrl(site);
  const org = { '@id': `${base}/#organization` };
  const service = (o, url) => ({ '@type': 'Service', '@id': `${url}#${o.id}`, name: o.name.charAt(0).toUpperCase() + o.name.slice(1), description: o.body, provider: org, areaServed: areaServed(site), url: `${url}#${o.id}` });
  const home = {
    key: 'home',
    crumb: 'Home',
    faq: FAQ.home,
    path: '/',
    title: 'No Alumni | Celebrating Alternative Career Paths and Vocational Joy',
    description: 'No Alumni celebrates skilled trades, modern work, and every path to success, and helps organizations build cultures where people thrive.',
    body: `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <p class="eyebrow">Est. 2023 · Based in Northeast Ohio · Working worldwide</p>
      <h1>We modernize culture for people, education, and business.</h1>
      <p class="lead">College isn’t for everyone, and that’s okay. We celebrate every path to success and help teams, schools, and organizations build workplaces where people do their best work.</p>
      <div class="btn-row">
        <a class="btn btn-fill" href="${site.booking.call}" rel="noopener">Schedule a quick call</a>
        <a class="btn btn-outline" href="${link('/what-we-offer/')}">What we offer</a>
      </div>
    </div>
    <img class="hero-mark" src="${link('/assets/brand/badge.webp')}" alt="No Alumni badge, established 2023" width="240" height="240">
  </div>
</section>

<section class="section section-alt">
  <div class="wrap split">
    <div>
      <p class="eyebrow">Who we are</p>
      <h2>A community redefining what success looks like.</h2>
    </div>
    <div>
      <p>A national community, movement, and network based in Northeast Ohio, working with people and companies across the country and around the world. Whether you’re in the field, on the jobsite, or leading a team, you belong here.</p>
      <p>We’re here to promote, illuminate, and equip the next generation of skilled workers, entrepreneurs, and changemakers. We celebrate all paths to success and provide the tools to thrive in a modern, evolving workforce.</p>
      <p><strong>Our community needs you, and you are welcome here.</strong></p>
      <a class="card-link" href="${link('/who-we-are/')}">Our story and our team</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <p class="eyebrow">What we offer</p>
    <h2>New game expertise, tailored to your organization.</h2>
    <p class="lead">AI, culture, and productivity: just what your team needs.</p>
    <div class="grid grid-3">
      ${offers.slice(0, 3).map((o) => `<a class="card card-plain" href="${link(`/what-we-offer/#${o.id}`)}"><span class="tag">${o.tag}</span><h3>${o.name}</h3><p>${o.body.split('. ')[0]}.</p></a>`).join('\n      ')}
    </div>
    <div class="grid grid-2 grid-gap">
      ${offers.slice(3).map((o) => `<a class="card card-plain" href="${link(`/what-we-offer/#${o.id}`)}"><span class="tag">${o.tag}</span><h3>${o.name}</h3><p>${o.body.split('. ')[0]}.</p></a>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap split">
    <div>
      <p class="eyebrow">Free tool</p>
      <h2>What is turnover actually costing you?</h2>
      <p>Hiring and retention friction shows up as a number long before it shows up as a crisis. Enter four things about your team and see the range, along with a practical next step.</p>
      <a class="btn btn-outline" href="${link('/drag-calculator/')}">Try the Turnover Drag Calculator</a>
    </div>
    <div>
      <p class="eyebrow">Our story</p>
      <h3>Founded for the builders, creators, leaders, and dreamers.</h3>
      <p>No Alumni was founded for the people who follow a different path and still find success, purpose, and pride in their work. We exist to celebrate those journeys, share real stories, and prove that every path has value. Together, we promote opportunities, illuminate voices, and equip individuals and businesses to thrive.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div>
      <p class="eyebrow">Rep the movement</p>
      <h2>Wear your path with pride.</h2>
      <p>Hoodies, heavyweight tees, trucker hats, beanies, stickers, and more, made on demand to avoid waste.</p>
      <a class="btn btn-outline" href="${site.shopUrl}" rel="noopener">Shop No Alumni gear</a>
    </div>
    <div>
      <div class="listen-head"><img class="listen-icon" src="${link('/assets/podcast/icon.webp')}" alt="" width="88" height="88" loading="lazy"><div><p class="eyebrow">Listen</p>
      <h2>New Game Old Game</h2></div></div>
      <p>The No Alumni podcast: honest conversations about work, skills, and careers, and why the old rules no longer add up.</p>
      <p><a class="card-link" href="${link('/new-game-old-game/')}">Explore the show and the Old Game vs. New Game framework</a></p>
      <div class="btn-row">
        <a class="btn btn-outline btn-small" href="${site.socials.find((s) => s.name === 'Spotify').url}" rel="noopener">Spotify</a>
        <a class="btn btn-outline btn-small" href="${site.socials.find((s) => s.name === 'Apple Podcasts').url}" rel="noopener">Apple Podcasts</a>
        <a class="btn btn-outline btn-small" href="${site.socials.find((s) => s.name === 'YouTube').url}" rel="noopener">YouTube</a>
      </div>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <p class="eyebrow">No Alumni in the wild</p>
    <h2>Every path, repped proudly</h2>
    <div class="wild-strip">
      <a href="${link('/shop/#in-the-wild')}"><img src="${link('/assets/photos/fan-apprentice-hardhat.webp')}" width="480" height="640" loading="lazy" alt="A young construction apprentice smiling at a hard hat with a No Alumni sticker"></a>
      <a href="${link('/shop/#in-the-wild')}"><img src="${link('/assets/photos/fan-na-hat.webp')}" width="640" height="640" loading="lazy" alt="A smiling young man wearing a No Alumni trucker hat"></a>
      <a href="${link('/shop/#in-the-wild')}"><img src="${link('/assets/photos/greg-drywall.webp')}" width="480" height="640" loading="lazy" alt="Greg Snyder as a young man finishing drywall"></a>
      <a href="${link('/shop/#in-the-wild')}"><img src="${link('/assets/photos/fan-studio.webp')}" width="640" height="480" loading="lazy" alt="A musician in his studio pointing to his No Alumni shirt"></a>
    </div>
    <a class="btn btn-outline" href="${link('/shop/#in-the-wild')}">See the community</a>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <p class="eyebrow">What clients say</p>
    <h2>Real teams. Real results.</h2>
    <p class="lead">Teams in trades, healthcare, real estate, transportation, and education. ${trustpilot.score} out of 5 on Trustpilot, and at two recent events, ${surveyStats.pctFiveLabel.toLowerCase()} of participants rated their session 5 out of 5.</p>
    ${quoteStrip([reviews[0], reviews[1], reviews[4]])}
    <a class="btn btn-outline" href="${link('/our-work/')}">See our work</a>
  </div>
</section>
${faqSection(FAQ.home)}
${ctaBand(site, link, 'Get in touch', `For inquiries and partnerships, schedule a quick call or email us at <a href="mailto:${site.contact.email}">${site.contact.email}</a>.`)}
`,
  };

  const whatWeOffer = {
    key: 'what-we-offer',
    crumb: 'What We Offer',
    schema: offers.map((o) => service(o, `${base}/what-we-offer/`)),
    faq: FAQ.offer,
    path: '/what-we-offer/',
    title: 'What We Offer | No Alumni',
    description: 'AI consulting, training and upskilling, a partner community, Working Genius, and workplace culture consulting from No Alumni.',
    body: `
<section class="hero">
  <div class="wrap narrow">
    <p class="eyebrow">What we offer</p>
    <h1>New game expertise for your team.</h1>
    <p class="lead">Five ways we help people, schools, and businesses work smarter, keep good people, and grow.</p>
    <ul class="pillars">
      <li><strong>AI</strong>Practical tools, done right.</li>
      <li><strong>Culture</strong>Trust, clarity, and shared values.</li>
      <li><strong>Productivity</strong>The right people on the right work.</li>
    </ul>
  </div>
</section>
<section class="section-tight">
  <div class="wrap grid">
    ${offers.map((o) => `<article class="card" id="${o.id}"><span class="tag">${o.tag}</span><h2 class="card-h">${o.name}</h2><p>${o.body}</p>${o.more ? `<a class="card-link" href="${link(o.more)}">${o.moreLabel || 'Learn more'}</a>` : ''}</article>`).join('\n    ')}
  </div>
</section>
${faqSection(FAQ.offer)}
${ctaBand(site, link, 'Not sure where to start?', 'Tell us about your team in a short call. You’ll leave with a practical next step, whether or not we ever work together.')}
`,
  };

  const workingGenius = {
    key: 'working-genius',
    crumb: 'Working Genius',
    schema: [{ '@type': 'Service', '@id': `${base}/working-genius/#service`, name: 'The 6 Types of Working Genius assessments, team maps, and workshops', serviceType: 'Team development', description: 'Working Genius assessments for individuals and teams, team maps that show where work stalls and which geniuses are missing, and working sessions that turn the results into real changes in roles and handoffs.', provider: org, areaServed: areaServed(site), url: `${base}/working-genius/` }],
    faq: FAQ.wg,
    path: '/working-genius/',
    title: 'The 6 Types of Working Genius | No Alumni',
    description: 'Working Genius helps teams find their natural strengths, reduce frustration, and build an engaged workforce, no degree required. Take the assessment.',
    body: `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <p class="eyebrow">Team energy</p>
      <h1>The 6 Types of Working Genius</h1>
      <p class="lead">In today’s world of high turnover and disengagement, the Working Genius framework helps companies build a thriving, empowered workforce. No degree required.</p>
      <div class="btn-row">
        <a class="btn btn-fill" href="${site.workingGeniusAssessmentUrl}" rel="noopener">Take the assessment</a>
        <a class="btn btn-outline" href="${link('/contact-us/')}">Explore partnerships</a>
      </div>
    </div>
    <figure class="cert-badge"><img src="${link('/assets/brand/working-genius-certified.webp')}" width="400" height="400" alt="The 6 Types of Working Genius Certified badge"><figcaption>Certified and licensed to facilitate The 6 Types of Working Genius</figcaption></figure>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <h2>What is Working Genius?</h2>
    <p class="lead">A proven framework that helps individuals and teams identify their natural talents across six types of work, helping build stronger, more engaged workplaces. Each person has two areas of genius that give them energy, and two areas of frustration that drain it.</p>
    <ul class="types">
      ${TYPES.map((t) => `<li><a class="type-link" href="${link(`/working-genius/${t.slug}/`)}"><b><span class="letter" aria-hidden="true">${t.letter}</span>${t.name}</b><span class="def">${t.short}</span></a></li>`).join('\n      ')}
    </ul>
    <div class="btn-row grid-gap">
      <a class="btn btn-fill" href="${link('/team-map/')}">Build your free team map</a>
      <a class="btn btn-outline" href="${link('/speaking/')}">Bring Working Genius to your group</a>
    </div>
    <p class="muted grid-gap"><a href="${link('/maple-creek/working-genius/')}">Working Genius facilitation and training with No Alumni and Maple Creek Advisors</a>.</p>
    <p class="muted">Working Genius for ${INDUSTRIES.map((i) => `<a href="${link(`/working-genius/${i.slug}/`)}">${i.crumb.toLowerCase()}</a>`).join(', ')}.</p>
  </div>
</section>
<section class="section">
  <div class="wrap grid grid-2">
    <div>
      <h2>Why it works</h2>
      <ul class="checks">
        <li>Tailored learning with real-world application</li>
        <li>Proven tools for talent retention and satisfaction</li>
        <li>Hands-on training that actually works</li>
        <li>A culture-first mindset that supports every level, from apprentice to executive</li>
      </ul>
    </div>
    <div class="card">
      <h2 class="card-h">What we offer</h2>
      <ul>
        <li><strong>Training programs:</strong> soft skills, digital marketing, and financial literacy.</li>
        <li><strong>Assessments and frameworks:</strong> Working Genius, DiSC, Myers-Briggs, and more.</li>
        <li><strong>Retention and wellness initiatives:</strong> create positive, resilient cultures.</li>
        <li><strong>Tech and education:</strong> AI-powered learning, hybrid training, SEO, and more.</li>
        <li><strong>Strategic growth:</strong> microcredentials and business partnerships.</li>
      </ul>
    </div>
  </div>
</section>
${faqSection(FAQ.wg, 'Working Genius questions')}
${ctaBand(site, link, 'Bring Working Genius to your team.', 'Start with the assessment, or talk with us about a team map and a working session built around your results.')}
`,
  };

  const whoWeAre = {
    key: 'who-we-are',
    crumb: 'Who We Are',
    faq: FAQ.who,
    pageType: 'AboutPage',
    path: '/who-we-are/',
    title: 'Who We Are | No Alumni',
    description: 'No Alumni challenges the idea that college is the only path to a meaningful life. Meet the movement, our mission, and the faces of No Alumni.',
    body: `
<section class="hero">
  <div class="wrap narrow">
    <p class="eyebrow">Who we are</p>
    <h1>You are not less than. We are No Alumni.</h1>
    <p class="lead">No Alumni was created to challenge the idea that college is the only, or best, path to a successful, meaningful life.</p>
    <p>For too long, the trades and other non-college careers have been overlooked, undervalued, and misunderstood. Many people, especially young adults, have been made to feel “less than” because they didn’t follow a traditional academic route. We know that feeling, and we’re here to rewrite the narrative.</p>
    <p>At No Alumni, we exist to build a movement. A lifestyle. A community.</p>
    <p>Because the world doesn’t run without skilled labor, without hands-on work, without people who learn by doing. Whether you’re laying concrete, managing a team, fixing HVAC systems, running a crew, or starting your own business, your story deserves to be told.</p>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <p class="eyebrow">Our mission</p>
    <h2>Promote. Illuminate. Equip.</h2>
    <div class="grid grid-3 trio">
      <div class="card"><h3>Promote</h3><p>We spotlight the current state of the workforce and elevate the voices of those who’ve chosen a different path, one rooted in grit, skill, and purpose.</p></div>
      <div class="card"><h3>Illuminate</h3><p>We share real stories from real people, not just where they are now, but how they got there. From fast food to foreman. Apprentice to entrepreneur. These stories inspire, unite, and give others the courage to take the first step.</p></div>
      <div class="card"><h3>Equip</h3><p>We provide tools, training, and community resources that help people grow. Whether it’s through soft skills, technical learning, or workplace development, we’re here to help individuals and businesses thrive.</p></div>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <p class="eyebrow">The many faces of No Alumni</p>
    <h2>We need you to join us.</h2>
    <p class="lead">An expert, eclectic, and specialized team of leaders, innovators, and practitioners who bring diverse strengths together to inspire tomorrow’s workforce and redefine what’s possible.</p>
    <div class="people">
      ${team.map((p) => `<div class="person" id="${p.id}">${p.photo ? `<img class="avatar" src="${link(p.photo)}" alt="${esc(p.name)}" width="120" height="120" loading="lazy">` : `<div class="avatar" aria-hidden="true">${initials(p.name)}</div>`}<h3>${esc(p.name)}</h3>${['greg-snyder', 'matt-lafleur', 'dave-hall'].includes(p.id) ? '<span class="cofounder">Co-founder</span>' : ''}<p class="role">${esc(p.title)}</p><a href="mailto:${p.email}?subject=Email%20from%20Website">${p.email}</a></div>`).join('\n      ')}
    </div>
    <p class="wild-link"><a href="${link('/shop/#in-the-wild')}">See No Alumni in the wild: the apprentices, tradespeople, and fans who rep the movement →</a></p>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap narrow">
    <h2>More than a movement</h2>
    <p class="lead">No Alumni is for the ones who didn’t fit (or still don’t fit) the mold. It’s for the ones proving, every single day, that hard work, heart, and hustle still matter.</p>
    <p>We’re not anti-college. We’re pro-options. We’re pro everyone having a seat at the table. And we believe every story has value.</p>
    <a class="btn btn-fill" href="${link('/contact-us/')}">Get involved</a>
  </div>
</section>
${faqSection(FAQ.who, 'About No Alumni')}
`,
  };

  const contact = {
    key: 'contact-us',
    crumb: 'Contact Us',
    faq: FAQ.contact,
    pageType: 'ContactPage',
    path: '/contact-us/',
    title: 'Contact Us | No Alumni',
    description: 'Book a speaker, bring the No Alumni message to your school, or start a conversation with your business or team. Email, call, or schedule a time.',
    body: `
<section class="hero">
  <div class="wrap grid grid-2">
    <div>
      <p class="eyebrow">Contact us</p>
      <h1>Let’s connect.</h1>
      <ul class="arrows">
        <li>Follow us on social media for stories, updates, and upcoming events.</li>
        <li>Shop No Alumni gear and wear your path with pride.</li>
        <li>Contact us to book a speaker, bring our message to your school, or start a conversation with your business or team.</li>
      </ul>
      <p class="lead">You don’t need a degree to make a difference. You just need a spark.</p>
    </div>
    <div>
      <form class="calc" id="contactForm" action="${site.forms.contact}" method="POST">
        <h2 class="card-h">Send us a message</h2>
        <div class="calc-grid">
          <div class="field"><label for="cf-first">First name</label><input id="cf-first" name="first_name" autocomplete="given-name" required></div>
          <div class="field"><label for="cf-last">Last name</label><input id="cf-last" name="last_name" autocomplete="family-name" required></div>
        </div>
        <div class="field"><label for="cf-email">Email</label><input id="cf-email" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="cf-msg">Message</label><textarea id="cf-msg" name="message" rows="5" required></textarea></div>
        <input type="hidden" name="_subject" value="Website contact form">
        <input type="hidden" name="source" value="Contact page">
        <div class="hp" aria-hidden="true"><label for="cf-gotcha">Leave this empty</label><input id="cf-gotcha" type="text" name="_gotcha" tabindex="-1" autocomplete="off"></div>
        <button class="btn btn-fill" type="submit">Send</button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </div>
</section>
<section class="section-tight">
  <div class="wrap">
    <ul class="contact-list grid grid-3">
      <li><span class="k">Email</span><a href="mailto:${site.contact.email}?subject=Email%20from%20No%20Alumni%20Website">${site.contact.email}</a></li>
      <li><span class="k">Phone</span><a href="tel:+1${site.contact.phone.replace(/\D/g, '')}">${site.contact.phone}</a></li>
      <li><span class="k">Talk with us</span><a href="${site.booking.call}" rel="noopener">Schedule a quick call</a></li>
    </ul>
    ${noSlot(site)}
  </div>
</section>
${faqSection(FAQ.contact)}
`,
  };

  const shop = {
    key: 'shop',
    crumb: 'Shop',
    path: '/shop/',
    title: 'Shop No Alumni Gear | No Alumni',
    description: 'No Alumni hoodies, heavyweight tees, trucker hats, beanies, and stickers, made on demand to avoid waste. Rep the movement.',
    body: `
<section class="hero">
  <div class="wrap narrow">
    <p class="eyebrow">Shop</p>
    <h1>Rep the movement.</h1>
    <p class="lead">Our No Alumni shop carries comfy hoodies, heavyweight tees, trucker hats, beanies, stickers, and more, made on demand to avoid waste.</p>
    <p>Most apparel runs unisex with sizes up to 4XL. Our hoodies have a slimmer fit, so consider sizing up. Built for everyday wear.</p>
    <a class="btn btn-fill" href="${site.shopUrl}" rel="noopener">Visit the shop</a>
  </div>
</section>
<section class="section section-alt" id="in-the-wild">
  <div class="wrap">
    <p class="eyebrow">No Alumni in the wild</p>
    <h2>Every path, repped proudly</h2>
    <p class="lead">Apprentices, tradespeople, creatives, and the clients we work with. These are real people who wear the brand because they believe every path to success deserves respect.</p>
    <div class="wild">
      <figure class="wild-item"><img src="${link('/assets/photos/fan-apprentice-hardhat.webp')}" width="480" height="640" loading="lazy" alt="A young construction apprentice in a safety vest smiling at a hard hat with a No Alumni sticker on a jobsite"><figcaption>Hard hats, safety vests, and a No Alumni sticker</figcaption></figure>
      <figure class="wild-item"><img src="${link('/assets/photos/fan-na-hat.webp')}" width="640" height="640" loading="lazy" alt="A smiling young man wearing a No Alumni trucker hat"></figure>
      <figure class="wild-item"><img src="${link('/assets/photos/greg-drywall.webp')}" width="480" height="640" loading="lazy" alt="Greg Snyder as a young man finishing drywall on a ladder, holding a mud pan and knife"><figcaption>Before the keynotes: Greg Snyder in his drywall days</figcaption></figure>
      <figure class="wild-item"><img src="${link('/assets/photos/fan-studio.webp')}" width="640" height="480" loading="lazy" alt="A musician in a recording studio pointing to his No Alumni shirt, with a keyboard and guitar behind him"><figcaption>From the jobsite to the studio</figcaption></figure>
      <figure class="wild-item"><img src="${link('/assets/photos/fan-hoodie.webp')}" width="360" height="640" loading="lazy" alt="A woman pointing to the No Alumni logo on her hoodie"></figure>
      <figure class="wild-item"><img src="${link('/assets/photos/client-team-railcar.webp')}" width="640" height="480" loading="lazy" alt="Four men posing in front of a red B&amp;O railcar after a team session"><figcaption>With a client team after a session</figcaption></figure>
      <figure class="wild-item"><img src="${link('/assets/photos/fan-dcp-hat.webp')}" width="480" height="640" loading="lazy" alt="A man in a work hat wearing a No Alumni hoodie, in black and white"></figure>
      <figure class="wild-item"><img src="${link('/assets/photos/fan-beard-hoodie.webp')}" width="512" height="640" loading="lazy" alt="Close-up of the No Alumni skull logo on a black hoodie"></figure>
    </div>
    <p class="muted small-note">Want to be featured? Tag us on social media wearing your gear.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <p class="eyebrow">Brand art</p>
    <h2>Words we live by</h2>
    <p class="lead">The ideas behind the movement, in the graphics we share with our community.</p>
    <div class="art-quotes">
      <figure class="art-quote"><img src="${link('/assets/brand-art/quote-spark-change.webp')}" width="640" height="640" loading="lazy" alt="No Alumni graphic: One person can spark change, but a team can ignite a revolution."></figure>
      <figure class="art-quote"><img src="${link('/assets/brand-art/quote-build-each-other.webp')}" width="640" height="640" loading="lazy" alt="No Alumni sticker on a rusty toolbox: Our most important build is building up each other."></figure>
      <figure class="art-quote"><img src="${link('/assets/brand-art/quote-you-have-value.webp')}" width="640" height="640" loading="lazy" alt="A smiling warehouse worker in a safety vest under the words You have value, with the No Alumni badge"></figure>
      <figure class="art-quote"><img src="${link('/assets/brand-art/quote-make-a-mess.webp')}" width="640" height="640" loading="lazy" alt="No Alumni graphic over tangled wiring: The path to discovery is not pretty. Do not be afraid to make a mess."></figure>
      <figure class="art-quote"><img src="${link('/assets/brand-art/quote-to-the-bones.webp')}" width="640" height="640" loading="lazy" alt="A black No Alumni skull painted on a yellow wall: No Alumni to the bones."></figure>
    </div>
    <h3 class="art-sub">Marks and designs</h3>
    <div class="art-marks">
      <figure class="art-mark"><div><img src="${link('/assets/brand-art/mark-grad-cap-skull.webp')}" width="640" height="640" loading="lazy" alt="Round No Alumni badge with a skull in a graduation cap and NA glasses, established 2023"></div><figcaption>The graduate</figcaption></figure>
      <figure class="art-mark"><div><img src="${link('/assets/brand-art/mark-na-shield.webp')}" width="534" height="640" loading="lazy" alt="No Alumni NA shield with a green skull"></div><figcaption>The NA shield</figcaption></figure>
      <figure class="art-mark"><div><img src="${link('/assets/brand-art/mark-skull-black.webp')}" width="640" height="640" loading="lazy" alt="Black No Alumni circle badge with a skull wearing NA glasses"></div><figcaption>Skull badge</figcaption></figure>
      <figure class="art-mark"><div><img src="${link('/assets/brand-art/mark-script-circle.webp')}" width="577" height="640" loading="lazy" alt="Round No Alumni script badge, established 2023"></div><figcaption>Script badge</figcaption></figure>
      <figure class="art-mark"><div><img src="${link('/assets/brand-art/mark-varsity-culture-productivity.webp')}" width="640" height="640" loading="lazy" alt="No Alumni varsity wordmark with the words Culture and Productivity"></div><figcaption>Varsity wordmark</figcaption></figure>
      <figure class="art-mark"><div><img src="${link('/assets/brand-art/mark-holiday-skull.webp')}" width="640" height="630" loading="lazy" alt="Holiday No Alumni badge: a skull in a Santa hat and peppermint glasses"></div><figcaption>Holiday edition</figcaption></figure>
      <figure class="art-mark"><div><img src="${link('/assets/brand-art/sketchbook-patches.webp')}" width="640" height="445" loading="lazy" alt="Design sketches of No Alumni patches, hats, and goggles"></div><figcaption>From the sketchbook</figcaption></figure>
    </div>
  </div>
</section>
`,
  };

  const calculator = {
    key: 'drag-calculator',
    crumb: 'Turnover Drag Calculator',
    schema: [{ '@type': 'WebApplication', '@id': `${base}/drag-calculator/#app`, name: 'Turnover Drag Calculator', url: `${base}/drag-calculator/`, description: 'A free calculator that estimates the annual replacement cost of employee turnover from headcount, departures, average pay, and role level, using published SHRM, Gallup, and Center for American Progress benchmarks.', applicationCategory: 'BusinessApplication', operatingSystem: 'Any', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, publisher: org }],
    faq: FAQ.calc,
    path: '/drag-calculator/',
    title: 'Turnover Drag Calculator: What Is Turnover Costing You? | No Alumni',
    description: 'Estimate what hiring and retention friction is costing your organization each year, and see a practical next step.',
    body: `
<section class="hero">
  <div class="wrap narrow">
    <p class="eyebrow">No Alumni · Value calculator</p>
    <h1>What is turnover actually costing you?</h1>
    <p class="lead">Hiring and retention friction shows up as a number long before it shows up as a crisis. Enter four things about your team and see the range, along with a practical next step.</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap grid grid-2" id="calc" data-endpoint="${site.forms.calculator}" data-cta="${site.booking.call}">
    <form class="calc" id="calcInputs" novalidate>
      <h2 class="card-h">Your organization</h2>
      <div class="field"><label for="c-industry">Industry</label><select id="c-industry"></select></div>
      <div class="field"><label for="c-hc">Employee headcount</label><input id="c-hc" type="number" inputmode="numeric" min="0" step="1"></div>
      <h2 class="card-h">Turnover in the past year</h2>
      <div class="field"><label for="c-tc">People who left in the past 12 months</label><input id="c-tc" type="number" inputmode="numeric" min="0" step="1"><span class="hint warn" id="c-warn" hidden>That is more than the headcount you entered. Worth double checking.</span></div>
      <div class="field"><label for="c-sal">Average annual pay for those roles</label><input id="c-sal" type="number" inputmode="numeric" min="0" step="1000"></div>
      <div class="field"><label for="c-level">Typical level of the roles that left</label><select id="c-level"></select><span class="hint" id="c-band"></span></div>
      <button class="btn btn-outline btn-small" type="button" id="c-reset">Start over</button>
    </form>
    <div>
      <div class="result" id="c-empty"><p>Fill in the four fields and your estimated annual cost will appear here, along with a recommended next step.</p></div>
      <div class="result" id="c-result" hidden>
        <span class="k">Estimated annual cost of turnover</span>
        <span class="big" id="c-range"></span>
        <p class="fineprint" id="c-source"></p>
      </div>
      <div class="calc" id="c-gate" hidden>
        <h2 class="card-h">See what we would do about it</h2>
        <p>Tell us where to send it and we will show you the specific next step we would recommend for an organization your size, including what it typically costs.</p>
        <form id="leadForm" method="POST">
          <div class="field"><label for="leadName">Name</label><input id="leadName" name="name" autocomplete="name" required></div>
          <div class="field"><label for="leadOrg">Organization</label><input id="leadOrg" name="organization" autocomplete="organization" required></div>
          <div class="field"><label for="leadEmail">Work email</label><input id="leadEmail" name="email" type="email" autocomplete="email" required></div>
          <input type="hidden" name="industry_value"><input type="hidden" name="headcount"><input type="hidden" name="departures"><input type="hidden" name="average_pay"><input type="hidden" name="role_level"><input type="hidden" name="estimated_range"><input type="hidden" name="recommended_offer">
          <input type="hidden" name="_subject" value="New drag calculator submission">
          <div class="hp" aria-hidden="true"><label for="lead-gotcha">Leave this empty</label><input id="lead-gotcha" type="text" name="_gotcha" tabindex="-1" autocomplete="off"></div>
          <button class="btn btn-fill" type="submit">Show my next step</button>
          <p class="form-status" role="status" aria-live="polite"></p>
        </form>
      </div>
      <div class="calc" id="c-reveal" hidden>
        <span class="k">Your recommended next step</span>
        <h2 class="card-h" id="r-title"></h2>
        <p class="price" id="r-price"></p>
        <p class="fineprint" id="r-qual"></p>
        <p id="r-note"></p>
        <a class="btn btn-fill" href="${site.booking.call}" rel="noopener">Schedule a quick call</a>
      </div>
    </div>
  </div>
  <div class="wrap narrow">
    <p class="fineprint">Sources: SHRM and Gallup turnover-cost estimates (50% to 200% of annual salary), Center for American Progress (executive turnover up to 213%), and the Learning Policy Institute (roughly $25,000 to replace one teacher in large districts). These are directional planning figures for your own use, not a quote for any specific organization. Estimates assume each departure had to be replaced.</p>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap narrow">
    <p class="eyebrow">How it works</p>
    <h2>How we estimate what turnover costs</h2>
    <p>Every departure has to be replaced: recruiting, interviewing, onboarding, and the months it takes a new person to get up to speed. The calculator multiplies the people who left in the past year by their average pay, then applies a published replacement-cost range for the level of those roles.</p>
    <table class="bands">
      <caption>Replacement cost as a share of annual pay</caption>
      <thead><tr><th scope="col">Typical role level</th><th scope="col">Low</th><th scope="col">High</th></tr></thead>
      <tbody>
        <tr><th scope="row">Entry-level / hourly</th><td>50%</td><td>75%</td></tr>
        <tr><th scope="row">Teacher / instructional staff</th><td>30%</td><td>50%</td></tr>
        <tr><th scope="row">Mid-level / skilled trade or technical</th><td>100%</td><td>150%</td></tr>
        <tr><th scope="row">Management / specialized</th><td>150%</td><td>200%</td></tr>
        <tr><th scope="row">Executive / leadership</th><td>200%</td><td>213%</td></tr>
      </tbody>
    </table>
    <p><strong>Example:</strong> a 45-person skilled trades company that lost 9 people averaging $52,000 a year is looking at roughly $468,000 to $702,000 in replacement cost alone.</p>
  </div>
</section>
${faqSection(FAQ.calc, 'Turnover cost questions')}
<script src="${link('/assets/calculator.js')}?v=${ver('calculator.js')}" defer></script>
`,
  };

  const ourWork = {
    key: 'our-work',
    crumb: 'Our Work',
    faq: FAQ.work,
    path: '/our-work/',
    title: 'Our Work and Client Reviews | No Alumni',
    description: `What teams say after working with No Alumni: ${trustpilot.score} out of 5 on Trustpilot. Working Genius workshops, hiring, team culture, and employee development.`,
    pageType: 'CollectionPage',
    body: `
<section class="hero">
  <div class="wrap narrow">
    <p class="eyebrow">Our work</p>
    <h1>Real teams. Real results.</h1>
    <p class="lead">From construction crews to physical therapy practices, office teams to families: here is what people say after working with No Alumni, in their own words.</p>
    <div class="proof">
      <span class="proof-score">${trustpilot.score}</span>
      <span class="proof-text">out of 5 on Trustpilot from ${trustpilot.count} reviews<br><a href="${trustpilot.url}" rel="noopener">Read every review on Trustpilot</a></span>
    </div>
  </div>
</section>
${clients.length ? `<section class="section-tight" aria-labelledby="clients-h"><div class="wrap"><h2 class="eyebrow center" id="clients-h">Organizations we have worked with</h2><ul class="logos">${clients.map((c) => `<li${c.tile ? ` class="tile-${c.tile}"` : ''}><img src="${link(c.logo)}" alt="${esc(c.name)}" loading="lazy"></li>`).join('')}</ul></div></section>` : ''}
<section class="section section-alt">
  <div class="wrap">
    <p class="eyebrow">Highlights</p>
    <h2>What changes when a team works with us</h2>
    ${quoteStrip([reviews[2], reviews[3], reviews[7]])}
  </div>
</section>
${caseCard(link)}
<section class="section" aria-labelledby="named-h">
  <div class="wrap">
    <p class="eyebrow">From a recent workshop</p>
    <h2 id="named-h">In her words</h2>
    ${namedQuotes.map((q) => `<figure class="nq"><blockquote>${q.paras.map((t) => `<p>“${esc(t)}”</p>`).join('')}</blockquote><figcaption><strong>${esc(q.name)}</strong><span>${esc(q.role)}</span><span class="nq-ctx">${esc(q.context)}</span></figcaption></figure>`).join('\n    ')}
  </div>
</section>
<section class="section">
  <div class="wrap">
    <p class="eyebrow">Straight from the room</p>
    <h2>What participants told us afterward</h2>
    <p class="lead">A snapshot from two recent events, the Jose Medina &amp; Associates team workshop and the Private Physicians Alliance keynote (${surveyStats.asOf}).</p>
    <ul class="stats">
      <li><strong>${surveyStats.pctFiveLabel}</strong><span>rated their session 5 out of 5 for usefulness</span></li>
      <li><strong>${surveyStats.average} / 5</strong><span>average usefulness rating</span></li>
      <li><strong>100%</strong><span>rated it a 4 or 5</span></li>
    </ul>
    <div class="photo-strip">
      <figure class="ph ph-pos-faces"><img src="${link('/assets/photos/ppa-matt-greg.webp')}" width="1000" height="1333" loading="lazy" alt="Matt LaFleur and Greg Snyder at the Private Physicians Alliance 2026 Annual Meeting"><figcaption>Matt and Greg at the PPA 2026 Annual Meeting</figcaption></figure>
      <figure class="ph"><img src="${link('/assets/photos/ppa-keynote-room.webp')}" width="1600" height="1200" loading="lazy" alt="Private Physicians Alliance members at round tables during a Working Genius keynote with a live poll on screen"><figcaption>The PPA keynote room</figcaption></figure>
      <figure class="ph"><img src="${link('/assets/photos/workshop-cofacilitating.webp')}" width="480" height="640" loading="lazy" alt="Two No Alumni facilitators leading a Working Genius team workshop at a conference table"><figcaption>A Working Genius team workshop</figcaption></figure>
      <figure class="ph"><img src="${link('/assets/photos/rush-enterprises-lobby.webp')}" width="480" height="640" loading="lazy" alt="The lobby of Rush Enterprises headquarters with the Rush logo on the wall"><figcaption>Visiting Rush Enterprises</figcaption></figure>
    </div>
    <div class="featured">
      ${featuredQuotes.map((q) => `<figure class="fq"><blockquote><p>“${esc(q.text)}”</p></blockquote><figcaption>${esc(q.who)}</figcaption></figure>`).join('\n      ')}
    </div>
    <div class="survey">
      ${surveyQuotes.map((q) => `<figure class="sq"><blockquote><p>“${esc(q.text)}”</p></blockquote><figcaption>${esc(q.who)}</figcaption></figure>`).join('\n      ')}
    </div>
    <p class="muted small-note">From anonymous post-session survey answers, spelling lightly corrected. Individual names are left out on purpose.</p>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <p class="eyebrow">In their words</p>
    <h2>Client reviews</h2>
    <p class="muted">Quoted word for word from No Alumni’s public Trustpilot profile. Each review links to the original.</p>
    <div class="reviews">
      ${reviews.map(reviewCard).join('\n      ')}
    </div>
  </div>
</section>
${faqSection(FAQ.work, 'About our reviews')}
${ctaBand(site, link, 'Want results like these?', 'Start with a short conversation about your team. You will leave with a practical next step, whether or not we ever work together.')}
`,
  };

  const notFound = {
    key: '404',
    path: '/404',
    hidden: true,
    title: 'Page Not Found | No Alumni',
    description: 'That page moved or no longer exists. Head to the No Alumni home page, see what we offer, or get in touch with our team.',
    body: `
<section class="hero">
  <div class="wrap narrow">
    <p class="eyebrow">404</p>
    <h1>That page took a different path.</h1>
    <p class="lead">It may have moved when we rebuilt the site.</p>
    <div class="btn-row">
      <a class="btn btn-fill" href="${link('/')}">Go to the home page</a>
      <a class="btn btn-outline" href="${link('/contact-us/')}">Contact us</a>
    </div>
  </div>
</section>
`,
  };

  return [home, whatWeOffer, workingGenius, ourWork, conciergeCasePage(site, link), whoWeAre, contact, shop, calculator, ...growthPages(site, link), podcastPage(site, link, team), mapleCreekPage(site, link, team), mapleWgPage(site, link, team), onwardPage(site, link), notFound];
}
