import prisma from "@/lib/db";
import HeroCard from "@/components/HeroCard";
import NewsListCard from "@/components/NewsListCard";
import Sidebar from "@/components/Sidebar";

export default async function Home() {
  // Fetch featured article for Hero
  const heroArticle = await prisma.article.findFirst({
    where: { isFeatured: true },
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  // Fetch latest articles (excluding the hero)
  const latestArticles = await prisma.article.findMany({
    where: heroArticle ? { id: { not: heroArticle.id } } : {},
    take: 6,
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  function formatDate(date: Date) {
    return new Date(date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  function formatTime(date: Date) {
    return new Date(date).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    }) + " WIB";
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Main Content (~70%) */}
        <div className="w-full lg:w-8/12 flex flex-col gap-6">

          {/* Hero Article */}
          {heroArticle ? (
            <HeroCard
              category={heroArticle.category.name}
              title={heroArticle.title}
              date={formatDate(heroArticle.createdAt)}
              time={formatTime(heroArticle.createdAt)}
              imageUrl={heroArticle.imageUrl}
              href={`/${heroArticle.category.slug}/${heroArticle.slug}`}
            />
          ) : (
            <div className="w-full h-[400px] bg-gray-200 rounded-xl flex items-center justify-center text-gray-400 text-lg">
              Belum ada artikel unggulan. Buat artikel dan centang "Berita Utama".
            </div>
          )}

          <hr className="my-2 border-gray-200" />

          {/* Latest Articles List */}
          {latestArticles.length === 0 ? (
            <div className="text-center text-gray-400 py-12">
              <p className="text-lg font-medium">Belum ada artikel.</p>
              <p className="text-sm">Mulai tulis artikel dari halaman admin.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {latestArticles.map((article) => (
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
          )}
        </div>

        {/* Sidebar (~30%) */}
        <div className="w-full lg:w-4/12">
          <Sidebar />
        </div>

      </div>
    </div>
  );
}
