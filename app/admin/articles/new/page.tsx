import prisma from "@/lib/db";
import { createArticle } from "@/actions/article";
import Link from "next/link";
import RichTextEditor from "@/components/RichTextEditor";
import SlugInput from "@/components/SlugInput";
import ImageUpload from "@/components/ImageUpload";

export default async function NewArticlePage() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/articles" className="text-gray-400 hover:text-gray-700 transition-colors">
          ← Kembali
        </Link>
        <h1 className="text-3xl font-black text-gray-900">Tulis Artikel Baru</h1>
      </div>

      {categories.length === 0 ? (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
          <p className="font-bold text-yellow-800">Belum ada kategori!</p>
          <p className="text-yellow-700 text-sm mt-1">
            Anda harus membuat kategori terlebih dahulu sebelum menulis artikel.
          </p>
          <Link
            href="/admin/categories"
            className="mt-4 inline-block px-5 py-2 bg-yellow-500 text-white rounded-full text-sm font-medium hover:opacity-90"
          >
            Buat Kategori Sekarang
          </Link>
        </div>
      ) : (
        <form action={createArticle} className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Main Content (Left 2/3) ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-5">
              <h2 className="font-bold text-gray-900 border-b pb-2">Konten</h2>

              {/* Title + Slug (client component handles interactivity) */}
              <SlugInput />

              {/* Rich Text Editor */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Konten Artikel <span className="text-primary">*</span>
                </label>
                <RichTextEditor
                  name="content"
                  placeholder="Tulis isi artikel di sini..."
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
                  placeholder="Judul yang muncul di Google (cukup 60-70 karakter)..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <p className="text-xs text-gray-400 mt-1">Kosongkan jika ingin menggunakan judul artikel sebagai meta title.</p>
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
                  placeholder="Deskripsi singkat artikel untuk hasil pencarian Google (max 160 karakter)..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
                <p className="text-xs text-gray-400 mt-1">Deskripsi ini muncul di bawah judul di hasil pencarian.</p>
              </div>

              <div>
                <label htmlFor="metaKeywords" className="block text-sm font-bold text-gray-700 mb-1">
                  Keywords
                </label>
                <input
                  id="metaKeywords"
                  name="metaKeywords"
                  type="text"
                  placeholder="Contoh: berita, indonesia, nasional, ekonomi"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <p className="text-xs text-gray-400 mt-1">Pisahkan kata kunci dengan koma.</p>
              </div>
            </div>
          </div>

          {/* ── Sidebar Options (Right 1/3) ── */}
          <div className="lg:col-span-1 flex flex-col gap-6">

            {/* Publish Box */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
              <h2 className="font-bold text-gray-900">Terbitkan</h2>
              <button
                type="submit"
                className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity"
              >
                Terbitkan Artikel
              </button>
              <Link
                href="/admin/articles"
                className="w-full text-center text-sm text-gray-500 hover:text-gray-800 transition-colors block"
              >
                Batal
              </Link>
            </div>

            {/* Article Settings Box */}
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
                  placeholder="Nama penulis..."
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
                  className="w-4 h-4 accent-primary"
                />
                <label htmlFor="isFeatured" className="text-sm font-medium text-gray-700">
                  Tampilkan sebagai Berita Utama
                </label>
              </div>
            </div>

            {/* Image Box */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col gap-4">
              <h2 className="font-bold text-gray-900">🖼️ Gambar Utama</h2>
              <ImageUpload />
            </div>

          </div>
        </form>
      )}
    </div>
  );
}
