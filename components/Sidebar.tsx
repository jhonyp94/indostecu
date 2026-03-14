import prisma from "@/lib/db";
import Link from "next/link";

export default async function Sidebar() {
  const terkiniNews = await prisma.article.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 sticky top-24">
      <h3 className="text-primary font-bold border-b-2 border-primary pb-2 mb-4 text-xl tracking-tight">
        TERKINI
      </h3>

      {terkiniNews.length === 0 ? (
        <p className="text-gray-400 text-sm py-4 text-center">Belum ada artikel terbaru.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {terkiniNews.map((article) => (
            <Link
              key={article.id}
              href={`/${article.category.slug}/${article.slug}`}
              className="flex flex-col border-b border-gray-100 pb-4 last:border-0 last:pb-0 group"
            >
              <span className="text-primary text-xs font-bold mb-1">{article.category.name}</span>
              <p className="font-semibold text-gray-800 leading-snug group-hover:text-primary transition-colors text-sm">
                {article.title}
              </p>
              <span className="text-gray-400 text-xs mt-1">
                {new Date(article.createdAt).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* Ad Placeholder */}
      <div className="mt-6 w-full h-[250px] bg-gray-100 flex items-center justify-center text-gray-400 rounded-lg text-sm border border-dashed border-gray-300">
        [ Advertisement 300x250 ]
      </div>
    </div>
  );
}
