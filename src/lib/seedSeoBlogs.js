import Blog from '@/models/Blog';
import Settings from '@/models/Settings';
import { SEO_COMPARISON_ARTICLES } from '@/data/seoComparisonArticles';

let inFlightSeed = null;

async function runSeed() {
  const alreadySeeded = await Settings.findOne({ key: 'seoBlogsSeeded' }).lean();
  if (alreadySeeded?.value) return;

  for (const article of SEO_COMPARISON_ARTICLES) {
    const contentSummary = [
      article.overview,
      article.planningNotes,
      article.methodology,
    ]
      .filter(Boolean)
      .join('\n\n');

    await Blog.updateOne(
      { slug: article.slug },
      {
        $setOnInsert: {
          title: article.title,
          slug: article.slug,
          seoTitle: article.seoTitle,
          metaDescription: article.metaDescription,
          category: article.category,
          date: article.date,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          author: article.author,
          imageAlt: article.imageAlt,
          desc: article.desc,
          content: contentSummary || article.desc,
          image: article.image,
          isSeoGuide: true,
          overview: article.overview,
          methodology: article.methodology,
          planningNotes: article.planningNotes,
          criteria: article.criteria || [],
          providerComparison: article.providerComparison || [],
          questionsToAsk: article.questionsToAsk || [],
          relatedLinks: article.relatedLinks || [],
        },
      },
      { upsert: true }
    );
  }

  await Settings.findOneAndUpdate(
    { key: 'seoBlogsSeeded' },
    { key: 'seoBlogsSeeded', value: true },
    { upsert: true, returnDocument: 'after' }
  );
}

export async function ensureSeoBlogsSeeded() {
  if (!inFlightSeed) {
    inFlightSeed = runSeed().finally(() => {
      inFlightSeed = null;
    });
  }
  return inFlightSeed;
}
