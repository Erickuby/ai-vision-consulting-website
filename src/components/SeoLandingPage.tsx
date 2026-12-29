import { VatNotice, FreeTrainingComparison } from './PricingContext';
import { pricingPolicy } from '../data/pricingPolicy';
import { trainingBookingUrl } from '../data/trainingSelection';
import { ArrowRight, Calendar } from 'lucide-react';
import type { SiteRoute } from '../data/routes';
import { Contact } from './Contact';
import { PageHeroArtwork } from './PageHeroArtwork';
import { ContentReview } from './ContentReview';
import { CaseStudies } from './CaseStudies';
import { ClientQuoteBlock } from './ClientQuoteBlock';

const serviceLinks = [
  ['/ai-voice-assistant/', 'AI voice assistants'],
  ['/ai-training-newcastle/', 'AI training Newcastle'],
  ['/copilot-training-newcastle/', 'Copilot training Newcastle'],
  ['/ai-automation-consultant-newcastle/', 'AI automation consulting'],
  ['/corporate-ai-training-uk/', 'Corporate AI training'],
  ['/small-business-ai-automation/', 'Small-business automation'],
  ['/community-employability-ai-training/', 'Community AI training'],
  ['/services/ai-policy-and-governance/', 'AI policy and governance'],
  ['/services/ai-workflow-audit/', 'AI readiness and workflow audit'],
] as const;

export function Breadcrumbs({ current, parent }: { current: string; parent?: { path: string; label: string } }) {
  return (
    <nav aria-label="Breadcrumb" className="seo-breadcrumbs">
      <a href="/">Home</a><span aria-hidden="true">/</span>{parent && <><a href={parent.path}>{parent.label}</a><span aria-hidden="true">/</span></>}<span aria-current="page">{current}</span>
    </nav>
  );
}

const sectionId = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function SeoLandingPage({ route }: { route: SiteRoute }) {
  const showContact = route.kind === 'contact';
  // Service pages sent every visitor to the contact form, so the highest intent pages on
  // the site had no route to the calendar at all. That is a second step and a second
  // decision in front of the one action worth having. The form stays, as a quieter option
  // for people who would rather write than book.
  const bookDirect = route.kind === 'service' || route.path === '/case-studies/';
  const courseBooking = route.course ? trainingBookingUrl(`Training enquiry: ${route.h1}. ${route.course.corporateOnly ? 'Corporate workshop: please help scope our requirements.' : `One focused hour: £${route.course.price}. ${pricingPolicy.vatShort}`} My goal is: `) : undefined;

  return (
    <main id="main-content" className="seo-page">
      <section className="seo-hero">
        <div className="seo-container">
          <Breadcrumbs current={route.h1} parent={route.parent} />
          <div className="page-hero-layout"><div className="page-hero-copy">
          <span className="badge badge-cyan">{route.eyebrow}</span>
          <h1>{route.h1}</h1>
          <p className="seo-lead">{route.intro}</p>
          {route.course && <p>{route.course.corporateOnly ? 'Corporate-only workshop. Scope and price agreed with your organisation.' : `£${route.course.price} for one focused hour. Free discovery call available.`}</p>}
          {(route.kind === 'service' || route.course) && <VatNotice full />}
          <div className="seo-actions">
            {route.heroLinks ? route.heroLinks.map((link, index) => <a className={index ? 'btn-secondary' : 'btn-primary'} href={link.href} key={link.href}>{link.label}</a>) : <>
            <a
              className="btn-primary"
              href={courseBooking ?? (showContact || bookDirect ? 'https://cal.com/eric-nwankwo/ai-discovery-call' : '/contact/')}
              target={showContact || bookDirect || courseBooking ? '_blank' : undefined}
              rel={showContact || bookDirect || courseBooking ? 'noopener noreferrer' : undefined}
              data-conversion-placement={`Hero: ${route.path}`}
            >
              {showContact || bookDirect ? <Calendar size={16} /> : null}
              {courseBooking ? 'Discuss this session on a free call' : showContact ? 'Book on Cal.com' : bookDirect ? 'Book a free discovery call' : 'Discuss your requirement'}
              {!showContact && !bookDirect ? <ArrowRight size={16} /> : null}
            </a>
            {route.path !== '/pricing/' && <a className="btn-secondary" href={route.pricingHref ?? '/pricing/'}>View pricing</a>}
            {bookDirect && <a className="hero-text-link" href="/contact/">Rather write than talk? Send a brief →</a>}
            </>}
          </div>
          </div><PageHeroArtwork path={route.path} /></div>
        </div>
      </section>

      {route.course && !route.course.corporateOnly && <section className="seo-content-section"><div className="seo-container"><FreeTrainingComparison condensed /></div></section>}

      {route.sections.filter(section => !route.course || section.heading !== 'You will leave with').map((section) => (
        <section className="seo-content-section" id={section.id ?? sectionId(section.heading)} key={section.heading}>
          <div className="seo-container seo-article-copy">
            {section.client && <a className="client-logo" href={section.client.website} target="_blank" rel="noopener noreferrer"><img src={section.client.logo} alt={section.client.logoAlt} width="490" height="289" loading="lazy" /></a>}
            <h2>{section.heading}</h2>
            {section.image && (
              <figure className="seo-section-figure">
                <img src={section.image.src} alt={section.image.alt} width={section.image.width} height={section.image.height} loading="lazy" decoding="async" />
              </figure>
            )}
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            {section.quote && <ClientQuoteBlock quote={section.quote} />}
            {section.downloads && <div className="seo-actions">{section.downloads.map((file, index) => <a className={index ? 'btn-secondary' : 'btn-primary'} href={file.href} key={file.href}>{file.label}</a>)}</div>}
            {section.links && <ul>{section.links.map(link => <li key={link.href}><a href={link.href} {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{link.label}</a></li>)}</ul>}
          </div>
        </section>
      ))}

      {route.videos?.length ? (
        <section className="seo-content-section" aria-labelledby="workshop-clips-heading">
          <div className="seo-container">
            <h2 id="workshop-clips-heading">{route.videosHeading ?? 'Clips from a delivered workshop'}</h2>
            <div className="seo-video-grid">
              {route.videos.map((video) => (
                <figure className="seo-video" key={video.src}>
                  <video controls preload="none" playsInline poster={video.poster} width={video.width} height={video.height}>
                    <source src={video.src} type="video/mp4" />
                  </video>
                  <figcaption><strong>{video.title}</strong> {video.description}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {route.path === '/case-studies/' && <CaseStudies />}

      {route.relatedLinks?.length ? <section className="seo-content-section"><div className="seo-container seo-article-copy"><h2>{route.course ? 'Read before your session' : 'Further reading'}</h2><ul>{route.relatedLinks.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul></div></section> : null}

      {route.relatedCourses?.length ? (
        <section className="seo-content-section" aria-labelledby="related-courses-heading">
          <div className="seo-container seo-article-copy">
            <h2 id="related-courses-heading">Other sessions in this track</h2>
            <ul>
              {route.relatedCourses.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
            </ul>
          </div>
        </section>
      ) : null}

      {route.faqs && route.faqs.length > 0 && (
        <section className="seo-content-section" aria-labelledby="faq-heading">
          <div className="seo-container">
            <h2 id="faq-heading">Frequently asked questions</h2>
            <div className="seo-faqs">
              {route.faqs.map((item) => (
                <details key={item.question} open><summary>{item.question}</summary><p>{item.answer}</p></details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* A visitor who reads a whole service page was previously offered nothing but more
          links. This is the one action worth having, put where they finish reading. */}
      {bookDirect && (
        <section className="seo-content-section" aria-labelledby="book-call-heading">
          <div className="seo-container seo-article-copy">
            <h2 id="book-call-heading">Talk it through before you commit</h2>
            <p>
              Twenty minutes with Eric, free, and no obligation. Bring the work you want people to do
              differently afterwards. You will get a straight answer on the smallest thing that would
              help, even when that turns out not to be a workshop.
            </p>
            <div className="seo-actions">
              <a
                className="btn-primary"
                href="https://cal.com/eric-nwankwo/ai-discovery-call"
                target="_blank"
                rel="noopener noreferrer"
                data-conversion-placement={`Closing CTA: ${route.path}`}
              >
                <Calendar size={16} />Book a free discovery call
              </a>
              <a className="btn-secondary" href="/contact/">Send a brief instead</a>
            </div>
          </div>
        </section>
      )}

      {showContact && <Contact source="Contact page form" />}

      <section className="seo-content-section" aria-labelledby="explore-heading">
        <div className="seo-container seo-link-panel">
          <h2 id="explore-heading">Explore practical AI support</h2>
          <div className="seo-link-grid">
            {serviceLinks.filter(([href]) => href !== route.path).map(([href, label]) => <a href={href} key={href}>{label}<ArrowRight size={15} /></a>)}
            <a href="/about-eric-nwankwo/">About Eric Nwankwo<ArrowRight size={15} /></a>
            <a href="/case-studies/">Engagement examples<ArrowRight size={15} /></a>
          </div>
        </div>
      </section>
      {route.course && route.sections.filter(section => section.heading === 'You will leave with').map(section => <section className="seo-content-section" key={section.heading}><div className="seo-container seo-article-copy"><h2>{section.heading}</h2><ul>{section.bullets?.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></div></section>)}
      {(route.kind === 'service' || route.kind === 'course') && <ContentReview path={route.path} />}
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main id="main-content" className="seo-page">
      <section className="seo-hero"><div className="seo-container">
        <Breadcrumbs current="Page not found" />
        <span className="badge badge-cyan">404 error</span>
        <h1>Page not found</h1>
        <p className="seo-lead">The page may have moved or the address may be incorrect. Choose a useful destination below.</p>
        <PageHeroArtwork path="/404.html" />
        <div className="seo-actions"><a className="btn-primary" href="/">Return home</a><a className="btn-secondary" href="/contact/">Contact us</a></div>
        <div className="seo-link-grid seo-not-found-links">
          {serviceLinks.slice(0, 3).map(([href, label]) => <a href={href} key={href}>{label}<ArrowRight size={15} /></a>)}
          <a href="/pricing/">Pricing<ArrowRight size={15} /></a>
        </div>
      </div></section>
    </main>
  );
}
