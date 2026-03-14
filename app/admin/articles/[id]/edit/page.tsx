import prisma from "@/lib/db";
import { updateArticle } from "@/actions/article";
import Link from "next/link";
import RichTextEditor from "@/components/RichTextEditor";
import SlugInput from "@/components/SlugInput";
import ImageUpload from "@/components/ImageUpload";
import { notFound } from "next/navigation";

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [article, categories] = await Promise.all([
    prisma.article.findUnique({ where: { id }, include: { category: true } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!article) return notFound();

  // Bind the article id into the server action
  const updateArticleWithId = updateArticle.bind(null, id);

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/articles" className="text-gray-400 hover:text-gray-700 transition-colors">
          ← Kembali
        </Link>
        <h1 className="text-3xl font-black text-gray-900">Edit Artikel</h1>
      </div>

      <form action={updateArticleWithId} className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ── Main Content (Left 2/3) ── */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-5">
            <h2 className="font-bold text-gray-900 border-b pb-2">Konten</h2>

            {/* Title + Slug — pre-filled */}
            <SlugInput initialTitle={article.title} initialSlug={article.slug} />

            {/* Rich Text Editor — pre-filled with existing content */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                Konten Artikel <span className="text-primary">*</span>
              </label>
              <RichTextEditor
                name="content"
                placeholder="Tulis isi artikel di sini..."
                initialContent={article.content}
              />
            </div>
          </div>

          {/* ── SEO Box ── */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-5">
            <h2 className="font-bold text-gray-900 border-b pb-2 flex items-center gap-2">
              <span>🔍</span> SEO & Meta
            </h2>

            <div>
              <label htmlFor="metaTitle" className="block text-sm font-bold text-gray-700 mb-1">
                Meta Title
              </label>
              <input
                id="metaTitle"
                name="metaTitle"
                type="text"
                maxLength={70}
                defaultValue={article.metaTitle ?? ""}
                placeholder="Judul untuk Google (maks 60-70 karakter)..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label htmlFor="metaDescription" className="block text-sm font-bold text-gray-700 mb-1">
                Meta Description
              </label>
              <textarea
                id="metaDescription"
                name="metaDescription"
                rows={3}
                maxLength={160}
                defaultValue={article.metaDescription ?? ""}
                placeholder="Deskripsi singkat untuk hasil pencarian (maks 160 karakter)..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div>
              <label htmlFor="metaKeywords" className="block text-sm font-bold text-gray-700 mb-1">
                Keywords
              </label>
              <input
                id="metaKeywords"
                name="metaKeywords"
                type="text"
                defaultValue={article.metaKeywords ?? ""}
                placeholder="Contoh: berita, indonesia, nasional"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* ── Sidebar (Right 1/3) ── */}
        <div className="lg:col-span-1 flex flex-col gap-6">

          {/* Save Box */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
            <h2 className="font-bold text-gray-900">Simpan Perubahan</h2>
            <button
              type="submit"
              className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity"
            >
              💾 Simpan Artikel
            </button>
            <Link
              href="/admin/articles"
              className="w-full text-center text-sm text-gray-500 hover:text-gray-800 transition-colors block"
            >
              Batal
            </Link>
          </div>

          {/* Article Settings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
            <h2 className="font-bold text-gray-900">Pengaturan Artikel</h2>

            <div>
              <label htmlFor="author" className="block text-sm font-bold text-gray-700 mb-1">
                Nama Penulis <span className="text-primary">*</span>
              </label>
              <input
                id="author"
                name="author"
                type="text"
                required
                defaultValue={article.author}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label htmlFor="categoryId" className="block text-sm font-bold text-gray-700 mb-1">
                Kategori <span className="text-primary">*</span>
              </label>
              <select
                id="categoryId"
                name="categoryId"
                required
                defaultValue={article.categoryId}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white"
              >
                <option value="">-- Pilih Kategori --</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <input
                id="isFeatured"
                name="isFeatured"
                type="checkbox"
                defaultChecked={article.isFeatured}
                className="w-4 h-4 accent-primary"
              />
              <label htmlFor="isFeatured" className="text-sm font-medium text-gray-700">
                Tampilkan sebagai Berita Utama
              </label>
            </div>
          </div>

          {/* Image */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
            <h2 className="font-bold text-gray-900">🖼️ Gambar Utama</h2>
            <ImageUpload initialUrl={article.imageUrl ?? ""} />
          </div>

        </div>
      </form>
    </div>
  );
}
