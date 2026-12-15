// /onward: the generic "go deeper" page for people after a first Working Genius workshop or first conversation
// (Matt, 2026-12-15). Equal co-brand: No Alumni and Maple Creek Advisors. Talk-to-us only, no prices.
// Not in the main menu; share the link directly (last slide, follow-up emails). Indexed on purpose.
// Nothing here is about a specific client. Survey quotes and figures come from reviews.mjs (anonymous).
import { esc, noSlot, faqSection } from './layout.mjs';
import { surveyStats, featuredQuotes, surveyQuotes } from './reviews.mjs';

// The journey. Groupings and item names from Matt's "Where can you go from here?" slides (2026-12-15):
// Understand your team, Put Working Genius to work, Shape your company. Owners: No Alumni leads understanding
// the team, Maple Creek Advisors leads shaping the company, both put it to work. The Time-Rich Company is both.
const STAGES = [
  {
    id: 'start', n: 1, brand: 'both', owner: 'Your first session', name: 'You started', here: true,
    line: 'You know your two geniuses, your frustrations, and what your team map shows.',
    you: 'you took the assessment, sat through a first session or conversation, and something clicked.',
    items: [],
  },
  {
    id: 'understand', n: 2, brand: 'na', owner: 'No Alumni', name: 'Understand your team',
    line: 'Go past the results and into how each person actually works, and how they affect each other.',
    you: 'everyone loved their results, but Monday looked exactly like last Monday.',
    items: ['Pre-emptive humility deep dive', 'Craves and crushes', 'Shrinking your canvas', 'Altitude of geniuses', 'Phases of work by genius'],
  },
  {
    id: 'apply', n: 3, brand: 'both', owner: 'No Alumni + Maple Creek Advisors', name: 'Put Working Genius to work',
    line: 'Build it into your roles, meetings, workflows, and hiring.',
    you: 'you can see the gaps on the map, and you are about to hire or reorganize anyway.',
    items: ['Incorporate Working Genius into your collaboration map', 'Apply it to your roles and org chart', 'Meetings redesigned', 'Diagnose workflows and operations', 'Hiring with confidence'],
  },
  {
    id: 'shape', n: 4, brand: 'mca', owner: 'Maple Creek Advisors', name: 'Shape your company',
    line: 'Set the direction and the habits that keep the whole organization healthy, quarter after quarter.',
    you: 'you want this to outlast the next busy season, and outlast you being the only one pushing it.',
    items: ['Values, vision, mission', 'Organizational health', 'Productivity and freedom', { name: 'Become a Time-Rich company', both: true, url: 'https://thetimerichcompany.com/' }, { name: 'Learn about and investigate RoundingOS', both: true, url: 'https://roundingos.com/' }],
  },
];

const STUCK = [
  ['Great results, no change', 'Everyone shared their geniuses, laughed at their frustrations, and went back to work exactly the same way.'],
  ['The missing genius', 'Your map shows a gap, so new ideas stall, or nobody rallies the room, or work never quite gets finished.'],
  ['Same meetings', 'The same people sit in the same meetings, doing the same kind of work, and leaving drained.'],
  ['Hiring blind', 'The next hire gets picked on résumé and gut feel, even though the map already told you what the team needs.'],
  ['The lone enforcer', 'One leader keeps the standard alive. When they are out, so is the new language.'],
];

const QUESTIONS = [
  'Where does our work get stuck, and whose genius is missing at that point?',
  'Who on our team is quietly frustrated, spending most of the day in work that drains them?',
  'What is one thing we would do differently next week if we took our team map seriously?',
];

const ONWARD_FAQ = [
  ['What happens on a next-steps conversation?', 'We ask what stuck with you, where your team still gets stuck, and what you want to be different. Then we suggest one practical next step. You will leave with that next step, whether or not we ever work together.'],
  ['Do I need to have done a workshop with you first?', 'No. This page is for anyone who has seen The 6 Types of Working Genius with us, in a workshop, a keynote, or a first conversation, and wants to know what comes next.'],
  ['Why are No Alumni and Maple Creek Advisors on the same page?', 'They are two separate rooms, led by the same crew: Greg Snyder, Matt LaFleur, and Josh Muller. No Alumni leads the team and Working Genius work. Maple Creek Advisors builds it into how the business runs through coaching, leadership, and financial clarity. One conversation reaches both.'],
  ['Who created The 6 Types of Working Genius?', 'The 6 Types of Working Genius is a model by Patrick Lencioni and The Table Group. Greg Snyder is a Certified Working Genius Facilitator and leads the Working Genius work for both No Alumni and Maple Creek Advisors.'],
];

const quote = (q) => `<figure class="fq"><blockquote><p>“${esc(q.text)}”</p></blockquote><figcaption>${esc(q.who)}</figcaption></figure>`;

export const onwardPage = (site, link) => {
  const book = site.booking.onward || site.booking.call;
  const lockup = `<div class="ow-lockup" aria-label="No Alumni and Maple Creek Advisors">
        <figure><img src="${link('/assets/brand/badge.webp')}" width="240" height="240" alt="No Alumni badge, established 2023"><figcaption>No Alumni</figcaption></figure>
        <span class="ow-plus" aria-hidden="true">+</span>
        <figure><img src="${link('/assets/partners/maple-creek-advisors-badge.webp')}" width="600" height="600" alt="Maple Creek Advisors logo"><figcaption>Maple Creek Advisors</figcaption></figure>
      </div>`;
  const proof = [featuredQuotes[1], surveyQuotes[0], surveyQuotes[2], featuredQuotes[0]];
  return {
    key: 'onward',
    crumb: 'Onward',
    faq: ONWARD_FAQ,
    path: '/onward/',
    title: 'Onward: What Comes After Your First Working Genius Session | No Alumni and Maple Creek Advisors',
    description: 'You have seen The 6 Types of Working Genius. Here is how teams go deeper with No Alumni and Maple Creek Advisors, from first insight to lasting change.',
    body: `
<div class="ow-page">
<section class="hero ow-hero">
  <div class="wrap hero-grid">
    <div>
      <p class="eyebrow">No Alumni + Maple Creek Advisors</p>
      <h1>You have seen it. Now what?</h1>
      <p class="lead">Your first Working Genius session gave your team a new language. The energy in that room is real, and it fades fast unless something changes on Monday. This page is the path from that first spark to a team that actually works differently.</p>
      <div class="btn-row">
        <a class="btn btn-fill" href="${book}" rel="noopener">Book a next-steps conversation</a>
        <a class="btn btn-outline" href="#path">See the path</a>
      </div>
    </div>
    ${lockup}
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <p class="eyebrow">Sound familiar?</p>
    <h2>Where teams usually get stuck next</h2>
    <div class="ow-stuck">
      ${STUCK.map(([h, p], i) => `<div class="card"><span class="ow-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${p}</p></div>`).join('\n      ')}
    </div>
    <p class="muted grid-gap">None of these mean the session failed. They mean the session did its job: it showed you what to work on.</p>
  </div>
</section>
<section class="section" id="path">
  <div class="wrap">
    <p class="eyebrow">Where can you go from here?</p>
    <h2>From first insight to the way you run</h2>
    <p class="lead">No Alumni leads understanding your team. Maple Creek Advisors leads shaping your company. Putting Working Genius to work takes both rooms, and the same crew walks every step with you.</p>
    <ol class="ow-path">
      ${STAGES.map((s) => `<li class="ow-stage ow-${s.brand}${s.here ? ' ow-here' : ''}" id="${s.id}">
        <div class="ow-head"><span class="ow-step" aria-hidden="true">${s.n}</span><div><p class="ow-owner">${s.owner}</p><h3>${s.name}</h3></div>${s.here ? '<span class="ow-badge">You are here</span>' : ''}</div>
        <p>${s.line}</p>
        <p class="ow-you"><b>This might be you if</b> ${s.you}</p>
        ${s.items.length ? `<ul class="ow-items">${s.items.map((it) => typeof it === 'string' ? `<li>${esc(it)}</li>` : `<li class="ow-both">${it.url ? `<a href="${it.url}" rel="noopener">${esc(it.name)}</a>` : esc(it.name)}<span>Both</span></li>`).join('')}</ul>` : ''}
      </li>`).join('\n      ')}
    </ol>
    <p class="muted grid-gap">Every engagement is custom. We start where your team is stuck, not at step one of a program.</p>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap ow-tool">
    <div>
      <p class="eyebrow">A free tool to use this week</p>
      <h2>Pre-emptive humility</h2>
      <p>Pre-emptive humility is not just admitting what you are not good at. It is recognizing how the very things you are naturally great at can unintentionally create challenges for the people around you.</p>
      <p>At your next team meeting, have each person finish this sentence out loud. Leader goes first.</p>
    </div>
    <figure class="ow-stem">
      <blockquote><p>My geniuses are <span class="ow-blank">&nbsp;</span> and <span class="ow-blank">&nbsp;</span>. Because of that, sometimes I can be <span class="ow-blank ow-blank-wide">&nbsp;</span>.</p></blockquote>
      <figcaption>Going first makes it much easier for everyone else to open up.</figcaption>
    </figure>
  </div>
</section>
<section class="section">
  <div class="wrap narrow">
    <p class="eyebrow">Take these back to your team</p>
    <h2>Three questions worth one honest conversation</h2>
    <ol class="ow-qs">
      ${QUESTIONS.map((q) => `<li>${q}</li>`).join('\n      ')}
    </ol>
    <p class="muted">If the answers surprise you, that is usually where the next step is.</p>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <p class="eyebrow">Straight from the room</p>
    <h2>What participants said they wanted next</h2>
    <ul class="stats">
      <li><strong>${surveyStats.pctFiveLabel}</strong><span>rated their session 5 out of 5 for usefulness</span></li>
      <li><strong>${surveyStats.average} / 5</strong><span>average usefulness rating</span></li>
      <li><strong>Every rating</strong><span>was a 4 or a 5</span></li>
    </ul>
    <div class="featured">
      ${proof.map(quote).join('\n      ')}
    </div>
    <p class="muted small-note">Figures and quotes come from anonymous post-session surveys at our two most recent events (${surveyStats.asOf}).</p>
  </div>
</section>
${faqSection(ONWARD_FAQ, 'Questions about what comes next')}
<section class="section-tight">
  <div class="wrap">
    <div class="band">
      <h2>Keep going.</h2>
      <p class="lead">Tell us what stuck and what is still stuck. We will suggest one practical next step for your team, from either room.</p>
      <div class="btn-row">
        <a class="btn btn-fill" href="${book}" rel="noopener">Book a next-steps conversation</a>
      </div>
      ${noSlot(site)}
    </div>
  </div>
</section>
</div>
`,
  };
};
