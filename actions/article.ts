"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createArticle(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const author = formData.get("author") as string;
  const categoryId = formData.get("categoryId") as string;
  const isFeatured = formData.get("isFeatured") === "on";
  const imageUrl = (formData.get("imageUrl") as string) || null;

  // Slug: use user-provided or auto-generate from title
  const rawSlug = (formData.get("slug") as string)?.trim() || title;
  const slug = rawSlug
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

  // SEO Fields
  const metaTitle = (formData.get("metaTitle") as string) || null;
  const metaDescription = (formData.get("metaDescription") as string) || null;
  const metaKeywords = (formData.get("metaKeywords") as string) || null;

  if (!title || !content || !author || !categoryId) return;

  await prisma.article.create({
    data: { title, slug, content, author, categoryId, isFeatured, imageUrl, metaTitle, metaDescription, metaKeywords },
  });

  revalidatePath("/admin/articles");
  redirect("/admin/articles");
}

export async function deleteArticle(id: string) {
  await prisma.article.delete({ where: { id } });
  revalidatePath("/admin/articles");
}

export async function updateArticle(id: string, formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const author = formData.get("author") as string;
  const categoryId = formData.get("categoryId") as string;
  const isFeatured = formData.get("isFeatured") === "on";
  const imageUrl = (formData.get("imageUrl") as string) || null;

  // Slug: use user-provided or auto-generate from title
  const rawSlug = (formData.get("slug") as string)?.trim() || title;
  const slug = rawSlug
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

  // SEO Fields
  const metaTitle = (formData.get("metaTitle") as string) || null;
  const metaDescription = (formData.get("metaDescription") as string) || null;
  const metaKeywords = (formData.get("metaKeywords") as string) || null;

  if (!title || !content || !author || !categoryId) return;

  await prisma.article.update({
    where: { id },
    data: { title, slug, content, author, categoryId, isFeatured, imageUrl, metaTitle, metaDescription, metaKeywords },
  });

  revalidatePath("/admin/articles");
  revalidatePath(`/`);
  redirect("/admin/articles");
}
