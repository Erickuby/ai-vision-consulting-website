import { caseStudies } from '../data/caseStudies';
import { ClientQuoteBlock } from './ClientQuoteBlock';

export function CaseStudies() {
  return <section className="seo-content-section" aria-labelledby="completed-training"><div className="seo-container seo-article-copy">
    <h2 id="completed-training">Completed training</h2>
    {caseStudies.map(study => <article key={study.id} id={study.id} className="case-study-card">
      {study.client && <a className="client-logo" href={study.client.website} target="_blank" rel="noopener noreferrer"><img src={study.client.logo} alt={study.client.logoAlt} width="490" height="289" loading="lazy" /></a>}
      <p className="eyebrow">{study.delivery}</p>
      <h3>{study.title}</h3>
      {study.paragraphs.map(text => <p key={text}>{text}</p>)}
      {study.topics && <><h4>What the workshop covered</h4><ul>{study.topics.map(topic => <li key={topic}>{topic}</li>)}</ul></>}
      {study.weeks && <><h4>The twelve weekly topics</h4><ol className="programme-weeks">{study.weeks.map(week => <li key={week.number}><a href={week.href}>{week.title}</a></li>)}</ol></>}
      {study.resources && <><h4>Practical resources</h4><p>{study.resources}</p></>}
      {study.quote && <ClientQuoteBlock quote={study.quote} />}
      {study.highlight && <><h4>Watch the highlights</h4><div className="case-video case-video-wide">
        <iframe src={`https://www.youtube-nocookie.com/embed/${study.highlight.id}`} title={study.highlight.title} loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      </div></>}
      {study.shorts && study.shorts.length > 0 && <><h4>Short clips from the day</h4><div className="case-shorts">
        {study.shorts.map(clip => <div key={clip.id} className="case-video case-video-tall">
          <iframe src={`https://www.youtube-nocookie.com/embed/${clip.id}`} title={clip.title} loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        </div>)}
      </div></>}
      {study.blogHref && <p><a href={study.blogHref}>Read the full write-up of the day</a></p>}
    </article>)}
  </div></section>;
}
