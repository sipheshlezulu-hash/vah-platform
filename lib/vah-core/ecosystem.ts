// VAH Afrika public ecosystem contract — v0.1.0.
// This module contains public programme descriptions only; no personal or operational data.
export const ecosystem = {
  version: '0.1.0',
  name: 'VAH Afrika',
  tagline: 'From potential to possibility.',
  mission: 'Connecting African creativity, entrepreneurship and technology to meaningful opportunities.',
  divisions: [
    { id: 'homecoming', label: '01 / CREATOR DEVELOPMENT', name: 'Homecoming', description: 'A proposed 12-month creator development programme for a founding cohort of 20 emerging creators, combining mentorship, practical projects and industry exposure.', action: 'Explore Homecoming', href: '#homecoming' },
    { id: 'opportunities', label: '02 / ACCESS & GROWTH', name: 'Opportunity Hub', description: 'A planned discovery and qualification service for funding, partnerships, training and business opportunities. Evidence and eligibility come before recommendations.', action: 'Explore opportunities', href: '#opportunities' },
    { id: 'labs', label: '03 / TECHNOLOGY & INTELLIGENCE', name: 'VAH Labs', description: 'The technology division behind Lesedi and a growing suite of tools for research, planning, creative work and human-controlled automation.', action: 'Explore VAH Labs', href: '#labs' },
  ],
  homecoming: {
    cohortSize: 20,
    durationMonths: 12,
    status: 'Proposed programme',
    pillars: ['Structured creative projects', 'Mentorship and skills development', 'Industry exposure', 'Progress and impact reporting'],
  },
  principles: ['Creator-first', 'Evidence-led', 'Human-controlled', 'Built for Africa'],
} as const
