import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js');
const server = await import(`${pathToFileURL(serverEntry).href}?t=${Date.now()}`);
const template = await readFile(path.join(distDir, 'index.html'), 'utf8');

const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const safeJson = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');

function structuredData(route) {
  const canonical = server.routeCanonical(route);
  const offer = (name, price, starting = false) => ({
    '@type': 'Offer', name, url: canonical,
    price: String(price).replace(/[^0-9.]/g, ''), priceCurrency: 'GBP',
    validFrom: server.pricingPolicy.validFrom,
    description: `${starting ? 'Starting price; scope and final quote agreed before booking. ' : 'One focused individual hour. '}${server.pricingPolicy.vatStatement} Software and usage charges are separate.`,
    seller: { '@id': `${server.SITE_URL}/#organisation` },
    priceSpecification: {
      '@type': 'PriceSpecification', price: String(price).replace(/[^0-9.]/g, ''),
      priceCurrency: 'GBP', valueAddedTaxIncluded: true,
      description: server.pricingPolicy.vatStatement,
    },
  });
  const personId = `${server.SITE_URL}/about-eric-nwankwo/#eric-nwankwo`;
  const pageType = route.kind === 'contact'
    ? 'ContactPage'
    : route.path === '/about-eric-nwankwo/'
      ? 'ProfilePage'
      : route.path === '/case-studies/' || route.kind === 'pricing'
        ? 'CollectionPage'
        : 'WebPage';
  const graph = [
    {
      '@type': ['ProfessionalService', 'Organization'],
      '@id': `${server.SITE_URL}/#organisation`,
      name: 'AI Vision Consulting',
      url: `${server.SITE_URL}/`,
      logo: `${server.SITE_URL}/logo.svg`,
      image: `${server.SITE_URL}/og-image-v2.png`,
      email: 'eric.nwankwo@aivisionconsulting.co.uk',
      telephone: '+447341183915',
      priceRange: '££',
      founder: { '@id': personId },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Newcastle upon Tyne',
        addressRegion: 'Tyne and Wear',
        addressCountry: 'GB',
      },
      areaServed: [
        { '@type': 'City', name: 'Newcastle upon Tyne' },
        { '@type': 'City', name: 'Gateshead' },
        { '@type': 'City', name: 'Sunderland' },
        { '@type': 'AdministrativeArea', name: 'North East England' },
        { '@type': 'Country', name: 'United Kingdom' },
      ],
      knowsAbout: [
        'Practical AI training',
        'AI workflow automation',
        'Microsoft Copilot training',
        'Employability and jobseeker AI skills',
      ],
      sameAs: [
        'https://www.linkedin.com/company/ai-vision-consulting-uk/',
        'https://www.instagram.com/aivisionconsulting/',
        'https://www.youtube.com/@EricExplainsAI',
        'https://www.tiktok.com/@aivisionconsultingltd',
        'https://www.facebook.com/profile.php?id=61585002446584',
      ],
    },
    {
      '@type': pageType,
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: route.title,
      description: route.description,
      isPartOf: { '@id': `${server.SITE_URL}/#website` },
      about: { '@id': `${server.SITE_URL}/#organisation` },
      inLanguage: 'en-GB',
      // Mirrors the visible "Last reviewed" footer, which reads the same metadata.
      ...(route.lastReviewed ? { dateModified: route.lastReviewed } : {}),
      ...(route.kind !== 'legal' && route.kind !== 'not-found' ? { author: { '@id': personId } } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': `${server.SITE_URL}/#website`,
      url: `${server.SITE_URL}/`,
      name: 'AI Vision Consulting',
      publisher: { '@id': `${server.SITE_URL}/#organisation` },
    },
  ];

  if (route.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${server.SITE_URL}/` },
        ...(route.parent ? [{ '@type': 'ListItem', position: 2, name: route.parent.label, item: `${server.SITE_URL}${route.parent.path}` }] : []),
        { '@type': 'ListItem', position: route.parent ? 3 : 2, name: route.h1, item: canonical },
      ],
    });
  }

  if (route.kind === 'service') {
    const isNewcastleService = route.path.includes('newcastle');
    graph.push({
      '@type': 'Service',
      name: route.h1,
      description: route.description,
      provider: { '@id': `${server.SITE_URL}/#organisation` },
      areaServed: isNewcastleService
        ? { '@type': 'City', name: 'Newcastle upon Tyne' }
        : { '@type': 'Country', name: 'United Kingdom' },
      url: canonical,
      ...(route.serviceOffer ? { offers: offer(route.serviceOffer.name, route.serviceOffer.price, true) } : {}),
    });
  }

  if (route.course) {
    const price = route.course.corporateOnly ? server.corporateTrainingPackages[0].price : route.course.price;
    graph.push({
      '@type': 'Course', '@id': `${canonical}#course`, name: route.h1,
      description: route.description, url: canonical, inLanguage: 'en-GB',
      provider: { '@id': `${server.SITE_URL}/#organisation` },
      offers: offer(route.h1, price, route.course.corporateOnly),
      hasCourseInstance: {
        '@type': 'CourseInstance', courseMode: 'Instructor-led',
        courseWorkload: route.course.corporateOnly ? 'PT90M' : 'PT60M',
      },
    });
  }

  // One Person node on every page, so the WebPage author and Organization founder
  // references always resolve inside the same graph.
  graph.push({
    '@type': 'Person',
    '@id': personId,
    name: 'Eric Nwankwo',
    jobTitle: 'Founder and AI Trainer',
    worksFor: { '@id': `${server.SITE_URL}/#organisation` },
    url: `${server.SITE_URL}/about-eric-nwankwo/`,
    image: `${server.SITE_URL}/profile-clean-v2.webp`,
    knowsAbout: ['Microsoft 365 Copilot training', 'Practical AI training', 'AI workflow automation', 'Responsible AI use'],
    sameAs: ['https://www.linkedin.com/in/eric-nwankwo/', 'https://www.youtube.com/@EricExplainsAI'],
  });

  // Books. A book exists as a work while it is being written, so the Book node is emitted
  // from the day the page goes up. Anything that would claim it is on sale (an Amazon url,
  // an ISBN, an offer) is only emitted once route.books carries it, which happens at launch.
  for (const book of route.books ?? []) {
    graph.push({
      '@type': 'Book',
      '@id': `${canonical}#${book.slug}`,
      name: book.name,
      ...(book.subtitle ? { alternativeHeadline: book.subtitle } : {}),
      description: book.description,
      author: { '@id': personId },
      publisher: { '@id': `${server.SITE_URL}/#organisation` },
      inLanguage: 'en-GB',
      about: book.about,
      ...(book.image ? { image: `${server.SITE_URL}${book.image}` } : {}),
      ...(book.series ? { isPartOf: { '@type': 'BookSeries', name: book.series } } : {}),
      ...(book.url ? { url: book.url, sameAs: book.url } : { url: canonical }),
      ...(book.isbn ? { isbn: book.isbn } : {}),
      ...(book.datePublished ? { datePublished: book.datePublished } : {}),
      ...(book.bookFormat ? { bookFormat: book.bookFormat } : {}),
      ...(book.numberOfPages ? { numberOfPages: book.numberOfPages } : {}),
      ...(book.editions?.length ? {
        workExample: book.editions.map((edition) => ({
          '@type': 'Book',
          bookFormat: edition.bookFormat,
          url: edition.url,
          inLanguage: 'en-GB',
          ...(edition.isbn ? { isbn: edition.isbn } : {}),
          ...(edition.datePublished ? { datePublished: edition.datePublished } : {}),
          ...(edition.numberOfPages ? { numberOfPages: edition.numberOfPages } : {}),
          offers: {
            '@type': 'Offer',
            url: edition.url,
            price: edition.price,
            priceCurrency: 'GBP',
            availability: 'https://schema.org/InStock',
            seller: { '@type': 'Organization', name: 'Amazon.co.uk' },
          },
        })),
      } : {}),
    });
  }

  for (const video of route.videos ?? []) {
    graph.push({
      '@type': 'VideoObject',
      name: video.title,
      description: video.description,
      thumbnailUrl: `${server.SITE_URL}${video.poster}`,
      contentUrl: `${server.SITE_URL}${video.src}`,
      uploadDate: video.uploadDate,
      duration: video.duration,
      inLanguage: 'en-GB',
      publisher: { '@id': `${server.SITE_URL}/#organisation` },
    });
  }

  if (route.kind === 'pricing') {
    graph.push({
      '@type': 'OfferCatalog',
      name: 'AI training and consulting services',
      url: canonical,
      itemListElement: [...server.individualTrainingPackages, server.privateGroupPackage, ...server.corporateTrainingPackages, ...server.consultancyOffers].map((item) => ({
        '@type': 'Offer',
        name: item.name,
        description: `${/^from/i.test(item.price) ? 'Starting price; the final quote depends on scope. ' : ''}${item.format}. ${item.description} ${server.pricingPolicy.vatStatement}`,
        price: item.price.replace(/[^0-9.]/g, ''),
        priceCurrency: 'GBP',
        validFrom: server.pricingPolicy.validFrom,
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: item.price.replace(/[^0-9.]/g, ''),
          priceCurrency: 'GBP',
          valueAddedTaxIncluded: true,
          description: server.pricingPolicy.vatStatement,
        },
        url: item.href ? `${server.SITE_URL}${item.href}` : canonical,
        itemOffered: {
          '@type': 'Service',
          name: item.name,
          provider: { '@id': `${server.SITE_URL}/#organisation` },
        },
      })),
    });
  }

  if (route.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

function createHead(route) {
  const canonical = server.routeCanonical(route);
  const image = `${server.SITE_URL}/og-image-v2.png`;
  return [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    route.noindex ? '<meta name="robots" content="noindex, follow" />' : '',
    route.noindex ? '' : `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:locale" content="en_GB" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    route.noindex ? '' : `<script type="application/ld+json">${safeJson(structuredData(route))}</script>`,
  ].filter(Boolean).join('\n    ');
}

function outputPath(routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html');
  if (routePath === '/404.html') return path.join(distDir, '404.html');
  return path.join(distDir, routePath.replace(/^\//, ''), 'index.html');
}

function textContent(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z0-9#]+;/gi, ' ').replace(/\s+/g, ' ').trim();
}

const errors = [];
const seenTitles = new Set();
const seenCanonicals = new Set();
for (const route of server.siteRoutes) {
  const appHtml = server.render(route.path);
  const html = template.replace('<!--seo-head-->', createHead(route)).replace('<!--app-html-->', appHtml);
  const file = outputPath(route.path);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);

  const h1Count = (html.match(/<h1(?:\s|>)/gi) || []).length;
  const titleCount = (html.match(/<title>/gi) || []).length;
  const canonicalCount = (html.match(/<link rel="canonical"/gi) || []).length;
  const contentLength = textContent(appHtml).length;
  const minimum = route.kind === 'not-found' ? 150 : 500;
  if (h1Count !== 1) errors.push(`${route.path}: expected one H1, found ${h1Count}`);
  if (titleCount !== 1) errors.push(`${route.path}: expected one title, found ${titleCount}`);
  const expectedCanonicalCount = route.noindex ? 0 : 1;
  if (canonicalCount !== expectedCanonicalCount) errors.push(`${route.path}: expected ${expectedCanonicalCount} canonical, found ${canonicalCount}`);
  if (!html.includes(`<meta name="description" content="${escapeHtml(route.description)}"`)) errors.push(`${route.path}: missing route description`);
  if (!html.includes('<meta property="og:title"')) errors.push(`${route.path}: missing Open Graph tags`);
  if (contentLength < minimum) errors.push(`${route.path}: only ${contentLength} characters of rendered content (minimum ${minimum})`);
  if (seenTitles.has(route.title)) errors.push(`${route.path}: duplicate title ${route.title}`);
  seenTitles.add(route.title);
  if (!route.noindex) {
    const canonical = server.routeCanonical(route);
    if (seenCanonicals.has(canonical)) errors.push(`${route.path}: duplicate canonical ${canonical}`);
    seenCanonicals.add(canonical);
  }
  console.log(`prerendered ${route.path} -> ${path.relative(root, file)} (${contentLength} chars)`);
}

await rm(path.join(distDir, 'src'), { recursive: true, force: true });
for (const slug of [
  'what-is-ai',
  '8-ai-prompts-every-job-seeker-needs-right-now',
  'use-ai-civil-service-application',
  'ai-training-for-employees',
  'what-to-automate-first-small-business',
  'whatsapp-lead-automation-small-business',
  'ai-chatbot-for-your-website',
  'how-to-start-an-ai-side-hustle',
]) {
  try {
    await readFile(path.join(distDir, 'blog', `${slug}.html`), 'utf8');
  } catch {
    errors.push(`/blog/${slug}: static article missing from clean build`);
  }
}
// Asset names are hashed, so the blog pages get their background script tag here.
const blogScript = (await readdir(path.join(distDir, 'assets'))).find((name) => /^blog-background-.+\.js$/.test(name));
if (!blogScript) errors.push('blog: animated background script missing from build');
else for (const name of (await readdir(path.join(distDir, 'blog'))).filter((entry) => entry.endsWith('.html'))) {
  const file = path.join(distDir, 'blog', name);
  const html = await readFile(file, 'utf8');
  if (!html.includes('</body>')) errors.push(`/blog/${name}: no closing body tag`);
  await writeFile(file, html.replace('</body>', `  <script type="module" src="/assets/${blogScript}"></script>\n  </body>`));
}
await rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Verified ${server.siteRoutes.length} prerendered routes.`);
