"use client";
import React from 'react';
import Link from 'next/link';
import { getOptimizedImageUrl } from '@/lib/cloudinary-client';
import './BlogArticle.css';

export default function BlogArticleClient({ blog }) {
  const bannerBg = blog.image?.includes('cloudinary.com')
    ? getOptimizedImageUrl(blog.image, 1920)
    : blog.image;

  return (
    <div className="blog-article-page">
      <div className="blog-ambient-bg"></div>

      {/* Dynamic Banner using the blog image */}
      <section
        className="blog-article-banner"
        style={{ backgroundImage: `url(${bannerBg})` }}
      >
        <div className="blog-article-banner-content animate-fade-in">
          <div className="blog-article-meta">
            <span className="blog-article-category">{blog.category}</span>
            <span className="blog-article-date">{blog.date}</span>
            {blog.author && <span className="blog-article-author">By {blog.author}</span>}
          </div>
          <h1>{blog.title}</h1>
        </div>
      </section>

      <main className="blog-article-container">
        <article className="blog-article-content glass-panel animate-fade-in delay-1">
          <Link href="/blog" className="back-to-blog">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
            Back to Blog
          </Link>

          <div className="article-body">
            <p className="article-intro">{blog.desc}</p>

            {blog.isSeoGuide ? (
              <div className="seo-guide-content">
                <section className="seo-guide-section">
                  <h2>Understanding the Service &amp; Market Landscape</h2>
                  <p>{blog.overview}</p>
                </section>

                {blog.image && (
                  <figure className="seo-guide-figure">
                    <img
                      src={bannerBg}
                      alt={blog.imageAlt || blog.title}
                      className="seo-guide-image"
                    />
                    <figcaption>{blog.imageAlt || blog.title}</figcaption>
                  </figure>
                )}

                <section className="seo-guide-section">
                  <h2>Key Comparison Criteria</h2>
                  <div className="seo-table-wrapper">
                    <table className="seo-comparison-table">
                      <thead>
                        <tr>
                          <th>Evaluation Factor</th>
                          <th>What to Check</th>
                          <th>Questions to Ask</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blog.criteria?.map((row) => (
                          <tr key={row.factor}>
                            <td><strong>{row.factor}</strong></td>
                            <td>{row.whatToCheck}</td>
                            <td>{row.questionToAsk}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="seo-guide-section">
                  <h2>Comparing Provider Types: Strengths &amp; Limitations</h2>
                  <div className="seo-provider-grid">
                    {blog.providerComparison?.map((item) => (
                      <div className="seo-provider-card" key={item.tier}>
                        <h3>{item.tier}</h3>
                        <p><strong>Best For:</strong> {item.bestFor}</p>
                        <p><strong>Strengths:</strong> {item.strengths}</p>
                        <p><strong>Trade-Offs:</strong> {item.tradeoffs}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="seo-guide-section">
                  <h2>Budget &amp; Project Planning Considerations</h2>
                  <p>{blog.planningNotes}</p>
                </section>

                <section className="seo-guide-section">
                  <h2>Essential Questions to Ask Before Hiring</h2>
                  <ul className="seo-questions-list">
                    {blog.questionsToAsk?.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </section>

                <section className="seo-guide-methodology">
                  <h2>Transparent Methodology &amp; Research Date</h2>
                  <p>{blog.methodology}</p>
                </section>

                <section className="seo-guide-cta">
                  <h2>Explore OXAVYN Services &amp; Start a Project Discussion</h2>
                  <p>
                    Looking for a tailored technical proposal, architecture review, or third-party API integration plan? Connect with our engineering team directly.
                  </p>
                  <div className="seo-guide-links">
                    {blog.relatedLinks?.map((link) => (
                      <Link key={link.href + link.label} href={link.href} className="seo-guide-link-pill">
                        {link.label} &rarr;
                      </Link>
                    ))}
                  </div>
                </section>
              </div>
            ) : (
              blog.content
                ? blog.content
                    .replace(/\\n/g, '\n')
                    .split('\n\n')
                    .map((paragraph, idx) => <p key={idx}>{paragraph}</p>)
                : null
            )}
          </div>
        </article>
      </main>
    </div>
  );
}
