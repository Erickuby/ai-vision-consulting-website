import { fdqClient, hiltonClient } from '../data/caseStudies';

const deliveries = [
  {
    client: hiltonClient,
    delivery: 'London · 10 December 2026 · full day',
    title: 'Hilton EMEA Marketing & Loyalty',
    summary: 'A full, laptops-open day of Microsoft 365 Copilot training for a team of 15. It was built around a job they do every week: taking marketing performance data, working out what changed and why, and turning it into a PowerPoint report. Everyone practised on fictional data and built their own prompts, reusable skills and agents.',
    links: [
      { label: 'Read about the day', href: '/blog/hilton-hands-on-ai-training-day' },
      { label: 'Case study', href: '/case-studies/#hilton-emea-marketing-loyalty-ai-day' },
    ],
  },
  {
    client: fdqClient,
    delivery: 'Leeds · 3 September 2026 · 90 minutes',
    title: 'FDQ Limited',
    summary: 'A Microsoft 365 Copilot workshop for FDQ Limited (Food and Drink Qualifications), the Leeds-based awarding and end-point assessment organisation. It combined live demonstrations, practical exercises and reusable prompt resources.',
    links: [{ label: 'Read the workshop overview', href: '/case-studies/#fdq-microsoft-365-copilot' }],
  },
];

export function WorkshopEvidence() {
  return (
    <section id="workshop-in-practice" className="workshop-evidence section-wrapper" aria-labelledby="workshop-title">
      <div className="workshop-inner">
        <p className="eyebrow">Completed training</p>
        <h2 id="workshop-title">Copilot training, grounded in everyday work.</h2>
        <div className="workshop-clients">
          {deliveries.map(({ client, delivery, title, summary, links }) => (
            <article key={title} className="workshop-client">
              <a className="client-logo" href={client.website} target="_blank" rel="noopener noreferrer"><img src={client.logo} alt={client.logoAlt} loading="lazy" /></a>
              <p className="eyebrow">{delivery}</p>
              <h3>{title}</h3>
              <p>{summary}</p>
              <div className="workshop-links">
                {links.map(link => <a key={link.href} href={link.href} className="hero-text-link">{link.label} <span aria-hidden="true">→</span></a>)}
              </div>
            </article>
          ))}
        </div>
        <div className="workshop-notes">
          <p className="eyebrow">Inside the sessions</p>
          <ol>
            <li><span>01</span><div><h3>Start with a clear brief</h3><p>Set the task, audience, source material and expected format before asking for an output.</p></div></li>
            <li><span>02</span><div><h3>Build a repeatable approach</h3><p>Turn good prompts into reusable instructions and agents for the tasks people repeat.</p></div></li>
            <li><span>03</span><div><h3>Keep a person in charge</h3><p>Check accuracy, question the answer and consider whether information is safe to share.</p></div></li>
          </ol>
          <p className="workshop-note">Delivered by Eric Nwankwo, AI Vision Consulting.</p>
        </div>
      </div>
    </section>
  );
}
