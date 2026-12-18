// Case studies (Matt, 2026-12-18: "include case study data ... similar to how it was completed on maple creek's website").
// Every fact and quote mirrors the live Maple Creek Advisors case study, word for word where quoted:
// https://maplecreekadvisors.com/case-studies/concierge-medicine-team-workshop/ (last updated December 17, 2026).
// That page keeps the client unnamed and the participants anonymous; this page does the same on purpose.
// Do not add client names, people, or details that are not on that page.
import { esc, faqSection, noSlot } from './layout.mjs';

const MCA_CASE_URL = 'https://maplecreekadvisors.com/case-studies/concierge-medicine-team-workshop/';

export const conciergeCase = {
  path: '/our-work/concierge-medicine-team-workshop/',
  eyebrow: 'Case study · Team workshop',
  title: 'A team workshop for a concierge medicine company',
  summary: 'A live online Working Genius workshop for the 12-person team of a premier concierge medicine company that supports its clients around the clock.',
  glance: [
    ['Client', 'A premier concierge medicine company serving clients, partners, and family offices around the world'],
    ['When', 'December 14, 2026'],
    ['Format', 'Live online team workshop, about two hours'],
    ['Audience', 'The company’s team, 12 people'],
    ['Led by', 'Greg Snyder, Matt LaFleur, and Josh Muller'],
    ['Delivered by', 'No Alumni and Maple Creek Advisors, together'],
  ],
  quotes: [
    'Their approach to understanding how we each contribute, how we complement one another, and how we can work more effectively together really resonated with me.',
    'Feeling like they have permission is a very liberating thing, and it gives people permission to be energized rather than depleted from the work that they do.',
  ],
  quoteSource: 'A session participant, live online team workshop, December 2026',
};

const FAQ_CASE = [
  ['What did the concierge medicine team workshop cover?', 'The six types of work and the three phases of work, each person’s genius pairing, how strengths can come across to others, and the team map: where the team’s geniuses and frustrations sit across ideation, activation, and implementation.'],
  ['Can a Working Genius team workshop be held online?', 'Yes. This workshop was live online and ran about two hours. Every team member took the assessment beforehand, and the group worked through each person’s results and the team map together.'],
  ['Who delivered the workshop?', 'Greg Snyder, Matt LaFleur, and Josh Muller, for No Alumni and Maple Creek Advisors together. The two companies are two separate rooms, led by the same crew.'],
];

// Short card for /our-work/.
export const caseCard = (link) => `
<section class="section" aria-labelledby="case-h">
  <div class="wrap">
    <p class="eyebrow">Case study</p>
    <h2 id="case-h">${esc(conciergeCase.title)}</h2>
    <a class="card card-plain case-card" href="${link(conciergeCase.path)}">
      <span class="tag">Live online · December 2026 · 12 people</span>
      <p>${esc(conciergeCase.summary)} Every team member took the assessment beforehand, and the team left with its maps and a lens for matching people to roles.</p>
      <p class="case-quote">“${esc(conciergeCase.quotes[0])}”</p>
      <span class="card-link">Read the case study</span>
    </a>
  </div>
</section>`;

export const conciergeCasePage = (site, link) => {
  const base = site.canonicalDomain || '';
  const url = `${base}${conciergeCase.path}`;
  const c = conciergeCase;
  return {
    key: 'our-work',
    crumb: 'Team workshop for a concierge medicine company',
    parent: { name: 'Our Work', path: '/our-work/' },
    faq: FAQ_CASE,
    path: c.path,
    title: 'Case Study: Working Genius Team Workshop for a Concierge Medicine Company | No Alumni',
    description: 'A live online Working Genius workshop for the 12-person team of a premier concierge medicine company, led by No Alumni and Maple Creek Advisors.',
    ogAlt: 'No Alumni case study: a Working Genius team workshop for a concierge medicine company',
    schema: [{
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: c.title,
      description: c.summary,
      about: 'The 6 Types of Working Genius team workshop',
      datePublished: '2026-12-18',
      dateModified: '2026-12-18',
      author: { '@id': `${base}/#organization` },
      contributor: { '@type': 'Organization', name: 'Maple Creek Advisors', url: 'https://maplecreekadvisors.com/' },
      publisher: { '@id': `${base}/#organization` },
      mainEntityOfPage: { '@id': `${url}#webpage` },
      inLanguage: 'en-US',
    }],
    body: `
<section class="hero">
  <div class="wrap narrow">
    <p class="eyebrow">${esc(c.eyebrow)}</p>
    <h1>${esc(c.title)}</h1>
    <p class="lead">A Working Genius workshop, live online, for a team that supports its clients around the clock.</p>
    <p>On December 14, 2026, Greg Snyder, Matt LaFleur, and Josh Muller led a two-hour, live online Working Genius workshop for the 12-person team of a premier concierge medicine company that serves clients, partners, family offices, and more around the world. Every team member took the assessment beforehand. Together they learned the six types of work, heard each person’s genius pairing, and worked through their team map to see where the team has strength to spare and where work is more likely to stall.</p>
  </div>
</section>
<section class="section-tight" aria-labelledby="glance-h">
  <div class="wrap narrow">
    <h2 class="eyebrow" id="glance-h">At a glance</h2>
    <dl class="glance">
      ${c.glance.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>
<section class="section">
  <div class="wrap narrow case-body">
    <h2>How it started</h2>
    <p>The company’s leader heard our Working Genius session at the Private Physicians Alliance 2026 Annual Meeting and asked us to bring the model to the whole team.</p>
    <h2>The need</h2>
    <p>The team supports clients around the clock, with competing priorities that can change in minutes. Hiring for fit is hard when a role is unlike anything a candidate has done before. The team wanted a shared language for how each person contributes, and a clearer view of who should carry which part of the work.</p>
    <h2>What we did</h2>
    <p>We walked through the six types of work and the three phases of work, then revealed each person’s genius pairing to the group and asked colleagues whether it fit. We talked through how strengths can come across to others, and how each person’s top competency shapes the way their work shows up. We closed with the team map: where the team’s geniuses and frustrations sit across ideation, activation, and implementation.</p>
    <h2>What they took home</h2>
    <p>Each person’s results, the team’s maps, and a lens for matching people to roles and responsibilities. The team plans to bring the maps into its role and responsibility planning in the new year, and we’re preparing updated maps to support it.</p>
  </div>
</section>
<section class="section section-alt" aria-labelledby="case-quotes-h">
  <div class="wrap">
    <p class="eyebrow">In their words</p>
    <h2 id="case-quotes-h">What participants said</h2>
    <div class="grid grid-2">
      ${c.quotes.map((q) => `<figure class="pull"><blockquote><p>“${esc(q)}”</p></blockquote><figcaption>${esc(c.quoteSource)}</figcaption></figure>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap narrow case-body">
    <h2>A joint engagement</h2>
    <p>No Alumni and Maple Creek Advisors delivered this workshop together. They are two separate rooms, led by the same crew, and the same people lead Working Genius work for both companies.</p>
    <ul class="case-links">
      <li><a href="${link('/maple-creek/working-genius/')}">Working Genius with No Alumni and Maple Creek Advisors</a></li>
      <li><a href="${link('/working-genius/')}">The 6 Types of Working Genius</a></li>
      <li><a href="${MCA_CASE_URL}" rel="noopener">This case study on the Maple Creek Advisors site</a></li>
      <li><a href="${link('/our-work/')}">All of our work and client reviews</a></li>
    </ul>
    <p class="muted small-note">The 6 Types of Working Genius is a model created by Patrick Lencioni and The Table Group. Working Genius is a trademark of The Table Group.</p>
  </div>
</section>
${faqSection(FAQ_CASE, 'About this workshop')}
<section class="section-tight">
  <div class="wrap">
    <div class="band">
      <h2>Bring Working Genius to your team.</h2>
      <p class="lead">In person or live online. Tell us about your team and we will suggest the right starting point.</p>
      <div class="btn-row">
        <a class="btn btn-fill" href="${site.booking.call}" rel="noopener">Schedule a quick call</a>
        <a class="btn btn-outline" href="${link('/contact-us/')}">Contact us</a>
      </div>
      ${noSlot(site)}
    </div>
  </div>
</section>
`,
  };
};
