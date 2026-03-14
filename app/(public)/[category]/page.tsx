import prisma from "@/lib/db";
import HeroCard from "@/components/HeroCard";
import NewsListCard from "@/components/NewsListCard";
import Sidebar from "@/components/Sidebar";
import { notFound } from "next/navigation";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categorySlug } = await params;

  const category = await prisma.category.findUnique({
    where: { slug: categorySlug },
  });

  if (!category) return notFound();

  const articles = await prisma.article.findMany({
    where: { categoryId: category.id },
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  const [heroArticle, ...listArticles] = articles;

  function formatDate(date: Date) {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "2-digit", month: "long", year: "numeric",
    });
  }

  function formatTime(date: Date) {
    return new Date(date).toLocaleTimeString("id-ID", {
      hour: "2-digit", minute: "2-digit",
    }) + " WIB";
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Category Header */}
      <div className="mb-8 border-b-4 border-primary pb-2 flex items-center justify-between">
        <h1 className="text-3xl font-black text-gray-900 uppercase">{category.name}</h1>
        <span className="text-gray-500 text-sm">{articles.length} Artikel</span>
      </div>

      {articles.length === 0 ? (
        <div className="text-center text-gray-400 py-20">
          <p className="text-xl font-medium">Belum ada artikel di kategori ini.</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-8/12 flex flex-col gap-6">

            {heroArticle && (
              <HeroCard
                category={heroArticle.category.name}
                title={heroArticle.title}
                date={formatDate(heroArticle.createdAt)}
                time={formatTime(heroArticle.createdAt)}
                imageUrl={heroArticle.imageUrl}
                href={`/${heroArticle.category.slug}/${heroArticle.slug}`}
              />
            )}

            {listArticles.length > 0 && (
              <>
                <div className="flex items-center gap-4 my-2">
                  <div className="flex-1 h-px border-t border-gray-200"></div>
                  <span className="text-gray-400 font-medium text-sm">BERITA TERBARU</span>
                  <div className="flex-1 h-px border-t border-gray-200"></div>
                </div>
                <div className="flex flex-col gap-6">
                  {listArticles.map((article) => (
                    <NewsListCard
                      key={article.id}
                      category={article.category.name}
                      title={article.title}
                      date={formatDate(article.createdAt)}
                      time={formatTime(article.createdAt)}
                      imageUrl={article.imageUrl}
                      href={`/${article.category.slug}/${article.slug}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="w-full lg:w-4/12">
            <Sidebar />
          </div>
        </div>
      )}
    </div>
  );
}
