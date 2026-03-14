import prisma from "@/lib/db";
import { createCategory, deleteCategory } from "@/actions/category";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { articles: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black text-gray-900">Kategori</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Add Category Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Tambah Kategori Baru</h2>
            <form action={createCategory} className="flex flex-col gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Kategori
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Contoh: Olahraga"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <p className="text-xs text-gray-400 mt-1">Slug akan dibuat otomatis dari nama.</p>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity"
              >
                + Tambah Kategori
              </button>
            </form>
          </div>
        </div>

        {/* Categories Table */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">
                Daftar Kategori ({categories.length})
              </h2>
            </div>

            {categories.length === 0 ? (
              <div className="p-12 text-center text-gray-400">
                <p className="text-lg font-medium">Belum ada kategori</p>
                <p className="text-sm mt-1">Tambahkan kategori pertama Anda di sebelah kiri.</p>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-left">
                    <th className="px-6 py-3 text-gray-500 font-semibold">Nama</th>
                    <th className="px-6 py-3 text-gray-500 font-semibold">Slug</th>
                    <th className="px-6 py-3 text-gray-500 font-semibold">Artikel</th>
                    <th className="px-6 py-3 text-gray-500 font-semibold">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {categories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-gray-900">{cat.name}</td>
                      <td className="px-6 py-4">
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                          /{cat.slug}
                        </code>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{cat._count.articles} artikel</td>
                      <td className="px-6 py-4">
                        <form
                          action={async () => {
                            "use server";
                            await deleteCategory(cat.id);
                          }}
                        >
                          <button
                            type="submit"
                            className="text-red-500 hover:text-red-700 font-medium text-xs transition-colors"
                          >
                            Hapus
                          </button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
