import type { ClientQuote } from '../data/caseStudies';

export function ClientQuoteBlock({ quote }: { quote: ClientQuote }) {
  return <figure className="client-quote">
    <div className="review-stars" role="img" aria-label="5 out of 5 stars">{'★★★★★'}</div>
    <blockquote>“{quote.text}”</blockquote>
    <figcaption>{quote.name}<span>{quote.source}</span></figcaption>
  </figure>;
}
