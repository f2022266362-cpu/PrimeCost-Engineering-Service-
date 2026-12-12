import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import SchemaManager from '../components/SchemaManager';
import articles from '../data/blogArticles';
import { getPrerenderData } from '../seo/ssrCollector';
import { SITE_URL } from '../seo/site';
import NotFound from './NotFound';
import QuickQuoteForm from '../components/QuickQuoteForm';

// Per-article related service links, so each guide points readers (and link
// equity) to the most relevant money page instead of the same three every time.
const DEFAULT_RELATED = [
  ['/services/structural-engineering', 'Structural Engineering'],
  ['/services/sign-stamp-services', 'PE Stamp Services'],
  ['/services/permit-correction', 'Permit Corrections'],
];
const RELATED_SERVICES = {
  'structural-engineer-letter-lender-closing': [['/services/structural-engineering', 'Structural Engineering'], ['/services/inspection-assessment', 'Inspection & Assessment'], ['/services/sign-stamp-services', 'PE Stamp Services']],
  'foundation-engineer-letter-houston': [['/services/structural-engineering', 'Structural Engineering'], ['/services/inspection-assessment', 'Inspection & Assessment']],
  'structural-steel-shop-drawings': [['/services/shop-drawings', 'Steel Shop Drawings'], ['/services/sign-stamp-services', 'PE Stamp Services'], ['/services/bim-cad', 'BIM & CAD']],
  'pe-stamp-shop-drawings-texas': [['/services/shop-drawings', 'Steel Shop Drawings'], ['/services/sign-stamp-services', 'PE Stamp Services']],
  'delegated-steel-connection-design': [['/services/shop-drawings', 'Steel Shop Drawings'], ['/services/sign-stamp-services', 'PE Stamp Services'], ['/services/structural-engineering', 'Structural Engineering']],
  'pe-stamping-services': [['/services/sign-stamp-services', 'PE Stamp Services'], ['/services/shop-drawings', 'Steel Shop Drawings'], ['/services/structural-engineering', 'Structural Engineering']],
  'stamped-submittals-building-product-manufacturers': [['/services/sign-stamp-services', 'PE Stamp Services'], ['/services/shop-drawings', 'Steel Shop Drawings'], ['/services/specialty-engineering', 'Specialty Engineering']],
  'houston-permit-rejected': [['/services/permit-correction', 'Permit Corrections'], ['/services/structural-engineering', 'Structural Engineering']],
  'permit-approval-mistakes': [['/services/permit-correction', 'Permit Corrections'], ['/services/structural-engineering', 'Structural Engineering']],
  'as-built-drawings-importance': [['/services/bim-cad', 'BIM & CAD'], ['/services/shop-drawings', 'Steel Shop Drawings']],
  'bim-coordination-cost-reduction': [['/services/bim-cad', 'BIM & CAD'], ['/services/mep-engineering', 'MEP Engineering']],
  'autocad-vs-revit': [['/services/bim-cad', 'BIM & CAD']],
  'foundation-design-basics': [['/services/structural-engineering', 'Structural Engineering'], ['/services/geotechnical-engineering', 'Geotechnical Engineering']],
  'outsource-cad-drafting': [['/services/bim-cad', 'BIM & CAD'], ['/services/shop-drawings', 'Steel Shop Drawings']],
};

// Each article is a real, crawlable URL: /blog/<id>
export default function BlogPost() {
  const { slug } = useParams();
  const meta = articles.find((a) => a.id === slug);

  // Prerendered pages embed the full article, so no fetch is needed on first load.
  const initial = (() => {
    const d = getPrerenderData();
    return d && d.blogPost && d.blogPost.id === slug ? d.blogPost : null;
  })();
  const [post, setPost] = useState(initial);

  useEffect(() => {
    if (!meta || (post && post.id === slug)) return;
    let cancelled = false;
    fetch(`/content/blog/${slug}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('not found'))))
      .then((d) => { if (!cancelled) setPost(d); })
      .catch(() => { if (!cancelled) setPost({ ...meta, content: `<p>${meta.summary}</p>` }); });
    return () => { cancelled = true; };
  }, [slug, meta, post]);

  if (!meta) return <NotFound />;

  const data = post || meta;
  const url = `${SITE_URL}/blog/${slug}`;

  return (
    <div style={styles.page}>
      <SchemaManager
        title={data.metaTitle || data.title}
        description={data.metaDescription || data.summary}
        schemaType="BlogPosting"
        schemaData={{
          headline: data.title,
          description: data.metaDescription || data.summary,
          url,
          keywords: data.focusKeyword,
          datePublished: data.datePublished,
          dateModified: data.dateModified,
        }}
      />
      {data.faq && data.faq.length > 0 && (
        <SchemaManager
          title={data.metaTitle || data.title}
          description={data.metaDescription || data.summary}
          schemaType="FAQ"
          schemaData={{ questions: data.faq }}
        />
      )}

      <article className="container" style={styles.article}>
        <Link to="/blog" style={styles.back}>
          <ArrowLeft size={18} /> <span>All Guides</span>
        </Link>

        <header style={styles.header}>
          <span style={styles.cat}>{data.category?.toUpperCase()} | {data.readTime}{data.dateModified && data.dateModified !== data.datePublished ? <> | Updated <time dateTime={data.dateModified}>{new Date(data.dateModified + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time></> : null}</span>
          <h1 style={styles.title}>{data.title}</h1>
          <div style={styles.metaRow}>
            <span style={styles.metaItem}><User size={14} /> PRIMECOST Engineering Team</span>
            <span style={styles.metaItem}><Calendar size={14} /> {data.datePublished ? <time dateTime={data.datePublished}>{new Date(data.datePublished + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time> : '2026'}</span>
          </div>
        </header>

        <div style={styles.contactStrip}>
          <strong style={{ color: '#0B1B2B' }}>Need this for your project?</strong>{' '}
          Talk to a licensed engineer: <a href="tel:+18322346456" style={styles.stripLink}>(832) 234-6456</a>{' '}
          or <a href={`mailto:Frank.moore@primecost.biz?subject=${encodeURIComponent('Quote request: ' + data.title)}`} style={styles.stripLink}>email your plans</a>.
        </div>

        {post && post.content ? (
          <div
            className="article-content-body"
            style={styles.content}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        ) : (
          <p style={styles.content}>{meta.summary}</p>
        )}

        <QuickQuoteForm source={`Blog: ${data.title}`} />

        {data.faq && data.faq.length > 0 && (
          <section style={styles.faqSection}>
            <h2 style={styles.faqHeading}>Frequently Asked Questions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.faq.map((item, i) => (
                <div key={i} style={styles.faqItem}>
                  <h3 style={styles.faqQ}>{item.question}</h3>
                  <p style={styles.faqA}>{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <aside style={styles.ctaBox}>
          <h2 style={styles.ctaHeading}>Need PE-stamped drawings for your project?</h2>
          <p style={styles.ctaText}>
            PRIMECOST provides structural, MEP and architectural engineering with PE licensing across 49 states.
            Call or email your drawings and we will tell you what it takes to get them sealed.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="tel:+18322346456" style={styles.ctaBtn}>Call (832) 234-6456</a>
            <a href={`mailto:Frank.moore@primecost.biz?subject=${encodeURIComponent('Quote request: ' + data.title)}`} style={styles.ctaBtnAlt}>Email Your Plans</a>
          </div>
          <p style={{ ...styles.ctaText, marginTop: '1rem', marginBottom: 0, fontSize: '0.85rem' }}>
            Related: {(RELATED_SERVICES[slug] || DEFAULT_RELATED).map(([to, label], i) => (
              <React.Fragment key={to}>{i > 0 ? ' · ' : ''}<Link to={to} style={styles.stripLink}>{label}</Link></React.Fragment>
            ))}
          </p>
        </aside>
      </article>
    </div>
  );
}

const styles = {
  page: { backgroundColor: '#FBF7EE', paddingTop: '6.5rem', paddingBottom: '4rem', minHeight: '100vh' },
  article: {
    backgroundColor: '#ffffff', maxWidth: '820px', borderRadius: '16px',
    boxShadow: '0 10px 30px -12px rgba(0,0,0,0.15)', padding: '2rem 2.25rem', marginTop: '2rem',
  },
  back: {
    color: '#1E3A55', fontWeight: '700', fontSize: '0.88rem', display: 'inline-flex',
    alignItems: 'center', gap: '0.4rem', marginBottom: '1rem', textDecoration: 'none',
  },
  header: { borderBottom: '1.5px solid #f1f5f9', paddingBottom: '1rem', marginBottom: '1.25rem' },
  cat: { fontSize: '0.8rem', color: '#FF8A5C', fontWeight: '700', letterSpacing: '1px', display: 'block', marginBottom: '0.5rem' },
  title: { fontSize: '2.2rem', color: '#0f172a', lineHeight: '1.2', marginBottom: '0.75rem' },
  metaRow: { display: 'flex', gap: '1.5rem', fontSize: '0.82rem', color: '#4F5B6A', flexWrap: 'wrap' },
  metaItem: { display: 'flex', alignItems: 'center', gap: '0.3rem' },
  content: { fontSize: '1rem', lineHeight: '1.7', color: '#334155' },
  faqSection: { marginTop: '2.5rem', borderTop: '1.5px solid #f1f5f9', paddingTop: '2rem' },
  faqHeading: { fontSize: '1.4rem', fontWeight: '800', color: '#0B1B2B', marginBottom: '1.25rem', fontFamily: "var(--font-display)" },
  faqItem: { padding: '1.25rem', backgroundColor: '#FBF7EE', borderRadius: '8px', border: '1px solid #e2e8f0' },
  faqQ: { fontSize: '0.95rem', color: '#0B1B2B', margin: '0 0 0.4rem 0' },
  faqA: { fontSize: '0.88rem', color: '#475569', margin: 0, lineHeight: '1.5' },
  contactStrip: {
    backgroundColor: '#fdf8f0', borderLeft: '4px solid #FF8A5C', borderRadius: '6px',
    padding: '0.85rem 1rem', fontSize: '0.92rem', color: '#334155', lineHeight: '1.5', marginBottom: '1.5rem',
  },
  stripLink: { color: '#0B1B2B', fontWeight: '700', textDecoration: 'underline' },
  ctaBox: {
    backgroundColor: '#FBF7EE', border: '1px solid #e2e8f0', borderRadius: '12px',
    padding: '2rem', marginTop: '3rem', textAlign: 'center',
  },
  ctaHeading: { fontSize: '1.15rem', color: '#0f172a', marginBottom: '0.5rem' },
  ctaText: { fontSize: '0.9rem', color: '#475569', lineHeight: '1.5', marginBottom: '1.25rem' },
  ctaBtn: {
    backgroundColor: '#0B1B2B', color: '#fff', padding: '0.7rem 1.4rem', borderRadius: '8px',
    fontWeight: '700', textDecoration: 'none', fontSize: '0.9rem',
  },
  ctaBtnAlt: {
    backgroundColor: 'transparent', color: '#0B1B2B', border: '1.5px solid #0B1B2B', padding: '0.7rem 1.4rem',
    borderRadius: '8px', fontWeight: '700', textDecoration: 'none', fontSize: '0.9rem',
  },
};
