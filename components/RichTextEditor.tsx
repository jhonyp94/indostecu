"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import Link from "@tiptap/extension-link";
import { useState } from "react";

interface RichTextEditorProps {
  name: string;
  placeholder?: string;
  initialContent?: string;
}

// Toolbar Button Helper
function ToolbarBtn({
  onClick,
  active,
  title,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`p-2 rounded text-sm font-medium transition-colors ${
        active
          ? "bg-primary text-white"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      {children}
    </button>
  );
}

export default function RichTextEditor({ name, placeholder, initialContent }: RichTextEditorProps) {
  // This state is what actually goes into the hidden input
  const [htmlContent, setHtmlContent] = useState(initialContent ?? "");

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({
        placeholder: placeholder ?? "Tulis isi artikel di sini...",
      }),
      Link.configure({
        openOnClick: false,      // don't follow link while editing
        autolink: true,          // auto-detect URLs typed/pasted
        defaultProtocol: "https",
        HTMLAttributes: {
          class: "text-blue-600 underline cursor-pointer hover:text-blue-800",
          rel: "noopener noreferrer",
          target: "_blank",
        },
      }),
    ],
    content: initialContent ?? "",
    // ✅ This fires on every keystroke/format change and keeps state in sync
    onUpdate({ editor }) {
      setHtmlContent(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class:
          "min-h-[400px] px-4 py-3 text-sm text-gray-800 leading-relaxed focus:outline-none prose prose-sm max-w-none",
      },
    },
  });

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary">
      {/* Hidden input to carry content for server action */}
      <input type="hidden" name={name} value={htmlContent} />

      {/* Toolbar */}
      {editor && (
        <div className="flex flex-wrap items-center gap-1 p-2 border-b border-gray-200 bg-gray-50">

          {/* Headings */}
          <ToolbarBtn
            title="Heading 2"
            active={editor.isActive("heading", { level: 2 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          >
            H2
          </ToolbarBtn>
          <ToolbarBtn
            title="Heading 3"
            active={editor.isActive("heading", { level: 3 })}
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          >
            H3
          </ToolbarBtn>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Formatting */}
          <ToolbarBtn
            title="Bold"
            active={editor.isActive("bold")}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <strong>B</strong>
          </ToolbarBtn>
          <ToolbarBtn
            title="Italic"
            active={editor.isActive("italic")}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <em>I</em>
          </ToolbarBtn>
          <ToolbarBtn
            title="Underline"
            active={editor.isActive("underline")}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <span className="underline">U</span>
          </ToolbarBtn>
          <ToolbarBtn
            title="Strikethrough"
            active={editor.isActive("strike")}
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <s>S</s>
          </ToolbarBtn>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Link */}
          <ToolbarBtn
            title={editor.isActive("link") ? "Hapus Link" : "Tambah Link"}
            active={editor.isActive("link")}
            onClick={() => {
              if (editor.isActive("link")) {
                // Remove existing link
                editor.chain().focus().unsetLink().run();
              } else {
                const url = window.prompt("Masukkan URL link:");
                if (!url) return;
                // Add https:// if missing
                const href = url.startsWith("http") ? url : `https://${url}`;
                editor.chain().focus().setLink({ href }).run();
              }
            }}
          >
            {/* Chain link icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
            </svg>
          </ToolbarBtn>

          <div className="w-px h-6 bg-gray-300 mx-1" />
          <ToolbarBtn
            title="Bullet List"
            active={editor.isActive("bulletList")}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            • List
          </ToolbarBtn>
          <ToolbarBtn
            title="Numbered List"
            active={editor.isActive("orderedList")}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            1. List
          </ToolbarBtn>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Blockquote & Code */}
          <ToolbarBtn
            title="Blockquote"
            active={editor.isActive("blockquote")}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
          >
            " Quote
          </ToolbarBtn>
          <ToolbarBtn
            title="Code Block"
            active={editor.isActive("codeBlock")}
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          >
            {"</>"}
          </ToolbarBtn>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Text Align */}
          <ToolbarBtn
            title="Align Left"
            active={editor.isActive({ textAlign: "left" })}
            onClick={() => editor.chain().focus().setTextAlign("left").run()}
          >
            ≡L
          </ToolbarBtn>
          <ToolbarBtn
            title="Align Center"
            active={editor.isActive({ textAlign: "center" })}
            onClick={() => editor.chain().focus().setTextAlign("center").run()}
          >
            ≡C
          </ToolbarBtn>
          <ToolbarBtn
            title="Align Right"
            active={editor.isActive({ textAlign: "right" })}
            onClick={() => editor.chain().focus().setTextAlign("right").run()}
          >
            ≡R
          </ToolbarBtn>

          <div className="w-px h-6 bg-gray-300 mx-1" />

          {/* Undo / Redo */}
          <ToolbarBtn
            title="Undo"
            onClick={() => editor.chain().focus().undo().run()}
          >
            ↩
          </ToolbarBtn>
          <ToolbarBtn
            title="Redo"
            onClick={() => editor.chain().focus().redo().run()}
          >
            ↪
          </ToolbarBtn>

        </div>
      )}

      {/* Editor Area */}
      <EditorContent editor={editor} />
    </div>
  );
}
