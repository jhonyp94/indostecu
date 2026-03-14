"use client";

import { useState, useRef } from "react";
import Image from "next/image";

export default function ImageUpload({ initialUrl = "" }: { initialUrl?: string }) {
  const [tab, setTab] = useState<"url" | "upload">(initialUrl ? "url" : "url");
  const [imageUrl, setImageUrl] = useState(initialUrl);
  const [preview, setPreview] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");

    // Client-side size check (2MB)
    if (file.size > 2 * 1024 * 1024) {
      setError(`File terlalu besar (${(file.size / 1024 / 1024).toFixed(2)}MB). Maksimum 2MB.`);
      e.target.value = "";
      return;
    }

    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);

      const res = await fetch("/api/upload", { method: "POST", body: form });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Upload gagal.");
        return;
      }

      setImageUrl(data.url);
      setPreview(data.url);
    } catch {
      setError("Terjadi kesalahan saat upload.");
    } finally {
      setUploading(false);
    }
  }

  function handleUrlChange(e: React.ChangeEvent<HTMLInputElement>) {
    setImageUrl(e.target.value);
    setPreview(e.target.value);
    setError("");
  }

  function handleRemove() {
    setImageUrl("");
    setPreview("");
    setError("");
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Hidden input passed to server action */}
      <input type="hidden" name="imageUrl" value={imageUrl} />

      {/* Tab switcher */}
      <div className="flex rounded-lg overflow-hidden border border-gray-300 w-fit text-sm font-medium">
        <button
          type="button"
          onClick={() => { setTab("url"); handleRemove(); }}
          className={`px-4 py-2 transition-colors ${tab === "url" ? "bg-primary text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
        >
          🔗 URL Eksternal
        </button>
        <button
          type="button"
          onClick={() => { setTab("upload"); handleRemove(); }}
          className={`px-4 py-2 transition-colors ${tab === "upload" ? "bg-primary text-white" : "bg-white text-gray-600 hover:bg-gray-50"}`}
        >
          📁 Upload File
        </button>
      </div>

      {/* URL Tab */}
      {tab === "url" && (
        <input
          type="text"
          value={imageUrl}
          onChange={handleUrlChange}
          placeholder="https://contoh.com/gambar.jpg"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
      )}

      {/* Upload Tab */}
      {tab === "upload" && (
        <div>
          <label
            className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors
              ${uploading ? "border-gray-300 bg-gray-50" : "border-gray-300 bg-gray-50 hover:bg-gray-100 hover:border-primary"}`}
          >
            {uploading ? (
              <div className="flex flex-col items-center gap-2 text-gray-400">
                <svg className="animate-spin w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                <span className="text-sm">Mengupload...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                </svg>
                <span className="text-sm font-medium">Klik untuk pilih gambar</span>
                <span className="text-xs">JPG, PNG, WEBP, GIF — Maks. 2MB</span>
              </div>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={handleFileChange}
              disabled={uploading}
            />
          </label>
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="text-red-500 text-sm flex items-center gap-1">
          <span>⚠️</span> {error}
        </p>
      )}

      {/* Preview */}
      {preview && !error && (
        <div className="relative mt-1">
          <div className="relative w-full h-48 rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
            <Image
              src={preview}
              alt="Preview gambar"
              fill
              className="object-cover"
              onError={() => setError("URL gambar tidak valid atau tidak bisa dimuat.")}
            />
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-md"
            title="Hapus gambar"
          >
            ✕
          </button>
          <p className="text-xs text-gray-400 mt-1 truncate">{imageUrl}</p>
        </div>
      )}
    </div>
  );
}
