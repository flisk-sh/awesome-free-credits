// What is special about this list. Everything else is in kit/, which is the same in every list and is never changed here.
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const money = (n) => (n >= 1000 ? `$${Number((n / 1000).toFixed(1))}K` : `$${n}`);
const day = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const KIND = {
  id: 'credits',
  one: 'program',
  many: 'programs',
  title: 'Awesome Free Credits',
  name: 'Free Credits',
  headline: 'Free credits for builders.',
  lede: 'Programs for startups, open-source maintainers and researchers.',
  summary: ', each with a link to the provider’s own page.',
  about: 'Credits, free plans and programs you can apply for. The first entries come from AI Engineering from Scratch by Rohit Ghumare (MIT licence), and each row says the day its provider’s page was read.',
  note: 'Terms change often. Read the provider’s page before you apply. We take no affiliate or referral money.',
  repo: 'flisk-sh/awesome-free-credits',
  site: 'https://credits.flisk.si',
  icon: 'business',
  care: 'A program is run by its provider, not by us. A listing is not an endorsement either way.',
  nameLength: 60,
  logos: true,
  // The AI a program gives credits for, and the company that runs it.
  selects: [
    { id: 'ai', label: 'Credits for', of: (e) => e.ai ?? [] },
    { id: 'company', label: 'Company', of: (e) => [e.provider] },
  ],
  groups: [
    { title: 'AI', by: 'community' },
    { title: 'Cloud', by: 'community' },
    { title: 'Perks', by: 'community' },
    { title: 'Open source', by: 'community' },
    { title: 'Ambassador', by: 'community' },
    { title: 'Partner', by: 'community' },
  ],
  fields: {
    ai: [(v) => v === undefined || (Array.isArray(v) && v.length <= 8 && v.every((a) => typeof a === 'string' && a.length > 0 && a.length <= 30)), 'the AI the credits are for, such as ["Claude"]. You can leave it out'],
    provider: [(v) => typeof v === 'string' && v.length > 0 && v.length <= 60, 'the company that runs it'],
    amount: [(v) => v === null || (Number.isInteger(v) && v > 0), 'the most it gives in US dollars, as a whole number, or null when the page names none'],
    access: [(v) => ['direct', 'investor', 'invite'].includes(v), '"direct", "investor" or "invite"'],
    openSource: [(v) => typeof v === 'boolean', 'true when open-source projects can apply, else false'],
    status: [(v) => ['open', 'unclear', 'closed'].includes(v), '"open", "unclear" or "closed"'],
    checked: [(v) => typeof v === 'string' && DATE.test(v), 'the day you read the page, such as "2027-01-01"'],
  },
  example: { provider: 'Company', amount: 1000, access: 'direct', openSource: false, status: 'open', checked: '2027-01-01' },
  facts: (e) => [
    e.provider,
    ...(e.ai ?? []),
    e.access === 'investor' && 'Needs an investor',
    e.access === 'invite' && 'By invitation',
    e.status === 'unclear' && 'Status not confirmed',
    e.status === 'closed' && 'Closed',
    e.checked && `Checked ${day(e.checked)}`,
  ].filter(Boolean),
  // By value, with the closed programs last.
  orders: [{ id: 'value', label: 'Value', value: (e) => (e.status === 'closed' ? 0 : (e.amount ?? 0) + 1) }],
  toggles: [
    { id: 'direct', label: 'No investor needed', title: 'Only programs you can apply to yourself', test: (e) => e.access === 'direct' },
    { id: 'oss', label: 'For open source', title: 'Only programs open-source projects can apply to', test: (e) => e.openSource },
  ],
  figure: (e) => (e.amount ? [money(e.amount), 'up to'] : null),
};
