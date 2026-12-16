import { useState, useEffect, useRef } from "react";
import { API_BASE, authHeaders } from "../utils/api";
import {
  Upload, Trash2, FileText, Eye, Calendar, Plus, X,
  CheckCircle, AlertCircle, Loader2, BookOpen, Image
} from "lucide-react";

const MONTHS_TAMIL = [
  "ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்",
  "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"
];
const MONTHS_EN = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

export default function ManageNewsletters() {
  const [newsletters, setNewsletters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  // Form
  const currentYear = new Date().getFullYear();
  const [form, setForm] = useState({
    title: "",
    description: "",
    month: String(new Date().getMonth() + 1),
    year: String(currentYear),
    publish_date: new Date().toISOString().split("T")[0],
  });
  const [pdfFile, setPdfFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [pdfPreview, setPdfPreview] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const pdfInputRef = useRef();
  const coverInputRef = useRef();

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchNewsletters = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/newsletters`, { headers: authHeaders() });
      const data = await res.json();
      setNewsletters(Array.isArray(data) ? data : []);
    } catch {
      showToast("Failed to load newsletters", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNewsletters(); }, []);

  const handlePdfChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPdfFile(file);
    setPdfPreview(file.name);
  };

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!pdfFile) { showToast("Please select a PDF file", "error"); return; }

    setSubmitting(true);
    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("description", form.description);
    fd.append("month", form.month);
    fd.append("year", form.year);
    fd.append("publish_date", form.publish_date);
    fd.append("pdf", pdfFile);
    if (coverFile) fd.append("cover", coverFile);

    try {
      const res = await fetch(`${API_BASE}/admin/newsletters`, {
        method: "POST",
        headers: authHeaders(),
        body: fd,
      });
      const data = await res.json();
      if (res.ok) {
        showToast("Newsletter uploaded successfully!");
        setShowForm(false);
        resetForm();
        fetchNewsletters();
      } else {
        const errs = data.errors ? Object.values(data.errors).flat().join(", ") : (data.message || "Upload failed");
        showToast(errs, "error");
      }
    } catch {
      showToast("Server error. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleteId(null);
    try {
      const res = await fetch(`${API_BASE}/admin/newsletters/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (res.ok) {
        showToast("Newsletter deleted successfully!");
        fetchNewsletters();
      } else {
        showToast("Failed to delete newsletter", "error");
      }
    } catch {
      showToast("Server error", "error");
    }
  };

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      month: String(new Date().getMonth() + 1),
      year: String(currentYear),
      publish_date: new Date().toISOString().split("T")[0],
    });
    setPdfFile(null);
    setCoverFile(null);
    setPdfPreview(null);
    setCoverPreview(null);
    if (pdfInputRef.current) pdfInputRef.current.value = "";
    if (coverInputRef.current) coverInputRef.current.value = "";
  };

  // Group by year
  const grouped = newsletters.reduce((acc, n) => {
    const yr = n.year;
    if (!acc[yr]) acc[yr] = [];
    acc[yr].push(n);
    return acc;
  }, {});
  const sortedYears = Object.keys(grouped).sort((a, b) => b - a);

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-[100] flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl text-white text-sm font-medium transition-all ${
          toast.type === "success" ? "bg-green-600" : "bg-red-500"
        }`}>
          {toast.type === "success" ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
          {toast.msg}
        </div>
      )}

      {/* Delete Confirm Dialog */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Delete Newsletter?</h3>
            <p className="text-sm text-slate-500 mb-6">This will permanently remove the newsletter and its PDF file.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">மாத இதழ் (Monthly Newsletter)</h1>
          <p className="text-slate-500 text-sm mt-1">Upload and manage monthly PDF newsletters</p>
        </div>
        <button
          onClick={() => { setShowForm(true); resetForm(); }}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-amber-500/30 transition-all"
        >
          <Plus className="w-5 h-5" />
          Upload Newsletter
        </button>
      </div>

      {/* Upload Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h2 className="text-xl font-black text-slate-900">Upload Monthly Newsletter</h2>
                <p className="text-sm text-slate-500 mt-0.5">Add a new newsletter issue</p>
              </div>
              <button onClick={() => { setShowForm(false); resetForm(); }} className="p-2 hover:bg-slate-100 rounded-full transition">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
              {/* Title */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Newsletter Title *</label>
                <input
                  required
                  type="text"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. தமிழ் அந்தாதி - மே 2025 இதழ்"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              {/* Month, Year, Publish Date */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Month *</label>
                  <select
                    required
                    value={form.month}
                    onChange={e => setForm({ ...form, month: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {MONTHS_EN.map((m, i) => (
                      <option key={i} value={i + 1}>{MONTHS_TAMIL[i]} ({m})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Year *</label>
                  <select
                    required
                    value={form.year}
                    onChange={e => setForm({ ...form, year: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {[currentYear - 1, currentYear, currentYear + 1].map(y => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1.5">Publish Date *</label>
                  <input
                    required
                    type="date"
                    value={form.publish_date}
                    onChange={e => setForm({ ...form, publish_date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Description (optional)</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  placeholder="Brief description of this issue..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                />
              </div>

              {/* PDF Upload */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">PDF File * (max 50MB)</label>
                <div
                  onClick={() => pdfInputRef.current.click()}
                  className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all ${
                    pdfFile ? "border-green-400 bg-green-50" : "border-slate-200 hover:border-amber-400 hover:bg-amber-50/50"
                  }`}
                >
                  {pdfFile ? (
                    <>
                      <FileText className="w-10 h-10 text-green-600 mb-2" />
                      <p className="text-sm font-medium text-green-700">{pdfPreview}</p>
                      <p className="text-xs text-green-500 mt-1">Click to change file</p>
                    </>
                  ) : (
                    <>
                      <Upload className="w-10 h-10 text-slate-400 mb-2" />
                      <p className="text-sm font-medium text-slate-600">Click to upload PDF</p>
                      <p className="text-xs text-slate-400 mt-1">PDF files only, max 50MB</p>
                    </>
                  )}
                </div>
                <input
                  ref={pdfInputRef}
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={handlePdfChange}
                />
              </div>

              {/* Cover Image */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Cover Image (optional, max 10MB)</label>
                <div
                  onClick={() => coverInputRef.current.click()}
                  className={`border-2 border-dashed rounded-xl p-4 flex items-center gap-4 cursor-pointer transition-all ${
                    coverFile ? "border-blue-400 bg-blue-50" : "border-slate-200 hover:border-blue-400 hover:bg-blue-50/50"
                  }`}
                >
                  {coverPreview ? (
                    <>
                      <img src={coverPreview} alt="cover" className="w-16 h-20 object-cover rounded-lg border border-slate-200" />
                      <div>
                        <p className="text-sm font-medium text-blue-700">{coverFile.name}</p>
                        <p className="text-xs text-blue-500">Click to change</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-16 h-20 bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200">
                        <Image className="w-7 h-7 text-slate-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-600">Upload cover image</p>
                        <p className="text-xs text-slate-400">JPG, PNG, WEBP, max 10MB</p>
                      </div>
                    </>
                  )}
                </div>
                <input
                  ref={coverInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleCoverChange}
                />
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => { setShowForm(false); resetForm(); }} className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold shadow-lg shadow-amber-500/30 hover:from-amber-600 hover:to-orange-600 transition disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <><Loader2 className="w-4 h-4 animate-spin" />Uploading...</>
                  ) : (
                    <><Upload className="w-4 h-4" />Upload Newsletter</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Newsletters List */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        </div>
      ) : newsletters.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <BookOpen className="w-14 h-14 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-500">No newsletters uploaded yet</h3>
          <p className="text-slate-400 text-sm mt-1">Click "Upload Newsletter" to add your first issue.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {sortedYears.map(year => (
            <div key={year}>
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-black text-slate-800">{year}</h2>
                <div className="flex-1 h-px bg-slate-200" />
                <span className="text-xs text-slate-400 font-medium">{grouped[year].length} issues</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {grouped[year].sort((a, b) => b.month - a.month).map(n => (
                  <div key={n.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                    {/* Cover or placeholder */}
                    <div className="h-40 bg-gradient-to-br from-amber-50 to-orange-50 relative overflow-hidden">
                      {n.cover_image_path ? (
                        <img
                          src={n.cover_image_path.startsWith("http") ? n.cover_image_path : `http://localhost:8000${n.cover_image_path}`}
                          alt={n.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                          <FileText className="w-10 h-10 text-amber-400" />
                          <span className="text-xs text-amber-500 font-medium">PDF Newsletter</span>
                        </div>
                      )}
                      <div className="absolute top-2 right-2 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded-lg shadow">
                        {MONTHS_TAMIL[n.month - 1]}
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="font-bold text-slate-800 text-sm leading-snug mb-1 line-clamp-2">{n.title}</h3>
                      {n.description && (
                        <p className="text-xs text-slate-500 line-clamp-2 mb-3">{n.description}</p>
                      )}
                      <div className="flex items-center gap-1 text-xs text-slate-400 mb-3">
                        <Calendar className="w-3.5 h-3.5" />
                        {n.publish_date}
                      </div>

                      <div className="flex gap-2">
                        <a
                          href={n.pdf_path.startsWith("http") ? n.pdf_path : `http://localhost:8000${n.pdf_path}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View PDF
                        </a>
                        <button
                          onClick={() => setDeleteId(n.id)}
                          className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
