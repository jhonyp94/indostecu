import prisma from "@/lib/db";
import Link from "next/link";
import { deleteArticle } from "@/actions/article";

export default async function ArticlesPage() {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black text-gray-900">Artikel</h1>
        <Link
          href="/admin/articles/new"
          className="bg-primary text-white font-bold py-2 px-5 rounded-lg hover:opacity-90 transition-opacity text-sm"
        >
          + Tulis Artikel Baru
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">
            Semua Artikel ({articles.length})
          </h2>
        </div>

        {articles.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <p className="text-lg font-medium">Belum ada artikel</p>
            <p className="text-sm mt-1">Mulai dengan menulis artikel pertama Anda.</p>
            <Link
              href="/admin/articles/new"
              className="mt-4 inline-block px-6 py-2 bg-primary text-white rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
            >
              + Tulis Artikel
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-left">
                  <th className="px-6 py-3 text-gray-500 font-semibold">Judul</th>
                  <th className="px-6 py-3 text-gray-500 font-semibold">Kategori</th>
                  <th className="px-6 py-3 text-gray-500 font-semibold">Penulis</th>
                  <th className="px-6 py-3 text-gray-500 font-semibold">Featured</th>
                  <th className="px-6 py-3 text-gray-500 font-semibold">Dilihat</th>
                  <th className="px-6 py-3 text-gray-500 font-semibold">Dibuat</th>
                  <th className="px-6 py-3 text-gray-500 font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {articles.map((article) => (
                  <tr key={article.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900 max-w-xs truncate">
                      {article.title}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-red-50 text-primary text-xs font-bold rounded-full">
                        {article.category.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{article.author}</td>
                    <td className="px-6 py-4">
                      {article.isFeatured ? (
                        <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full">Ya</span>
                      ) : (
                        <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs font-bold rounded-full">Tidak</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-500 font-medium whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-gray-400">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        </svg>
                        {article.views}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {new Date(article.createdAt).toLocaleDateString("id-ID", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/admin/articles/${article.id}/edit`}
                          className="text-indigo-500 hover:text-indigo-700 font-medium text-xs"
                        >
                          Edit
                        </Link>
                        <Link
                          href={`/${article.category.slug}/${article.slug}`}
                          target="_blank"
                          className="text-blue-500 hover:text-blue-700 font-medium text-xs"
                        >
                          Lihat
                        </Link>
                        <form
                          action={async () => {
                            "use server";
                            await deleteArticle(article.id);
                          }}
                        >
                          <button
                            type="submit"
                            className="text-red-500 hover:text-red-700 font-medium text-xs transition-colors"
                          >
                            Hapus
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
