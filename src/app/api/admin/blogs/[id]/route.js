import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import mongoose from 'mongoose';
import Blog from '../../../../../models/Blog';

async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(process.env.MONGODB_URI);
}

export async function DELETE(req, { params }) {
  try {
    const resolvedParams = await params;
    await connectToDatabase();
    await Blog.findByIdAndDelete(resolvedParams.id);
    revalidatePath('/blog');
    revalidatePath('/blog/[id]', 'page');
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const resolvedParams = await params;
    await connectToDatabase();
    const updateOps = { ...await req.json() };
    delete updateOps._id;
    delete updateOps.__v;
    const unsetOps = {};

    if (typeof updateOps.slug === 'string') {
      const cleaned = updateOps.slug
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '');
      if (cleaned) {
        updateOps.slug = cleaned;
      } else {
        delete updateOps.slug;
        unsetOps.slug = 1;
      }
    }

    updateOps.updatedAt = new Date().toISOString().split('T')[0];

    const queryUpdate =
      Object.keys(unsetOps).length > 0
        ? { $set: updateOps, $unset: unsetOps }
        : { $set: updateOps };

    const updatedData = await Blog.findByIdAndUpdate(resolvedParams.id, queryUpdate, { new: true });
    revalidatePath('/blog');
    revalidatePath('/blog/[id]', 'page');
    if (updatedData?.slug) {
      revalidatePath(`/blog/${updatedData.slug}`);
    }
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ success: true, data: updatedData });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
