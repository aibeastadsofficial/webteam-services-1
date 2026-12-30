"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BarChart3,
  Briefcase,
  Check,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  Inbox,
  Layers,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  AgencySnapshot,
  CardTheme,
  CompanyStat,
  EnquiryItem,
  EnquiryStatus,
  MediaAsset,
  PageContent,
  ProjectCategory,
  ProjectItem,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
} from "@/types/agency";

type AdminTab =
  | "enquiries"
  | "services"
  | "projects"
  | "testimonials"
  | "stats"
  | "media"
  | "content"
  | "settings";

const TABS: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "services", label: "Services", icon: Layers },
  { id: "projects", label: "Projects", icon: Briefcase },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "stats", label: "Statistics", icon: BarChart3 },
  { id: "media", label: "Media Library", icon: ImageIcon },
  { id: "content", label: "Pages & SEO", icon: FileText },
  { id: "settings", label: "Contact & Socials", icon: Globe },
];

export function AdminDashboardClient({
  adminEmail,
  initialSnapshot,
  initialEnquiries,
}: {
  adminEmail: string;
  initialSnapshot: AgencySnapshot;
  initialEnquiries: EnquiryItem[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("enquiries");
  const [toast, setToast] = useState<string>("");

  const [settings, setSettings] = useState<SiteSettings>(
    initialSnapshot.settings
  );
  const [stats, setStats] = useState<CompanyStat[]>(initialSnapshot.stats);
  const [services, setServices] = useState<ServiceItem[]>(
    initialSnapshot.services
  );
  const [projects, setProjects] = useState<ProjectItem[]>(
    initialSnapshot.projects
  );
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(
    initialSnapshot.testimonials
  );
  const [media, setMedia] = useState<MediaAsset[]>(initialSnapshot.media);
  const [pages, setPages] = useState<PageContent[]>(initialSnapshot.pages);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);

  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");

  // Active editor states
  const [editingService, setEditingService] = useState<ServiceItem | null>(
    null
  );
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(
    null
  );
  const [editingTestimonial, setEditingTestimonial] =
    useState<TestimonialItem | null>(null);
  const [editingStat, setEditingStat] = useState<CompanyStat | null>(null);

  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCategory, setUploadCategory] = useState("Projects");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [externalUrl, setExternalUrl] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  // --- ENQUIRIES ---
  const updateEnquiryRow = async (
    id: string,
    patch: { status?: EnquiryStatus; notes?: string }
  ) => {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) {
      const data = await res.json();
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? data.enquiry : e))
      );
      notify("Enquiry updated");
    }
  };

  const removeEnquiry = async (id: string) => {
    const res = await fetch(`/api/enquiries?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      notify("Enquiry deleted");
    }
  };

  // --- SERVICES ---
  const saveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    const res = await fetch("/api/admin/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingService),
    });
    if (res.ok) {
      const { service } = await res.json();
      setServices((prev) => {
        const exists = prev.some((s) => s.id === service.id);
        return exists
          ? prev.map((s) => (s.id === service.id ? service : s))
          : [...prev, service];
      });
      setEditingService(null);
      notify("Service saved");
    } else {
      notify("Error saving service — check fields");
    }
  };

  const removeService = async (id: string) => {
    const res = await fetch(`/api/admin/services?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setServices((prev) => prev.filter((s) => s.id !== id));
      notify("Service deleted");
    }
  };

  // --- PROJECTS ---
  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingProject),
    });
    if (res.ok) {
      const { project } = await res.json();
      setProjects((prev) => {
        const exists = prev.some((p) => p.id === project.id);
        return exists
          ? prev.map((p) => (p.id === project.id ? project : p))
          : [...prev, project];
      });
      setEditingProject(null);
      notify("Project saved");
    } else {
      notify("Error saving project — check required fields");
    }
  };

  const removeProject = async (id: string) => {
    const res = await fetch(`/api/admin/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      notify("Project deleted");
    }
  };

  // --- TESTIMONIALS ---
  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial) return;
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingTestimonial),
    });
    if (res.ok) {
      const { testimonial } = await res.json();
      setTestimonials((prev) => {
        const exists = prev.some((t) => t.id === testimonial.id);
        return exists
          ? prev.map((t) => (t.id === testimonial.id ? testimonial : t))
          : [...prev, testimonial];
      });
      setEditingTestimonial(null);
      notify("Testimonial saved");
    }
  };

  const removeTestimonial = async (id: string) => {
    const res = await fetch(
      `/api/admin/testimonials?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      notify("Testimonial deleted");
    }
  };

  // --- STATS ---
  const saveStat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStat) return;
    const res = await fetch("/api/admin/stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingStat),
    });
    if (res.ok) {
      const { stat } = await res.json();
      setStats((prev) => {
        const exists = prev.some((s) => s.id === stat.id);
        return exists
          ? prev.map((s) => (s.id === stat.id ? stat : s))
          : [...prev, stat];
      });
      setEditingStat(null);
      notify("Statistic saved");
    }
  };

  const removeStat = async (id: string) => {
    const res = await fetch(`/api/admin/stats?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setStats((prev) => prev.filter((s) => s.id !== id));
      notify("Statistic removed");
    }
  };

  // --- MEDIA ---
  const uploadMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (uploadFile) {
      const fd = new FormData();
      fd.append("file", uploadFile);
      fd.append("title", uploadTitle || uploadFile.name);
      fd.append("category", uploadCategory);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      if (res.ok) {
        const { asset } = await res.json();
        setMedia((prev) => [asset, ...prev]);
        setUploadTitle("");
        setUploadFile(null);
        notify("Media file uploaded");
      } else {
        notify("Upload failed — check file type/size");
      }
      return;
    }

    if (externalUrl) {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: uploadTitle || "External Media",
          url: externalUrl,
          category: uploadCategory,
          type:
            externalUrl.endsWith(".mp4") || externalUrl.endsWith(".webm")
              ? "video"
              : "image",
        }),
      });
      if (res.ok) {
        const { asset } = await res.json();
        setMedia((prev) => [asset, ...prev]);
        setUploadTitle("");
        setExternalUrl("");
        notify("Media URL registered");
      }
    }
  };

  const removeMedia = async (id: string) => {
    const res = await fetch(`/api/admin/media?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMedia((prev) => prev.filter((m) => m.id !== id));
      notify("Media deleted");
    }
  };

  // --- SETTINGS & PAGES ---
  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      const data = await res.json();
      setSettings(data.settings);
      notify("Site settings & SEO updated");
    } else {
      notify("Failed to save settings");
    }
  };

  const saveAboutPage = async (page: PageContent) => {
    const res = await fetch("/api/admin/pages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(page),
    });
    if (res.ok) {
      const data = await res.json();
      setPages((prev) =>
        prev.map((p) => (p.slug === data.page.slug ? data.page : p))
      );
      notify("Page content saved");
    }
  };

  const filteredEnquiries =
    statusFilter === "all"
      ? enquiries
      : enquiries.filter((e) => e.status === statusFilter);

  const aboutPage = pages.find((p) => p.slug === "about") || pages[0];

  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#151518] p-6 flex flex-col justify-between">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-display text-3xl text-white flex items-center gap-2">
                <span>{settings.agencyName}</span>
                <span className="h-2.5 w-2.5 bg-[#FF5C00]" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#AAAAAA]">
                Studio CMS Console
              </p>
            </div>
            <Link
              href="/"
              target="_blank"
              title="View live website"
              className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#AAAAAA] hover:border-[#FF5C00] hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>

          <nav className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
            {TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors text-left ${
                    active
                      ? "bg-[#FF5C00] text-white"
                      : "text-[#AAAAAA] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 space-y-3">
          <div className="text-xs text-[#AAAAAA] truncate">{adminEmail}</div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 border border-white/15 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-white hover:border-[#FF5C00] hover:text-[#FF5C00]"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-6 sm:p-10 lg:p-12 overflow-y-auto">
        {toast ? (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#FF5C00] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-xl">
            <Check className="h-4 w-4" />
            <span>{toast}</span>
          </div>
        ) : null}

        {/* ENQUIRIES TAB */}
        {tab === "enquiries" ? (
          <div className="space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5C00]">
                  LEAD PIPELINE
                </p>
                <h1 className="font-display text-4xl sm:text-5xl text-white">
                  CLIENT ENQUIRIES ({enquiries.length})
                </h1>
              </div>

              <div className="flex flex-wrap gap-2">
                {(["all", "new", "in_review", "contacted", "archived"] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider ${
                        statusFilter === st
                          ? "bg-[#FF5C00] text-white"
                          : "bg-[#191919] text-[#AAAAAA] hover:text-white"
                      }`}
                    >
                      {st.replace("_", " ")}
                    </button>
                  )
                )}
              </div>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="border border-white/10 bg-[#191919] p-10 text-center text-sm text-[#AAAAAA]">
                No enquiries in this status yet. Submissions from the public
                Contact form appear here automatically.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="border border-white/10 bg-[#191919] p-6 space-y-4"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-display text-2xl text-white">
                            {enq.fullName}
                          </h3>
                          <span className="bg-[#FF5C00]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#FF5C00]">
                            {enq.service}
                          </span>
                          <span className="bg-[#009FE3]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#009FE3]">
                            {enq.budget}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#AAAAAA]">
                          {enq.email} · {enq.phone}{" "}
                          {enq.company ? `· ${enq.company}` : ""} ·{" "}
                          {new Date(enq.createdAt).toLocaleString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={enq.status}
                          onChange={(e) =>
                            updateEnquiryRow(enq.id, {
                              status: e.target.value as EnquiryStatus,
                            })
                          }
                          className="border border-white/15 bg-[#111111] px-3 py-2 text-xs font-bold uppercase text-white"
                        >
                          <option value="new">New</option>
                          <option value="in_review">In Review</option>
                          <option value="contacted">Contacted</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => removeEnquiry(enq.id)}
                          aria-label="Delete enquiry"
                          className="border border-white/15 p-2 text-[#AAAAAA] hover:border-red-500 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <p className="border-l-2 border-[#FF5C00] pl-4 text-sm leading-relaxed text-white/85">
                      {enq.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {/* SERVICES TAB */}
        {tab === "services" ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5C00]">
                  CAPABILITIES CMS
                </p>
                <h1 className="font-display text-4xl sm:text-5xl">
                  SERVICES ({services.length})
                </h1>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingService({
                    id: "",
                    slug: `service-${Date.now().toString().slice(-4)}`,
                    title: "",
                    shortDesc: "",
                    fullDesc: "",
                    iconName: "Globe",
                    colorTheme: "black",
                    features: ["Custom Architecture"],
                    deliverables: ["Production Build"],
                    techStack: ["Next.js", "TypeScript"],
                    timeline: "4–8 Weeks",
                    startingPrice: "$8,500",
                    sortOrder: services.length + 1,
                    isFeatured: true,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#FF5C00] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white"
              >
                <Plus className="h-4 w-4" />
                <span>Add Service</span>
              </button>
            </div>

            {editingService ? (
              <form
                onSubmit={saveService}
                className="border border-[#FF5C00] bg-[#191919] p-6 space-y-4"
              >
                <h2 className="font-display text-2xl">
                  {editingService.id ? "EDIT SERVICE" : "NEW SERVICE"}
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input
                    required
                    placeholder="Title"
                    value={editingService.title}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        title: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    required
                    placeholder="Slug (e.g. ai-automation)"
                    value={editingService.slug}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        slug: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <select
                    value={editingService.colorTheme}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        colorTheme: e.target.value as CardTheme,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  >
                    <option value="black">Black Card</option>
                    <option value="white">White Card</option>
                    <option value="orange">Orange Card</option>
                    <option value="blue">Blue Card</option>
                  </select>
                  <input
                    placeholder="Timeline (e.g. 4–8 Weeks)"
                    value={editingService.timeline}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        timeline: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Starting Price"
                    value={editingService.startingPrice}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        startingPrice: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Icon (Globe, Smartphone, Layers, Cpu...)"
                    value={editingService.iconName}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        iconName: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  placeholder="Short description"
                  value={editingService.shortDesc}
                  onChange={(e) =>
                    setEditingService({
                      ...editingService,
                      shortDesc: e.target.value,
                    })
                  }
                  className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Full description"
                  value={editingService.fullDesc}
                  onChange={(e) =>
                    setEditingService({
                      ...editingService,
                      fullDesc: e.target.value,
                    })
                  }
                  className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="bg-[#FF5C00] px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                  >
                    Save Service
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : null}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="flex items-start justify-between border border-white/10 bg-[#191919] p-5"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF5C00]">
                      {s.colorTheme} · {s.timeline} · {s.startingPrice}
                    </span>
                    <h3 className="font-display text-2xl">{s.title}</h3>
                    <p className="text-xs text-[#AAAAAA] line-clamp-2">
                      {s.shortDesc}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0 ml-4">
                    <button
                      type="button"
                      onClick={() => setEditingService(s)}
                      className="border border-white/15 px-3 py-1.5 text-xs font-bold uppercase hover:border-[#FF5C00]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeService(s.id)}
                      className="border border-white/15 p-1.5 text-[#AAAAAA] hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* PROJECTS TAB */}
        {tab === "projects" ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5C00]">
                  PORTFOLIO &amp; CASE STUDIES
                </p>
                <h1 className="font-display text-4xl sm:text-5xl">
                  PROJECTS ({projects.length})
                </h1>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingProject({
                    id: "",
                    slug: `project-${Date.now().toString().slice(-4)}`,
                    title: "",
                    client: "",
                    category: "SaaS Dashboard",
                    year: "2026",
                    shortDesc: "",
                    challenge: "",
                    solution: "",
                    outcome: "",
                    metrics: [{ label: "Impact", value: "+45%" }],
                    imageUrl: "/images/project-fintech.svg",
                    hoverVideoUrl: "",
                    galleryImages: ["/images/project-fintech.svg"],
                    beforeImageUrl: "",
                    afterImageUrl: "",
                    beforeLabel: "Before",
                    afterLabel: "After",
                    liveUrl: "",
                    tags: ["Next.js", "3D"],
                    isFeatured: true,
                    sortOrder: projects.length + 1,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#FF5C00] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white"
              >
                <Plus className="h-4 w-4" />
                <span>Add Project</span>
              </button>
            </div>

            {editingProject ? (
              <form
                onSubmit={saveProject}
                className="border border-[#FF5C00] bg-[#191919] p-6 space-y-4"
              >
                <h2 className="font-display text-2xl">
                  {editingProject.id ? "EDIT PROJECT" : "NEW PROJECT"}
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input
                    required
                    placeholder="Title"
                    value={editingProject.title}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        title: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    required
                    placeholder="Slug"
                    value={editingProject.slug}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        slug: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    required
                    placeholder="Client Name"
                    value={editingProject.client}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        client: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <select
                    value={editingProject.category}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  >
                    {[
                      "E-commerce",
                      "Creative Agency",
                      "Mobile App",
                      "Corporate",
                      "Branding",
                      "SaaS Dashboard",
                      "3D Landing Page",
                    ].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    placeholder="Year (e.g. 2026)"
                    value={editingProject.year}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        year: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    required
                    placeholder="Primary Image URL"
                    value={editingProject.imageUrl}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        imageUrl: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Hover Video URL (optional .mp4/.webm)"
                    value={editingProject.hoverVideoUrl}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        hoverVideoUrl: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Before Image URL (optional)"
                    value={editingProject.beforeImageUrl}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        beforeImageUrl: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    placeholder="After Image URL (optional)"
                    value={editingProject.afterImageUrl}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        afterImageUrl: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  placeholder="Short description (min 10 chars)"
                  value={editingProject.shortDesc}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      shortDesc: e.target.value,
                    })
                  }
                  className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <textarea
                    required
                    rows={3}
                    placeholder="Challenge (min 10 chars)"
                    value={editingProject.challenge}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        challenge: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Solution (min 10 chars)"
                    value={editingProject.solution}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        solution: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Outcome (min 10 chars)"
                    value={editingProject.outcome}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        outcome: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="bg-[#FF5C00] px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                  >
                    Save Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : null}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between border border-white/10 bg-[#191919] p-4 gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      className="h-16 w-24 object-cover shrink-0 bg-[#111111]"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF5C00]">
                        {p.category} · {p.year}
                      </span>
                      <h3 className="font-display text-2xl truncate">
                        {p.title}
                      </h3>
                      <p className="text-xs text-[#AAAAAA] truncate">
                        {p.client}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingProject(p)}
                      className="border border-white/15 px-3 py-1.5 text-xs font-bold uppercase hover:border-[#FF5C00]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeProject(p.id)}
                      className="border border-white/15 p-1.5 text-[#AAAAAA] hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* TESTIMONIALS TAB */}
        {tab === "testimonials" ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5C00]">
                  SOCIAL PROOF (GENUINE CLIENTS ONLY)
                </p>
                <h1 className="font-display text-4xl sm:text-5xl">
                  TESTIMONIALS ({testimonials.length})
                </h1>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingTestimonial({
                    id: "",
                    clientName: "",
                    role: "",
                    company: "",
                    quote: "",
                    imageUrl: "/images/portrait-1.svg",
                    projectSlug: "",
                    isFeatured: true,
                    sortOrder: testimonials.length + 1,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#FF5C00] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white"
              >
                <Plus className="h-4 w-4" />
                <span>Add Testimonial</span>
              </button>
            </div>

            {editingTestimonial ? (
              <form
                onSubmit={saveTestimonial}
                className="border border-[#FF5C00] bg-[#191919] p-6 space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Client Name"
                    value={editingTestimonial.clientName}
                    onChange={(e) =>
                      setEditingTestimonial({
                        ...editingTestimonial,
                        clientName: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    required
                    placeholder="Role (e.g. VP of Brand)"
                    value={editingTestimonial.role}
                    onChange={(e) =>
                      setEditingTestimonial({
                        ...editingTestimonial,
                        role: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    required
                    placeholder="Company"
                    value={editingTestimonial.company}
                    onChange={(e) =>
                      setEditingTestimonial({
                        ...editingTestimonial,
                        company: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    required
                    placeholder="Portrait Image URL"
                    value={editingTestimonial.imageUrl}
                    onChange={(e) =>
                      setEditingTestimonial({
                        ...editingTestimonial,
                        imageUrl: e.target.value,
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Verified client quote"
                  value={editingTestimonial.quote}
                  onChange={(e) =>
                    setEditingTestimonial({
                      ...editingTestimonial,
                      quote: e.target.value,
                    })
                  }
                  className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="bg-[#FF5C00] px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                  >
                    Save Testimonial
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingTestimonial(null)}
                    className="border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : null}

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="flex items-start justify-between border border-white/10 bg-[#191919] p-5 gap-4"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-display text-2xl">{t.clientName}</h3>
                    <p className="text-xs font-bold uppercase text-[#FF5C00]">
                      {t.role} · {t.company}
                    </p>
                    <p className="text-xs text-white/80">“{t.quote}”</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEditingTestimonial(t)}
                      className="border border-white/15 px-3 py-1.5 text-xs font-bold uppercase hover:border-[#FF5C00]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeTestimonial(t.id)}
                      className="border border-white/15 p-1.5 text-[#AAAAAA] hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* STATS TAB */}
        {tab === "stats" ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5C00]">
                  VERIFIED COMPANY NUMBERS
                </p>
                <h1 className="font-display text-4xl sm:text-5xl">
                  COMPANY STATISTICS ({stats.length})
                </h1>
              </div>
              <button
                type="button"
                onClick={() =>
                  setEditingStat({
                    id: "",
                    label: "",
                    value: 0,
                    prefix: "",
                    suffix: "+",
                    description: "",
                    sortOrder: stats.length + 1,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#FF5C00] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white"
              >
                <Plus className="h-4 w-4" />
                <span>Add Stat</span>
              </button>
            </div>

            {editingStat ? (
              <form
                onSubmit={saveStat}
                className="border border-[#FF5C00] bg-[#191919] p-6 space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                  <input
                    required
                    placeholder="Label"
                    value={editingStat.label}
                    onChange={(e) =>
                      setEditingStat({ ...editingStat, label: e.target.value })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    required
                    type="number"
                    placeholder="Value"
                    value={editingStat.value}
                    onChange={(e) =>
                      setEditingStat({
                        ...editingStat,
                        value: Number(e.target.value),
                      })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Prefix (e.g. $)"
                    value={editingStat.prefix}
                    onChange={(e) =>
                      setEditingStat({ ...editingStat, prefix: e.target.value })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                  <input
                    placeholder="Suffix (e.g. +, %)"
                    value={editingStat.suffix}
                    onChange={(e) =>
                      setEditingStat({ ...editingStat, suffix: e.target.value })
                    }
                    className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </div>
                <input
                  placeholder="Short description"
                  value={editingStat.description}
                  onChange={(e) =>
                    setEditingStat({
                      ...editingStat,
                      description: e.target.value,
                    })
                  }
                  className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="bg-[#FF5C00] px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                  >
                    Save Stat
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingStat(null)}
                    className="border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : null}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {stats.map((s) => (
                <div
                  key={s.id}
                  className="border border-white/10 bg-[#191919] p-6 space-y-3"
                >
                  <div className="font-display text-5xl text-[#FF5C00]">
                    {s.prefix}
                    {s.value}
                    {s.suffix}
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider">
                    {s.label}
                  </h3>
                  <p className="text-xs text-[#AAAAAA]">{s.description}</p>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingStat(s)}
                      className="border border-white/15 px-3 py-1 text-xs font-bold uppercase"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => removeStat(s.id)}
                      className="border border-white/15 px-3 py-1 text-xs text-red-400"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* MEDIA TAB */}
        {tab === "media" ? (
          <div className="space-y-8">
            <div className="border-b border-white/10 pb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5C00]">
                IMAGES &amp; VIDEOS
              </p>
              <h1 className="font-display text-4xl sm:text-5xl">
                MEDIA LIBRARY ({media.length})
              </h1>
            </div>

            <form
              onSubmit={uploadMedia}
              className="border border-white/10 bg-[#191919] p-6 space-y-4"
            >
              <h2 className="font-display text-2xl">UPLOAD OR REGISTER ASSET</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <input
                  placeholder="Asset Title"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
                <input
                  placeholder="Category (Projects, Studio, Video)"
                  value={uploadCategory}
                  onChange={(e) => setUploadCategory(e.target.value)}
                  className="border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
                <input
                  type="file"
                  accept="image/*,video/mp4,video/webm"
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                  className="border border-white/15 bg-[#111111] px-3 py-2 text-xs"
                />
              </div>
              <input
                placeholder="Or register an external image/video URL (https://...)"
                value={externalUrl}
                onChange={(e) => setExternalUrl(e.target.value)}
                className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#FF5C00] px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
              >
                <Upload className="h-4 w-4" />
                <span>Add to Library</span>
              </button>
            </form>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {media.map((m) => (
                <div
                  key={m.id}
                  className="border border-white/10 bg-[#191919] overflow-hidden"
                >
                  <div className="aspect-[16/10] bg-[#111111] overflow-hidden">
                    {m.type === "video" ? (
                      <video
                        src={m.url}
                        controls
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={m.url}
                        alt={m.altText}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase text-[#FF5C00]">
                        {m.category} · {m.type}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeMedia(m.id)}
                        className="text-[#AAAAAA] hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <h3 className="text-sm font-bold truncate">{m.title}</h3>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(m.url);
                        notify(`Copied ${m.url}`);
                      }}
                      className="w-full border border-white/15 py-1.5 text-[11px] font-mono text-[#AAAAAA] hover:border-[#FF5C00] hover:text-white truncate px-2"
                    >
                      {m.url} (Copy)
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* PAGES & SEO TAB */}
        {tab === "content" ? (
          <div className="space-y-8">
            <div className="border-b border-white/10 pb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5C00]">
                EDITORIAL COPY &amp; METADATA
              </p>
              <h1 className="font-display text-4xl sm:text-5xl">
                PAGES &amp; GLOBAL SEO
              </h1>
            </div>

            <form
              onSubmit={saveSettings}
              className="border border-white/10 bg-[#191919] p-6 space-y-4"
            >
              <h2 className="font-display text-2xl">GLOBAL SEO &amp; HERO COPY</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase text-[#AAAAAA]">
                    SEO Title
                  </span>
                  <input
                    value={settings.seoTitle}
                    onChange={(e) =>
                      setSettings({ ...settings, seoTitle: e.target.value })
                    }
                    className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase text-[#AAAAAA]">
                    Open Graph Image Path
                  </span>
                  <input
                    value={settings.ogImage}
                    onChange={(e) =>
                      setSettings({ ...settings, ogImage: e.target.value })
                    }
                    className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </label>
              </div>
              <label className="block space-y-1.5">
                <span className="text-xs uppercase text-[#AAAAAA]">
                  SEO Meta Description
                </span>
                <textarea
                  rows={2}
                  value={settings.seoDescription}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      seoDescription: e.target.value,
                    })
                  }
                  className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs uppercase text-[#AAAAAA]">
                  Hero Introduction Paragraph
                </span>
                <textarea
                  rows={2}
                  value={settings.heroIntro}
                  onChange={(e) =>
                    setSettings({ ...settings, heroIntro: e.target.value })
                  }
                  className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#FF5C00] px-5 py-2.5 text-xs font-bold uppercase tracking-widest"
              >
                <Save className="h-4 w-4" />
                <span>Save SEO &amp; Hero</span>
              </button>
            </form>

            {aboutPage ? (
              <div className="border border-white/10 bg-[#191919] p-6 space-y-4">
                <h2 className="font-display text-2xl">ABOUT PAGE CONTENT</h2>
                <input
                  value={aboutPage.headline}
                  onChange={(e) =>
                    setPages((prev) =>
                      prev.map((p) =>
                        p.slug === aboutPage.slug
                          ? { ...p, headline: e.target.value }
                          : p
                      )
                    )
                  }
                  className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
                <textarea
                  rows={2}
                  value={aboutPage.subheadline}
                  onChange={(e) =>
                    setPages((prev) =>
                      prev.map((p) =>
                        p.slug === aboutPage.slug
                          ? { ...p, subheadline: e.target.value }
                          : p
                      )
                    )
                  }
                  className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => saveAboutPage(aboutPage)}
                  className="inline-flex items-center gap-2 bg-[#009FE3] px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white"
                >
                  <Save className="h-4 w-4" />
                  <span>Save About Copy</span>
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* SETTINGS, CONTACT & SOCIALS TAB */}
        {tab === "settings" ? (
          <div className="space-y-8">
            <div className="border-b border-white/10 pb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF5C00]">
                AGENCY IDENTITY &amp; CHANNELS
              </p>
              <h1 className="font-display text-4xl sm:text-5xl">
                CONTACT &amp; SOCIAL LINKS
              </h1>
            </div>

            <form
              onSubmit={saveSettings}
              className="border border-white/10 bg-[#191919] p-6 space-y-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase text-[#AAAAAA]">
                    Agency Name
                  </span>
                  <input
                    value={settings.agencyName}
                    onChange={(e) =>
                      setSettings({ ...settings, agencyName: e.target.value })
                    }
                    className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase text-[#AAAAAA]">
                    Tagline
                  </span>
                  <input
                    value={settings.tagline}
                    onChange={(e) =>
                      setSettings({ ...settings, tagline: e.target.value })
                    }
                    className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase text-[#AAAAAA]">
                    Contact Email
                  </span>
                  <input
                    value={settings.contactEmail}
                    onChange={(e) =>
                      setSettings({ ...settings, contactEmail: e.target.value })
                    }
                    className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase text-[#AAAAAA]">
                    Phone Number
                  </span>
                  <input
                    value={settings.phone}
                    onChange={(e) =>
                      setSettings({ ...settings, phone: e.target.value })
                    }
                    className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase text-[#AAAAAA]">
                    WhatsApp Number (digits with country code)
                  </span>
                  <input
                    value={settings.whatsappNumber}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        whatsappNumber: e.target.value,
                      })
                    }
                    className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase text-[#AAAAAA]">
                    Office Street Address
                  </span>
                  <input
                    value={settings.officeAddress}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        officeAddress: e.target.value,
                      })
                    }
                    className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase text-[#AAAAAA]">City</span>
                  <input
                    value={settings.city}
                    onChange={(e) =>
                      setSettings({ ...settings, city: e.target.value })
                    }
                    className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </label>
                <label className="block space-y-1.5">
                  <span className="text-xs uppercase text-[#AAAAAA]">
                    Country
                  </span>
                  <input
                    value={settings.country}
                    onChange={(e) =>
                      setSettings({ ...settings, country: e.target.value })
                    }
                    className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                  />
                </label>
              </div>

              <div className="border-t border-white/10 pt-5 space-y-4">
                <h2 className="font-display text-2xl">SOCIAL MEDIA LINKS</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {(
                    [
                      "instagram",
                      "dribbble",
                      "behance",
                      "linkedin",
                      "x",
                      "github",
                    ] as const
                  ).map((key) => (
                    <label key={key} className="block space-y-1.5">
                      <span className="text-xs uppercase text-[#AAAAAA]">
                        {key}
                      </span>
                      <input
                        value={settings.socialLinks[key]}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            socialLinks: {
                              ...settings.socialLinks,
                              [key]: e.target.value,
                            },
                          })
                        }
                        className="w-full border border-white/15 bg-[#111111] px-3 py-2.5 text-sm"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#FF5C00] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white"
              >
                <Save className="h-4 w-4" />
                <span>Save Contact &amp; Socials</span>
              </button>
            </form>
          </div>
        ) : null}
      </main>
    </div>
  );
}
