import prisma from "@/lib/db";
import Link from "next/link";

export default async function AdminDashboard() {
  // Fetch real stats from the database
  const [articleCount, categoryCount, viewsStat, recentArticles] = await Promise.all([
    prisma.article.count(),
    prisma.category.count(),
    prisma.article.aggregate({ _sum: { views: true } }),
    prisma.article.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { category: true },
    }),
  ]);

  const totalViews = viewsStat._sum.views || 0;

  return (
    <div>
      <h1 className="text-3xl font-black text-gray-900 mb-8">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

        {/* Total Articles — clickable to /admin/articles */}
        <Link href="/admin/articles" className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-5 hover:border-primary hover:shadow-md transition-all">
          <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-primary">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" />
            </svg>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Total Artikel</p>
            <p className="text-4xl font-black text-gray-900">{articleCount}</p>
          </div>
        </Link>

        {/* Total Categories — clickable to /admin/categories */}
        <Link href="/admin/categories" className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-5 hover:border-blue-400 hover:shadow-md transition-all">
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-blue-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6Z" />
            </svg>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Total Kategori</p>
            <p className="text-4xl font-black text-gray-900">{categoryCount}</p>
          </div>
        </Link>

        {/* Total Views */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-green-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            </svg>
          </div>
          <div>
            <p className="text-gray-500 text-sm font-medium">Total Dilihat</p>
            <p className="text-4xl font-black text-gray-900">{totalViews}</p>
          </div>
        </div>

        {/* Quick Action - New Article — whole card is clickable */}
        <Link href="/admin/articles/new" className="bg-primary rounded-xl shadow-sm p-6 flex items-center gap-5 hover:opacity-90 transition-opacity">
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
          <div>
            <p className="text-white/80 text-sm font-medium">Tulis Sekarang</p>
            <p className="text-2xl font-black text-white">Artikel Baru</p>
          </div>
        </Link>

      </div>

      {/* Recent Articles Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">Artikel Terbaru</h2>
          <Link href="/admin/articles" className="text-sm text-primary font-medium hover:underline">
            Lihat semua →
          </Link>
        </div>

        {recentArticles.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <p className="text-lg font-medium">Belum ada artikel</p>
            <p className="text-sm mt-1">Mulai dengan membuat artikel pertama Anda.</p>
            <Link href="/admin/articles/new" className="mt-4 inline-block px-6 py-2 bg-primary text-white rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
              + Buat Artikel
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
                  <th className="px-6 py-3 text-gray-500 font-semibold">Dilihat</th>
                  <th className="px-6 py-3 text-gray-500 font-semibold">Dibuat</th>
                  <th className="px-6 py-3 text-gray-500 font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentArticles.map((article) => (
                  <tr key={article.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900 max-w-xs">
                      <Link
                        href={`/admin/articles/${article.id}/edit`}
                        className="hover:text-primary transition-colors line-clamp-1 block"
                      >
                        {article.title}
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-red-50 text-primary text-xs font-bold rounded-full">
                        {article.category.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{article.author}</td>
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
