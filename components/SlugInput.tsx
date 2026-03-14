"use client";

import { useState } from "react";

export default function SlugInput({
  initialTitle = "",
  initialSlug = "",
}: {
  initialTitle?: string;
  initialSlug?: string;
}) {
  const [slug, setSlug] = useState(initialSlug);
  const [manuallyEdited, setManuallyEdited] = useState(!!initialSlug);

  function generateSlug(title: string) {
    return title
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
  }

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!manuallyEdited) {
      setSlug(generateSlug(e.target.value));
    }
  }

  function handleSlugChange(e: React.ChangeEvent<HTMLInputElement>) {
    setManuallyEdited(true);
    setSlug(e.target.value);
  }

  return (
    <>
      {/* Title input — drives slug auto-fill */}
      <div>
        <label htmlFor="title" className="block text-sm font-bold text-gray-700 mb-1">
          Judul Artikel <span className="text-primary">*</span>
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={initialTitle}
          onChange={handleTitleChange}
          placeholder="Masukkan judul artikel yang menarik..."
          className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Slug input — auto-filled but editable */}
      <div>
        <label htmlFor="slug" className="block text-sm font-bold text-gray-700 mb-1">
          Slug URL
        </label>
        <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary">
          <span className="px-3 py-3 bg-gray-100 text-gray-400 text-sm border-r border-gray-300 whitespace-nowrap">
            /kategori/
          </span>
          <input
            id="slug"
            name="slug"
            type="text"
            value={slug}
            onChange={handleSlugChange}
            placeholder="slug-artikel-anda"
            className="flex-1 px-3 py-3 text-sm focus:outline-none bg-white"
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">
          Diisi otomatis dari judul. Anda bisa mengubahnya secara manual.
        </p>
      </div>
    </>
  );
}
