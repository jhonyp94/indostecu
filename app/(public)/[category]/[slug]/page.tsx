import prisma from "@/lib/db";
import Sidebar from "@/components/Sidebar";
import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { category: true },
  });
  if (!article) return {};
  return {
    title: article.metaTitle || article.title,
    description: article.metaDescription || "",
    keywords: article.metaKeywords || "",
    openGraph: {
      title: article.metaTitle || article.title,
      description: article.metaDescription || "",
      images: article.imageUrl ? [article.imageUrl] : [],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category: categorySlug, slug } = await params;

  const article = await prisma.article.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!article || article.category.slug !== categorySlug) return notFound();

  // Increment views
  await prisma.article.update({
    where: { id: article.id },
    data: { views: { increment: 1 } },
  });

  // Related articles from same category
  const related = await prisma.article.findMany({
    where: { categoryId: article.categoryId, id: { not: article.id } },
    take: 3,
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  function formatDate(date: Date) {
    return new Date(date).toLocaleDateString("id-ID", {
      weekday: "long", day: "2-digit", month: "long", year: "numeric",
    });
  }

  function formatTime(date: Date) {
    return new Date(date).toLocaleTimeString("id-ID", {
      hour: "2-digit", minute: "2-digit",
    }) + " WIB";
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">

      {/* Breadcrumb */}
      <nav className="text-sm font-medium text-gray-500 mb-6 flex items-center gap-2">
        <a href="/" className="hover:text-primary transition-colors">Home</a>
        <span>/</span>
        <a href={`/${article.category.slug}`} className="text-primary hover:underline">{article.category.name}</a>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">

        {/* Main Article */}
        <div className="w-full lg:w-8/12 bg-white p-4 sm:p-8 rounded-xl shadow-sm">

          {/* Category Badge */}
          <a href={`/${article.category.slug}`}>
            <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider mb-4 inline-block">
              {article.category.name}
            </span>
          </a>

          {/* Article Title */}
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight mb-4">
            {article.title}
          </h1>

          {/* Author & Date */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-gray-100 py-3 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-lg">
                {article.author.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">{article.author}</p>
                <p className="text-xs text-gray-500">Jurnalis Indostecu</p>
              </div>
            </div>
            <div className="text-xs text-gray-500 flex items-center gap-2">
              <span>{formatDate(article.createdAt)}</span>
              <span>|</span>
              <span>{formatTime(article.createdAt)}</span>
            </div>
          </div>

          {/* Social Share Buttons */}
          <div className="flex gap-2 mb-6">
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
               target="_blank" rel="noopener noreferrer"
               className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold hover:opacity-80 transition-opacity">FB</a>
            <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}`}
               target="_blank" rel="noopener noreferrer"
               className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-white text-xs font-bold hover:opacity-80 transition-opacity">X</a>
            <a href={`https://wa.me/?text=${encodeURIComponent(article.title)}`}
               target="_blank" rel="noopener noreferrer"
               className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold hover:opacity-80 transition-opacity">WA</a>
          </div>

          {/* Featured Image */}
          {article.imageUrl && (
            <div className="relative w-full h-[300px] sm:h-[450px] rounded-lg overflow-hidden mb-3">
              <Image
                src={article.imageUrl}
                alt={article.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
          {article.imageUrl && (
            <p className="text-xs text-gray-400 text-center mb-8 italic">Foto: Indostecu News</p>
          )}

          {/* Article Content (rendered HTML from TipTap) */}
          <div
            className="prose prose-lg max-w-none text-gray-700 
              prose-headings:font-black prose-headings:text-gray-900
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-blockquote:border-l-primary prose-blockquote:text-gray-600
              prose-strong:text-gray-900"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Tags */}
          {article.metaKeywords && (
            <div className="mt-10 pt-6 border-t border-gray-100 flex flex-wrap gap-2">
              {article.metaKeywords.split(",").map((kw, i) => (
                <span key={i} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full hover:bg-gray-200 cursor-pointer">
                  {kw.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="mt-10 pt-6 border-t border-gray-100">
              <h3 className="text-lg font-black text-gray-900 mb-4">Artikel Terkait</h3>
              <div className="flex flex-col gap-3">
                {related.map((rel) => (
                  <a key={rel.id} href={`/${rel.category.slug}/${rel.slug}`}
                     className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                    <span className="text-primary text-xs font-bold block mb-1">{rel.category.name}</span>
                    <p className="font-semibold text-gray-800 text-sm leading-snug">{rel.title}</p>
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-4/12">
          <Sidebar />
        </div>

      </div>
    </div>
  );
}
