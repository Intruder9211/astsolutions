"use client";

import React, { useState } from "react";
import { Upload, ArrowLeft, Clock } from "lucide-react";

const BLOG_CATEGORIES = [
  "Group Travel",
  "Destinations",
  "Buying Guide",
  "Corporate Travel",
  "Pilgrimage & Tours",
  "Travel Tips",
];

interface BlogEditorProps {
  initialData: Record<string, unknown>;
  onCancel: () => void;
  onSaved: () => void;
  notify: (msg: string) => void;
}

export default function BlogEditor({
  initialData,
  onCancel,
  onSaved,
  notify,
}: BlogEditorProps) {
  const [data, setData] = useState<Record<string, unknown>>(initialData);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const contentText = String(data.content || "");
  const wordCount = contentText.trim() ? contentText.trim().split(/\s+/).length : 0;
  const estimatedMinutes = Math.max(1, Math.ceil(wordCount / 200));

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (res.ok && json.url) {
        setData({ ...data, featured_image: json.url });
        notify("Featured image uploaded");
      } else {
        notify(json.error || "Upload failed");
      }
    } catch {
      notify("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isEdit = Boolean(data.id);
      const res = await fetch("/api/admin/blogs", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        notify(isEdit ? "Blog updated" : "Blog published");
        onSaved();
      } else {
        notify("Failed to save blog (check slug uniqueness)");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--ink-soft)] hover:text-[var(--ink)] cursor-pointer"
        >
          <ArrowLeft size={15} /> Back to All Blogs
        </button>
        <h2 className="text-xl font-bold">{data.id ? "Edit Blog Post" : "Add New Blog Post"}</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Content Column (WordPress-style) */}
        <div className="lg:col-span-8 space-y-5">
          <div className="p-6 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">Blog Title *</label>
              <input
                required
                placeholder="Enter blog title…"
                value={String(data.title || "")}
                onChange={(e) =>
                  setData({
                    ...data,
                    title: e.target.value,
                    slug: data.id
                      ? data.slug
                      : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
                  })
                }
                className="w-full min-h-[44px] px-4 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-base font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Permalink / Slug *</label>
              <input
                required
                placeholder="blog-url-slug"
                value={String(data.slug || "")}
                onChange={(e) => setData({ ...data, slug: e.target.value })}
                className="w-full min-h-[40px] px-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Short Excerpt</label>
              <textarea
                rows={3}
                placeholder="Brief summary shown on blog cards…"
                value={String(data.short_description || "")}
                onChange={(e) => setData({ ...data, short_description: e.target.value })}
                className="w-full p-3.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Full Content</label>
              <textarea
                rows={12}
                placeholder="Write your full article here…"
                value={contentText}
                onChange={(e) => setData({ ...data, content: e.target.value })}
                className="w-full p-4 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Right Sidebar (WordPress-style) */}
        <div className="lg:col-span-4 space-y-5">
          {/* Publish Box */}
          <div className="p-5 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] space-y-4">
            <h3 className="text-sm font-bold border-b border-[var(--line)] pb-2.5">Publish</h3>

            <div>
              <label className="block text-xs font-semibold mb-1.5">Status</label>
              <select
                value={String(data.status || "published")}
                onChange={(e) => setData({ ...data, status: e.target.value })}
                className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div className="flex items-center justify-between text-xs text-[var(--ink-soft)] bg-[var(--bg)] px-3 py-2.5 rounded-[8px]">
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} /> Estimated Reading Time
              </span>
              <span className="font-semibold text-[var(--ink)]">{estimatedMinutes} min read</span>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full min-h-[44px] rounded-[10px] bg-[var(--accent-strong)] hover:bg-[#b23f15] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
            >
              {saving ? "Saving…" : data.id ? "Update Post" : "Publish Post"}
            </button>
          </div>

          {/* Category Box */}
          <div className="p-5 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] space-y-3">
            <h3 className="text-sm font-bold border-b border-[var(--line)] pb-2.5">Category</h3>
            <select
              value={String(data.category || "Group Travel")}
              onChange={(e) => setData({ ...data, category: e.target.value })}
              className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
            >
              {BLOG_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Featured Image Box */}
          <div className="p-5 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] space-y-3">
            <h3 className="text-sm font-bold border-b border-[var(--line)] pb-2.5">Featured Image</h3>
            {Boolean(data.featured_image) && (
              <div className="aspect-[3/2] rounded-[8px] overflow-hidden bg-[var(--bg-alt)] border border-[var(--line)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={String(data.featured_image)}
                  alt="Featured preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <label className="w-full min-h-[40px] px-4 py-2 rounded-[8px] border border-[var(--line)] bg-[var(--bg)] hover:bg-[var(--bg-alt)] text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer">
              <Upload size={14} />
              <span>{uploading ? "Uploading…" : "Upload Featured Image"}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
            <input
              placeholder="Or paste image URL…"
              value={String(data.featured_image || "")}
              onChange={(e) => setData({ ...data, featured_image: e.target.value })}
              className="w-full min-h-[38px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-xs"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
