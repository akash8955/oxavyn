import React from 'react';
import Link from 'next/link';
import './ServiceSeoAppendix.css';

export default function ServiceSeoAppendix({
  compact = false,
  summaryLabel,
  eyebrow = 'DETAILED OVERVIEW',
  sections = [],
  processHeading,
  processSteps = [],
  costHeading,
  costParagraph,
  faqHeading = 'Frequently Asked Questions',
  faqs = [],
  linksHeading = 'Related OXAVYN Solutions',
  internalLinks = [],
}) {
  const accordionLabel = summaryLabel || `${faqHeading} & Service Details`;

  const innerContent = (
    <div className="seo-appendix-container">
      {sections.length > 0 && (
        <div className="seo-appendix-block">
          <span className="seo-appendix-eyebrow">{eyebrow}</span>
          <div className="seo-sections-grid">
            {sections.map((sec) => (
              <article className="seo-topic-card" key={sec.heading}>
                <h2>{sec.heading}</h2>
                {sec.paragraphs?.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="seo-topic-list">
                    {sec.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      )}

      {processSteps.length > 0 && (
        <div className="seo-appendix-block seo-process-box">
          <h2>{processHeading}</h2>
          <ol className="seo-process-list">
            {processSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {costHeading && costParagraph && (
        <div className="seo-appendix-block seo-cost-box">
          <h2>{costHeading}</h2>
          <p>{costParagraph}</p>
        </div>
      )}

      {faqs.length > 0 && (
        <div className="seo-appendix-block">
          <h2 className="seo-faq-title">{faqHeading}</h2>
          <div className="seo-faq-grid">
            {faqs.map((faq) =>
              compact ? (
                <details className="seo-faq-card seo-faq-accordion" key={faq.q}>
                  <summary>
                    <h3>{faq.q}</h3>
                  </summary>
                  <p>{faq.a}</p>
                </details>
              ) : (
                <article className="seo-faq-card" key={faq.q}>
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </article>
              )
            )}
          </div>
        </div>
      )}

      {internalLinks.length > 0 && (
        <nav className="seo-appendix-links-box" aria-label={linksHeading}>
          <h3>{linksHeading}</h3>
          <div className="seo-links-row">
            {internalLinks.map((link) => (
              <Link key={link.href + link.label} href={link.href} className="seo-link-chip">
                {link.label} &rarr;
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  );

  if (compact) {
    return (
      <aside className="seo-compact-wrapper" aria-label={accordionLabel}>
        <div className="seo-compact-inner">
          <details className="seo-compact-drawer">
            <summary className="seo-compact-summary">
              <span className="seo-compact-label">{accordionLabel}</span>
              <span className="seo-compact-toggle-icon" aria-hidden="true">+</span>
            </summary>
            <div className="seo-compact-content">{innerContent}</div>
          </details>
        </div>
      </aside>
    );
  }

  return <section className="seo-appendix-wrapper">{innerContent}</section>;
}
