"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  Image as ImageIcon,
  Car,
  Bus,
  Sparkles,
  MapPin,
  Navigation,
  Settings,
  Mail,
  LogOut,
  Plus,
  Trash2,
  Download,
  Search,
  Pencil,
  X,
} from "lucide-react";
import type { AdminSessionPayload } from "@/lib/auth";
import BlogEditor from "@/components/admin/BlogEditor";

type SectionKey =
  | "overview"
  | "leads"
  | "blogs"
  | "gallery"
  | "car"
  | "tempo"
  | "urbania"
  | "pages"
  | "nav"
  | "settings"
  | "email";

const NAV_ITEMS: { key: SectionKey; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { key: "overview", label: "Dashboard Overview", icon: LayoutDashboard },
  { key: "leads", label: "Leads Management", icon: Users },
  { key: "blogs", label: "Blogs Management", icon: FileText },
  { key: "gallery", label: "Gallery Management", icon: ImageIcon },
  { key: "car", label: "Cars Management", icon: Car },
  { key: "tempo", label: "Tempo Traveller", icon: Bus },
  { key: "urbania", label: "Urbania Management", icon: Sparkles },
  { key: "pages", label: "Routes & City Pages", icon: MapPin },
  { key: "nav", label: "Header Navigation", icon: Navigation },
  { key: "settings", label: "Contact & Settings", icon: Settings },
  { key: "email", label: "Email & SMTP", icon: Mail },
];

const LEAD_STATUSES = [
  "New",
  "Contacted",
  "Follow-up Required",
  "Converted",
  "Not Interested",
  "Closed",
];

interface LeadRow {
  id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  form_type: string;
  source_page: string;
  status: string;
  admin_notes: string;
  submitted_data: Record<string, unknown>;
  created_at: string;
}

type ModalState =
  | { kind: "vehicle"; type: "car" | "tempo" | "urbania"; data: Record<string, unknown> }
  | { kind: "blog"; data: Record<string, unknown> }
  | { kind: "gallery"; data: Record<string, unknown> }
  | { kind: "page"; data: Record<string, unknown> }
  | { kind: "nav"; data: Record<string, unknown> }
  | { kind: "lead"; data: Record<string, unknown> }
  | null;

export default function AdminDashboardClient({
  adminUser,
}: {
  adminUser: AdminSessionPayload;
}) {
  const router = useRouter();
  const [active, setActive] = useState<SectionKey>("overview");
  const [toast, setToast] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [leadSearch, setLeadSearch] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState("All");
  const [selectedLead, setSelectedLead] = useState<LeadRow | null>(null);

  const [blogs, setBlogs] = useState<Array<Record<string, unknown>>>([]);
  const [vehicles, setVehicles] = useState<Array<Record<string, unknown>>>([]);
  const [vehicleCatFilter, setVehicleCatFilter] = useState("All");
  const [pages, setPages] = useState<Array<Record<string, unknown>>>([]);
  const [pageSearch, setPageSearch] = useState("");
  const [gallery, setGallery] = useState<Array<Record<string, unknown>>>([]);
  const [navItems, setNavItems] = useState<Array<Record<string, unknown>>>([]);
  const [websiteSettings, setWebsiteSettings] = useState<Record<string, string>>({});
  const [emailSettings, setEmailSettings] = useState<Record<string, unknown>>({});

  const [modal, setModal] = useState<ModalState>(null);
  const [editingBlog, setEditingBlog] = useState<Record<string, unknown> | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [l, b, v, p, g, n, s] = await Promise.all([
        fetch("/api/admin/leads").then((r) => (r.ok ? r.json() : { leads: [] })),
        fetch("/api/admin/blogs").then((r) => (r.ok ? r.json() : { blogs: [] })),
        fetch("/api/admin/vehicles").then((r) => (r.ok ? r.json() : { vehicles: [] })),
        fetch("/api/admin/pages").then((r) => (r.ok ? r.json() : { pages: [] })),
        fetch("/api/admin/gallery").then((r) => (r.ok ? r.json() : { images: [] })),
        fetch("/api/admin/nav").then((r) => (r.ok ? r.json() : { items: [] })),
        fetch("/api/admin/settings").then((r) => (r.ok ? r.json() : { website: {}, email: {} })),
      ]);
      setLeads(l.leads || []);
      setBlogs(b.blogs || []);
      setVehicles(v.vehicles || []);
      setPages(p.pages || []);
      setGallery(g.images || []);
      setNavItems(n.items || []);
      if (s.website) setWebsiteSettings(s.website);
      if (s.email) setEmailSettings(s.email);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      void loadAll();
    }, 0);
    return () => clearTimeout(t);
  }, [loadAll]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin");
    router.refresh();
  };

  const filteredLeads = leads.filter((l) => {
    const q = leadSearch.toLowerCase();
    const matchesSearch =
      !q ||
      l.customer_name.toLowerCase().includes(q) ||
      l.customer_phone.toLowerCase().includes(q) ||
      l.customer_email.toLowerCase().includes(q);
    const matchesStatus = leadStatusFilter === "All" || l.status === leadStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const exportLeadsCsv = () => {
    const headers = ["ID", "Name", "Phone", "Email", "Form", "Status", "Created At"];
    const rows = filteredLeads.map((l) => [
      l.id,
      `"${l.customer_name.replace(/"/g, '""')}"`,
      `"${l.customer_phone}"`,
      `"${l.customer_email}"`,
      `"${l.form_type}"`,
      `"${l.status}"`,
      `"${l.created_at}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ast-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateLead = async (id: number, status: string, admin_notes: string) => {
    const res = await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, admin_notes }),
    });
    if (res.ok) {
      notify("Lead updated");
      loadAll();
    }
  };

  const deleteItem = async (endpoint: string, id: unknown) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    const res = await fetch(`${endpoint}?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      notify("Deleted successfully");
      loadAll();
    }
  };

  const saveSettings = async (payload: Record<string, unknown>) => {
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) notify("Settings saved");
  };

  const saveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modal) return;
    const isEdit = Boolean(modal.data.id);
    const method = isEdit ? "PUT" : "POST";
    let endpoint = "";
    const payload = { ...modal.data };

    if (modal.kind === "vehicle") {
      endpoint = "/api/admin/vehicles";
      payload.type = modal.type;
      if (typeof payload.features === "string") {
        payload.features = payload.features
          .split(",")
          .map((s: string) => s.trim())
          .filter(Boolean);
      }
    } else if (modal.kind === "blog") {
      endpoint = "/api/admin/blogs";
    } else if (modal.kind === "gallery") {
      endpoint = "/api/admin/gallery";
    } else if (modal.kind === "page") {
      endpoint = "/api/admin/pages";
    } else if (modal.kind === "nav") {
      endpoint = "/api/admin/nav";
    } else if (modal.kind === "lead") {
      endpoint = "/api/leads";
    }

    const res = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      notify(isEdit ? "Updated successfully" : "Created successfully");
      if (modal.kind === "nav") {
        window.dispatchEvent(new Event("ast-nav-updated"));
      }
      setModal(null);
      loadAll();
    } else {
      notify("Failed to save — check slug uniqueness");
    }
  };

  const totalLeads = leads.length || 1;
  const carsCount = vehicles.filter((v) => v.type === "car").length;
  const tempoCount = vehicles.filter((v) => v.type === "tempo").length;
  const urbaniaCount = vehicles.filter((v) => v.type === "urbania").length;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[var(--surface)] border-b lg:border-b-0 lg:border-r border-[var(--line)] p-4 flex flex-col justify-between shrink-0">
        <div>
          <div className="px-3 py-3 mb-4 border-b border-[var(--line)]">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent-strong)]">
              AST Solutions
            </span>
            <h1 className="text-lg font-bold">Admin CMS</h1>
            <p className="text-xs text-[var(--ink-soft)] truncate">{adminUser.email}</p>
          </div>

          <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActive(item.key);
                    setVehicleCatFilter("All");
                  }}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--accent-strong)] text-white"
                      : "text-[var(--ink-soft)] hover:bg-[var(--bg-alt)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-4 flex items-center gap-2 px-3 py-2.5 rounded-[10px] text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
        >
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-[10px] bg-[var(--ink)] text-white text-xs font-semibold shadow-lg">
            {toast}
          </div>
        )}

        {loading && (
          <div className="mb-4 text-xs text-[var(--ink-soft)]">Syncing with PostgreSQL…</div>
        )}

        {/* OVERVIEW */}
        {active === "overview" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Dashboard Overview</h2>
              <p className="text-xs text-[var(--ink-soft)] mt-1">
                Live metrics from PostgreSQL. Changes made here update the public website immediately.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-5 rounded-[14px] bg-[var(--surface)] border border-[var(--line)]">
                <p className="text-xs text-[var(--ink-soft)]">Total Leads</p>
                <p className="text-3xl font-bold mt-1">{leads.length}</p>
              </div>
              <div className="p-5 rounded-[14px] bg-[var(--surface)] border border-[var(--line)]">
                <p className="text-xs text-[var(--ink-soft)]">New Leads</p>
                <p className="text-3xl font-bold mt-1 text-[var(--accent-strong)]">
                  {leads.filter((l) => l.status === "New").length}
                </p>
              </div>
              <div className="p-5 rounded-[14px] bg-[var(--surface)] border border-[var(--line)]">
                <p className="text-xs text-[var(--ink-soft)]">Fleet Vehicles</p>
                <p className="text-3xl font-bold mt-1">{vehicles.length}</p>
              </div>
              <div className="p-5 rounded-[14px] bg-[var(--surface)] border border-[var(--line)]">
                <p className="text-xs text-[var(--ink-soft)]">Gallery / Blogs / Pages</p>
                <p className="text-3xl font-bold mt-1">
                  {gallery.length} / {blogs.length} / {pages.length}
                </p>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Leads by Status Chart */}
              <div className="p-6 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] space-y-4">
                <h3 className="font-bold text-sm">Leads Pipeline Breakdown</h3>
                <div className="space-y-3">
                  {LEAD_STATUSES.map((status) => {
                    const count = leads.filter((l) => l.status === status).length;
                    const pct = Math.round((count / totalLeads) * 100);
                    return (
                      <div key={status} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium">{status}</span>
                          <span className="text-[var(--ink-soft)]">{count} ({pct}%)</span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--bg-alt)] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[var(--accent-strong)] transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Fleet & Content Distribution */}
              <div className="p-6 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] space-y-4">
                <h3 className="font-bold text-sm">Fleet &amp; Content Inventory</h3>
                <div className="space-y-3">
                  {[
                    { label: "Cars", count: carsCount, max: 20, color: "bg-[#17212B]" },
                    { label: "Tempo Travellers", count: tempoCount, max: 20, color: "bg-[#C94A1B]" },
                    { label: "Force Urbania", count: urbaniaCount, max: 20, color: "bg-[#F26A38]" },
                    { label: "Gallery Photos", count: gallery.length, max: 50, color: "bg-emerald-600" },
                    { label: "Routes & Pages", count: pages.length, max: 60, color: "bg-amber-600" },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium">{item.label}</span>
                        <span className="text-[var(--ink-soft)]">{item.count}</span>
                      </div>
                      <div className="h-2 rounded-full bg-[var(--bg-alt)] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${item.color}`}
                          style={{ width: `${Math.min(100, Math.round((item.count / item.max) * 100))}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Leads */}
            <div className="p-6 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-sm">Recent Enquiries</h3>
                <button
                  type="button"
                  onClick={() => setActive("leads")}
                  className="text-xs font-semibold text-[var(--accent-strong)] hover:underline cursor-pointer"
                >
                  View All Leads →
                </button>
              </div>
              {leads.length === 0 ? (
                <p className="text-xs text-[var(--ink-soft)]">No enquiries received yet.</p>
              ) : (
                <div className="divide-y divide-[var(--line)]">
                  {leads.slice(0, 5).map((l) => (
                    <div key={l.id} className="py-2.5 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-semibold">{l.customer_name}</span>{" "}
                        <span className="text-[var(--ink-soft)]">• {l.customer_phone} • {l.form_type}</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-alt)] font-medium">
                        {l.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* LEADS MANAGEMENT */}
        {active === "leads" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-bold">Leads Management</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setModal({
                      kind: "lead",
                      data: {
                        customer_name: "",
                        customer_phone: "",
                        customer_email: "",
                        form_type: "Manual Admin Entry",
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-[10px] bg-[var(--accent-strong)] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus size={14} /> Add Lead
                </button>
                <button
                  type="button"
                  onClick={exportLeadsCsv}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] text-xs font-semibold cursor-pointer"
                >
                  <Download size={14} /> Export CSV
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-soft)]" />
                <input
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Search name, phone, email…"
                  className="w-full min-h-[40px] pl-9 pr-3 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-xs"
                />
              </div>
              <select
                value={leadStatusFilter}
                onChange={(e) => setLeadStatusFilter(e.target.value)}
                className="min-h-[40px] px-3 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-xs"
              >
                <option value="All">All Statuses</option>
                {LEAD_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="overflow-x-auto rounded-[14px] border border-[var(--line)] bg-[var(--surface)]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[var(--bg-alt)] border-b border-[var(--line)]">
                  <tr>
                    <th className="p-3 font-semibold">ID</th>
                    <th className="p-3 font-semibold">Customer</th>
                    <th className="p-3 font-semibold">Phone</th>
                    <th className="p-3 font-semibold">Form</th>
                    <th className="p-3 font-semibold">Status</th>
                    <th className="p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-[var(--bg)]">
                      <td className="p-3">#{lead.id}</td>
                      <td className="p-3 font-semibold">{lead.customer_name}</td>
                      <td className="p-3">{lead.customer_phone}</td>
                      <td className="p-3">{lead.form_type}</td>
                      <td className="p-3">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLead(lead.id, e.target.value, lead.admin_notes)}
                          className="px-2 py-1 rounded border border-[var(--line)] bg-[var(--bg)]"
                        >
                          {LEAD_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td className="p-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedLead(lead)}
                          className="px-2.5 py-1 rounded bg-[var(--bg-alt)] font-semibold cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteItem("/api/admin/leads", lead.id)}
                          aria-label="Delete lead"
                          className="p-1.5 text-red-600 cursor-pointer"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredLeads.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-6 text-center text-[var(--ink-soft)]">
                        No leads found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {selectedLead && (
              <div className="p-5 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold">Lead #{selectedLead.id} — {selectedLead.customer_name}</h3>
                  <button type="button" onClick={() => setSelectedLead(null)} className="text-xs underline cursor-pointer">
                    Close
                  </button>
                </div>
                <pre className="text-xs bg-[var(--bg)] p-3 rounded overflow-x-auto">
                  {JSON.stringify(selectedLead.submitted_data, null, 2)}
                </pre>
                <div>
                  <label className="block text-xs font-semibold mb-1">Admin Notes</label>
                  <textarea
                    rows={2}
                    defaultValue={selectedLead.admin_notes}
                    onBlur={(e) => updateLead(selectedLead.id, selectedLead.status, e.target.value)}
                    className="w-full p-2.5 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-xs"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* BLOGS MANAGEMENT */}
        {active === "blogs" && (
          editingBlog ? (
            <BlogEditor
              initialData={editingBlog}
              onCancel={() => setEditingBlog(null)}
              onSaved={() => {
                setEditingBlog(null);
                loadAll();
              }}
              notify={notify}
            />
          ) : (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Blogs Management</h2>
                <button
                  type="button"
                  onClick={() =>
                    setEditingBlog({
                      title: "",
                      slug: "",
                      category: "Group Travel",
                      author: "AST Solutions",
                      featured_image: "/images/gallery/46.webp",
                      short_description: "",
                      content: "",
                      status: "published",
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[var(--accent-strong)] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus size={14} /> Add Blog
                </button>
              </div>
              <div className="grid gap-3">
                {blogs.map((b) => (
                  <div key={String(b.id)} className="p-4 rounded-[12px] bg-[var(--surface)] border border-[var(--line)] flex items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-sm">{String(b.title)}</p>
                      <p className="text-xs text-[var(--ink-soft)]">/blogs/{String(b.slug)} • {String(b.category)} • {String(b.status)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingBlog({ ...b })}
                        className="p-1.5 rounded bg-[var(--bg-alt)] cursor-pointer"
                        aria-label="Edit blog"
                      >
                        <Pencil size={14} />
                      </button>
                      <button type="button" onClick={() => deleteItem("/api/admin/blogs", b.id)} className="p-1.5 text-red-600 cursor-pointer">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        )}

        {/* VEHICLES (CAR / TEMPO / URBANIA) */}
        {(active === "car" || active === "tempo" || active === "urbania") && (() => {
          const list = vehicles.filter((v) => v.type === active);
          const categories = ["All", ...Array.from(new Set(list.map((v) => String(v.category || "Standard"))))];
          const filteredList =
            vehicleCatFilter === "All" ? list : list.filter((v) => String(v.category || "Standard") === vehicleCatFilter);

          return (
            <div className="space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-3">
                <h2 className="text-2xl font-bold capitalize">{active} Management</h2>
                <button
                  type="button"
                  onClick={() =>
                    setModal({
                      kind: "vehicle",
                      type: active,
                      data: {
                        name: "",
                        slug: "",
                        category: active.toUpperCase(),
                        price_per_km: "₹14 / KM",
                        seating_capacity: "4 Passengers",
                        luggage_capacity: "3 Bags",
                        image_url: "/images/gallery/1.webp",
                        features: "AC, GPS Tracked",
                        short_description: "",
                        is_published: true,
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[var(--accent-strong)] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus size={14} /> Add {active}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setVehicleCatFilter(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      vehicleCatFilter === cat
                        ? "bg-[var(--ink)] text-white"
                        : "bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid gap-3">
                {filteredList.map((v) => (
                  <div key={String(v.id)} className="p-4 rounded-[12px] bg-[var(--surface)] border border-[var(--line)] flex items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-sm">{String(v.name)}</p>
                      <p className="text-xs text-[var(--ink-soft)]">
                        {String(v.category)} • {String(v.price_per_km)} • {String(v.seating_capacity)} • {v.is_published ? "Published" : "Hidden"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setModal({
                            kind: "vehicle",
                            type: active,
                            data: {
                              ...v,
                              features: Array.isArray(v.features) ? v.features.join(", ") : "",
                            },
                          })
                        }
                        className="p-1.5 rounded bg-[var(--bg-alt)] cursor-pointer"
                        aria-label="Edit vehicle"
                      >
                        <Pencil size={14} />
                      </button>
                      <button type="button" onClick={() => deleteItem("/api/admin/vehicles", v.id)} className="p-1.5 text-red-600 cursor-pointer">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* GALLERY */}
        {active === "gallery" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Gallery Management ({gallery.length})</h2>
              <button
                type="button"
                onClick={() =>
                  setModal({
                    kind: "gallery",
                    data: {
                      title: "AST Solutions Fleet",
                      category: "Fleet",
                      description: "",
                      image_url: "/images/gallery/1.webp",
                      display_order: gallery.length,
                      is_published: true,
                    },
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[var(--accent-strong)] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus size={14} /> Add Image
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gallery.map((g) => (
                <div key={String(g.id)} className="p-3 rounded-[12px] bg-[var(--surface)] border border-[var(--line)] space-y-2">
                  <div className="aspect-[4/3] rounded-[8px] overflow-hidden bg-[var(--bg-alt)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={String(g.image_url)} alt={String(g.title)} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-xs font-semibold truncate">{String(g.title)}</p>
                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => setModal({ kind: "gallery", data: { ...g } })}
                      className="text-[var(--accent-strong)] font-semibold cursor-pointer"
                    >
                      Edit
                    </button>
                    <button type="button" onClick={() => deleteItem("/api/admin/gallery", g.id)} className="text-red-600 cursor-pointer">
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PAGES */}
        {active === "pages" && (() => {
          const q = pageSearch.toLowerCase();
          const filteredPages = pages.filter(
            (p) => !q || String(p.title).toLowerCase().includes(q) || String(p.slug).toLowerCase().includes(q)
          );
          return (
            <div className="space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-3">
                <h2 className="text-2xl font-bold">Routes &amp; City Pages ({pages.length})</h2>
                <button
                  type="button"
                  onClick={() =>
                    setModal({
                      kind: "page",
                      data: {
                        title: "",
                        slug: "",
                        category: "Route",
                        short_description: "",
                        main_heading: "",
                        content: "",
                        featured_image: "/images/city_transfer.jpg",
                        is_published: true,
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[var(--accent-strong)] text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus size={14} /> Add Page
                </button>
              </div>
              <input
                value={pageSearch}
                onChange={(e) => setPageSearch(e.target.value)}
                placeholder="Search pages…"
                className="w-full max-w-md min-h-[40px] px-3 rounded-[8px] bg-[var(--surface)] border border-[var(--line)] text-xs"
              />
              <div className="grid gap-2 max-h-[60vh] overflow-y-auto">
                {filteredPages.map((p) => (
                  <div key={String(p.id)} className="p-3 rounded-[10px] bg-[var(--surface)] border border-[var(--line)] flex justify-between items-center">
                    <div>
                      <p className="text-sm font-semibold">{String(p.title)}</p>
                      <p className="text-xs text-[var(--ink-soft)]">/services/{String(p.slug)} • {String(p.category)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setModal({ kind: "page", data: { ...p } })}
                        className="p-1.5 rounded bg-[var(--bg-alt)] cursor-pointer"
                      >
                        <Pencil size={14} />
                      </button>
                      <button type="button" onClick={() => deleteItem("/api/admin/pages", p.id)} className="p-1.5 text-red-600 cursor-pointer">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* NAVIGATION */}
        {active === "nav" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Header Navigation</h2>
              <button
                type="button"
                onClick={() =>
                  setModal({
                    kind: "nav",
                    data: { label: "", href: "/", display_order: navItems.length, is_visible: true },
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-[var(--accent-strong)] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus size={14} /> Add Link
              </button>
            </div>
            <div className="grid gap-2">
              {navItems.map((n) => (
                <div key={String(n.id)} className="p-3 rounded-[10px] bg-[var(--surface)] border border-[var(--line)] flex justify-between items-center">
                  <span className="text-sm font-semibold">{String(n.label)} → {String(n.href)}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setModal({ kind: "nav", data: { ...n } })}
                      className="p-1.5 rounded bg-[var(--bg-alt)] cursor-pointer"
                    >
                      <Pencil size={14} />
                    </button>
                    <button type="button" onClick={() => deleteItem("/api/admin/nav", n.id)} className="p-1.5 text-red-600 cursor-pointer">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WEBSITE SETTINGS */}
        {active === "settings" && (
          <div className="max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold">Contact &amp; Website Settings</h2>
            <div className="p-6 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] space-y-3">
              {[
                ["company_name", "Company Name"],
                ["founder_name", "Founder Name"],
                ["primary_phone", "Primary Phone"],
                ["secondary_phone", "Secondary Phone"],
                ["whatsapp_number", "WhatsApp Number"],
                ["email", "Email Address"],
                ["head_address", "Head Office Address"],
                ["branch_address", "Branch Office Address"],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="block text-xs font-semibold mb-1">{label}</label>
                  <input
                    value={websiteSettings[key] || ""}
                    onChange={(e) => setWebsiteSettings({ ...websiteSettings, [key]: e.target.value })}
                    className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() => saveSettings({ website: websiteSettings })}
                className="min-h-[44px] px-6 py-2.5 rounded-[12px] bg-[var(--accent-strong)] text-white text-sm font-semibold cursor-pointer"
              >
                Save Website Settings
              </button>
            </div>
          </div>
        )}

        {/* EMAIL & SMTP SETTINGS */}
        {active === "email" && (
          <div className="max-w-2xl space-y-4">
            <h2 className="text-2xl font-bold">Email &amp; SMTP Settings</h2>
            <div className="p-6 rounded-[14px] bg-[var(--surface)] border border-[var(--line)] space-y-3">
              {[
                ["smtp_host", "SMTP Host"],
                ["smtp_port", "SMTP Port"],
                ["smtp_user", "SMTP Username"],
                ["smtp_pass", "SMTP Password (leave blank to keep existing)"],
                ["from_email", "From Email"],
                ["from_name", "From Display Name"],
                ["admin_notification_email", "Admin Notification Email"],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="block text-xs font-semibold mb-1">{label}</label>
                  <input
                    type={key === "smtp_pass" ? "password" : "text"}
                    value={String(emailSettings[key] || "")}
                    onChange={(e) => setEmailSettings({ ...emailSettings, [key]: e.target.value })}
                    className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm"
                  />
                </div>
              ))}
              <button
                type="button"
                onClick={() => saveSettings({ email: emailSettings })}
                className="min-h-[44px] px-6 py-2.5 rounded-[12px] bg-[var(--accent-strong)] text-white text-sm font-semibold cursor-pointer"
              >
                Save SMTP Settings
              </button>
            </div>
          </div>
        )}
      </main>

      {/* UNIVERSAL CRUD MODAL */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-[var(--navy)]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={saveModal}
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[14px] bg-[var(--surface)] border border-[var(--line)] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex justify-between items-center border-b border-[var(--line)] pb-3">
              <h3 className="font-bold text-lg capitalize">
                {modal.data.id ? "Edit" : "Add"} {modal.kind}
              </h3>
              <button type="button" onClick={() => setModal(null)} className="p-1 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {modal.kind === "vehicle" && (
              <>
                <input required placeholder="Vehicle Name" value={String(modal.data.name || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, name: e.target.value, slug: modal.data.id ? modal.data.slug : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-") } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input required placeholder="Slug" value={String(modal.data.slug || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, slug: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input placeholder="Category (e.g. LUXURY SUV)" value={String(modal.data.category || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, category: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <div className="grid grid-cols-3 gap-2">
                  <input placeholder="Price/KM" value={String(modal.data.price_per_km || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, price_per_km: e.target.value } })} className="min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-xs" />
                  <input placeholder="Seats" value={String(modal.data.seating_capacity || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, seating_capacity: e.target.value } })} className="min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-xs" />
                  <input placeholder="Bags" value={String(modal.data.luggage_capacity || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, luggage_capacity: e.target.value } })} className="min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-xs" />
                </div>
                <input placeholder="Image URL" value={String(modal.data.image_url || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, image_url: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input placeholder="Features (comma separated)" value={String(modal.data.features || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, features: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <textarea rows={3} placeholder="Description" value={String(modal.data.short_description || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, short_description: e.target.value } })} className="w-full p-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
              </>
            )}

            {modal.kind === "blog" && (
              <>
                <input required placeholder="Blog Title" value={String(modal.data.title || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, title: e.target.value, slug: modal.data.id ? modal.data.slug : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-") } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input required placeholder="Slug" value={String(modal.data.slug || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, slug: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input placeholder="Category" value={String(modal.data.category || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, category: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input placeholder="Featured Image URL" value={String(modal.data.featured_image || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, featured_image: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <textarea rows={2} placeholder="Short Excerpt" value={String(modal.data.short_description || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, short_description: e.target.value } })} className="w-full p-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <textarea rows={4} placeholder="Full Content" value={String(modal.data.content || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, content: e.target.value } })} className="w-full p-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <select value={String(modal.data.status || "published")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, status: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm">
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </>
            )}

            {modal.kind === "gallery" && (
              <>
                <input required placeholder="Title" value={String(modal.data.title || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, title: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input required placeholder="Image URL" value={String(modal.data.image_url || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, image_url: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input placeholder="Category" value={String(modal.data.category || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, category: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
              </>
            )}

            {modal.kind === "page" && (
              <>
                <input required placeholder="Page Title" value={String(modal.data.title || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, title: e.target.value, slug: modal.data.id ? modal.data.slug : e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-") } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input required placeholder="Slug" value={String(modal.data.slug || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, slug: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <select value={String(modal.data.category || "Route")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, category: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm">
                  <option value="Route">Route</option>
                  <option value="City">City</option>
                  <option value="Service">Service</option>
                  <option value="Landing Page">Landing Page</option>
                </select>
                <textarea rows={3} placeholder="Short Description" value={String(modal.data.short_description || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, short_description: e.target.value } })} className="w-full p-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
              </>
            )}

            {modal.kind === "nav" && (
              <>
                <input required placeholder="Label" value={String(modal.data.label || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, label: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input required placeholder="URL Path (e.g. /cars)" value={String(modal.data.href || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, href: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
              </>
            )}

            {modal.kind === "lead" && (
              <>
                <input required placeholder="Customer Name" value={String(modal.data.customer_name || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, customer_name: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input required placeholder="Phone Number" value={String(modal.data.customer_phone || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, customer_phone: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
                <input type="email" placeholder="Email Address (Optional)" value={String(modal.data.customer_email || "")} onChange={(e) => setModal({ ...modal, data: { ...modal.data, customer_email: e.target.value } })} className="w-full min-h-[40px] px-3 rounded-[8px] bg-[var(--bg)] border border-[var(--line)] text-sm" />
              </>
            )}

            <button type="submit" className="w-full min-h-[44px] rounded-[12px] bg-[var(--accent-strong)] text-white text-sm font-semibold cursor-pointer">
              Save Changes
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
