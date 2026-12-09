import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, trim: true, unique: true, sparse: true },
  seoTitle: { type: String },
  metaDescription: { type: String },
  category: { type: String, required: true },
  date: { type: String, required: true },
  publishedAt: { type: String },
  updatedAt: { type: String },
  author: { type: String },
  imageAlt: { type: String },
  desc: { type: String, required: true },
  content: { type: String, default: '' },
  image: { type: String, required: true },
  isSeoGuide: { type: Boolean, default: false },
  overview: { type: String },
  methodology: { type: String },
  planningNotes: { type: String },
  criteria: [
    {
      factor: String,
      whatToCheck: String,
      questionToAsk: String,
    },
  ],
  providerComparison: [
    {
      tier: String,
      bestFor: String,
      strengths: String,
      tradeoffs: String,
    },
  ],
  questionsToAsk: [{ type: String }],
  relatedLinks: [
    {
      label: String,
      href: String,
    },
  ],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Blog || mongoose.model('Blog', blogSchema);
