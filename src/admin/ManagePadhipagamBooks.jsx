import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { API_BASE, authHeaders } from "../utils/api";

const EMPTY_BOOK = {
  title: "", author: "", description: "", genre: "",
  price: "", mrp: "", isbn: "", language: "Tamil",
  pages: "", publisher: "", published_year: "", stock: "100",
  is_active: true, is_featured: false,
};

const GENRES = ["கவிதை", "சிறுகதை", "நாவல்", "கட்டுரை", "வரலாறு", "குழந்தை இலக்கியம்", "அறிவியல்", "தத்துவம்", "ஆன்மீகம்", "பிற"];

export default function ManagePadhipagamBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [book, setBook] = useState({ ...EMPTY_BOOK });
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [existingCover, setExistingCover] = useState("");
  const [search, setSearch] = useState("");

  const fetchBooks = async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/padhipagam/books`, {
        headers: { Accept: "application/json", ...authHeaders() },
      });
      const data = await res.json();
      setBooks(Array.isArray(data) ? data : []);
    } catch {
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBooks(); }, []);

  const openCreate = () => {
    setEditingId(null);
    setBook({ ...EMPTY_BOOK });
    setCoverFile(null); setCoverPreview(""); setExistingCover("");
    setIsModalOpen(true);
  };

  const openEdit = (b) => {
    setEditingId(b.id);
    setBook({
      title: b.title || "",
      author: b.author || "",
      description: b.description || "",
      genre: b.genre || "",
      price: b.price || "",
      mrp: b.mrp || "",
      isbn: b.isbn || "",
      language: b.language || "Tamil",
      pages: b.pages || "",
      publisher: b.publisher || "",
      published_year: b.published_year || "",
      stock: b.stock ?? "100",
      is_active: b.is_active !== false,
      is_featured: b.is_featured === true,
    });
    setCoverFile(null); setCoverPreview("");
    setExistingCover(b.cover_image_url || b.cover_image || "");
    setIsModalOpen(true);
  };

  const handleCoverSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData();

    Object.entries(book).forEach(([k, v]) => {
      if (k === "is_active" || k === "is_featured") {
        fd.append(k, v ? "1" : "0");
      } else if (v !== "" && v !== null && v !== undefined) {
        fd.append(k, v);
      }
    });

    if (coverFile) fd.append("cover_image", coverFile);

    const url = editingId
      ? `${API_BASE}/admin/padhipagam/books/${editingId}/update`
      : `${API_BASE}/admin/padhipagam/books`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { Accept: "application/json", ...authHeaders() },
        body: fd,
      });
      if (res.ok) {
        setIsModalOpen(false);
        fetchBooks();
      } else {
        const err = await res.json();
        alert("பிழை: " + JSON.stringify(err.errors || err.message));
      }
    } catch {
      alert("சேவையகத்தை அணுக முடியவில்லை.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("இந்த நூலை நீக்கலாமா?")) return;
    try {
      await fetch(`${API_BASE}/admin/padhipagam/books/${id}`, {
        method: "DELETE",
        headers: { Accept: "application/json", ...authHeaders() },
      });
      fetchBooks();
    } catch {}
  };

  const toggleActive = async (b) => {
    try {
      const fd = new FormData();
      fd.append("is_active", b.is_active ? "0" : "1");
      fd.append("title", b.title);
      fd.append("author", b.author);
      fd.append("price", b.price);
      await fetch(`${API_BASE}/admin/padhipagam/books/${b.id}/update`, {
        method: "POST",
        headers: { Accept: "application/json", ...authHeaders() },
        body: fd,
      });
      fetchBooks();
    } catch {}
  };

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    (b.author || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">📚 நூல்கள் மேலாண்மை</h1>
          <p className="text-gray-500 text-sm mt-1">பதிப்பகம் — நூல்களை சேர்க்கவும், திருத்தவும் மற்றும் நிர்வகிக்கவும்.</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="தேட..."
            className="border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500 w-52"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button
            onClick={openCreate}
            className="bg-green-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-green-800 transition shadow"
          >
            + புதிய நூல்
          </button>
        </div>
      </div>

      {/* Books Table */}
      {loading ? (
        <div className="flex justify-center p-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">📚</p>
          <p>{books.length === 0 ? "இன்னும் நூல்கள் எதுவும் சேர்க்கப்படவில்லை." : "பொருந்தும் நூல்கள் இல்லை."}</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-5 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">நூல்</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">ஆசிரியர்</th>
                <th className="text-left px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">வகை</th>
                <th className="text-right px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">விலை</th>
                <th className="text-center px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">நிலை</th>
                <th className="text-center px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">சிறப்பு</th>
                <th className="text-center px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">செயல்கள்</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(b => (
                <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-14 rounded-lg overflow-hidden bg-green-50 flex-shrink-0 flex items-center justify-center border border-gray-100">
                        {(b.cover_image_url || b.cover_image) ? (
                          <img src={b.cover_image_url || b.cover_image} alt={b.title} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-lg">📚</span>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm leading-snug line-clamp-1">{b.title}</p>
                        {b.isbn && <p className="text-[10px] text-gray-400 mt-0.5">ISBN: {b.isbn}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-gray-600">{b.author}</td>
                  <td className="px-4 py-4">
                    {b.genre && (
                      <span className="bg-green-50 text-green-700 text-[10px] font-bold px-2.5 py-1 rounded-full border border-green-100">
                        {b.genre}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <span className="font-black text-green-700">₹{b.price}</span>
                    {b.mrp && b.mrp > b.price && (
                      <p className="text-[10px] text-gray-400 line-through">₹{b.mrp}</p>
                    )}
                  </td>
                  <td className="px-4 py-4 text-center">
                    <button
                      onClick={() => toggleActive(b)}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-colors ${
                        b.is_active
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                      }`}
                    >
                      {b.is_active ? "✓ செயலில்" : "முடக்கப்பட்டது"}
                    </button>
                  </td>
                  <td className="px-4 py-4 text-center">
                    {b.is_featured ? (
                      <span className="text-amber-500 font-bold text-xs">⭐ சிறப்பு</span>
                    ) : (
                      <span className="text-gray-300 text-xs">—</span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => openEdit(b)}
                        className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-bold hover:bg-green-100 transition"
                      >
                        திருத்து
                      </button>
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100 transition"
                      >
                        நீக்கு
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Modal ── */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-gray-100 bg-green-50 flex items-center justify-between sticky top-0 z-10">
                <h2 className="text-xl font-bold text-gray-800">
                  {editingId ? "நூலை திருத்து" : "புதிய நூல் சேர்க்க"}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {/* Title & Author */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">நூல் தலைப்பு *</label>
                    <input
                      required
                      placeholder="நூல் தலைப்பு"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.title}
                      onChange={e => setBook({ ...book, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">ஆசிரியர் *</label>
                    <input
                      required
                      placeholder="ஆசிரியர் பெயர்"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.author}
                      onChange={e => setBook({ ...book, author: e.target.value })}
                    />
                  </div>
                </div>

                {/* Price & MRP */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">விலை (₹) *</label>
                    <input
                      required
                      type="number"
                      min="1"
                      placeholder="விலை"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.price}
                      onChange={e => setBook({ ...book, price: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">MRP (₹)</label>
                    <input
                      type="number"
                      min="1"
                      placeholder="சந்தை விலை"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.mrp}
                      onChange={e => setBook({ ...book, mrp: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">இருப்பு (Stock)</label>
                    <input
                      type="number"
                      min="0"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.stock}
                      onChange={e => setBook({ ...book, stock: e.target.value })}
                    />
                  </div>
                </div>

                {/* Genre & Language */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">வகை</label>
                    <select
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.genre}
                      onChange={e => setBook({ ...book, genre: e.target.value })}
                    >
                      <option value="">வகை தேர்ந்தெடு...</option>
                      {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">மொழி</label>
                    <input
                      placeholder="Tamil"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.language}
                      onChange={e => setBook({ ...book, language: e.target.value })}
                    />
                  </div>
                </div>

                {/* ISBN, Pages, Publisher, Year */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">ISBN</label>
                    <input
                      placeholder="ISBN"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.isbn}
                      onChange={e => setBook({ ...book, isbn: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">பக்கங்கள்</label>
                    <input
                      type="number"
                      placeholder="பக்கங்கள்"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.pages}
                      onChange={e => setBook({ ...book, pages: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">வெளியீட்டாளர்</label>
                    <input
                      placeholder="வெளியீட்டாளர்"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.publisher}
                      onChange={e => setBook({ ...book, publisher: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">ஆண்டு</label>
                    <input
                      placeholder="2024"
                      className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      value={book.published_year}
                      onChange={e => setBook({ ...book, published_year: e.target.value })}
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">விவரம்</label>
                  <textarea
                    rows={4}
                    placeholder="நூல் பற்றிய சுருக்கமான விவரிப்பு..."
                    className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-500 outline-none text-sm resize-none"
                    value={book.description}
                    onChange={e => setBook({ ...book, description: e.target.value })}
                  />
                </div>

                {/* Cover Image */}
                <div className="border border-dashed border-gray-200 rounded-2xl p-5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-3">முன்னட்டை படம் (Cover Image)</label>
                  <input type="file" accept="image/*" onChange={handleCoverSelect} className="text-sm text-gray-600" />
                  <div className="flex gap-4 mt-3">
                    {coverPreview && (
                      <div className="relative">
                        <img src={coverPreview} alt="New cover" className="h-32 w-auto rounded-xl border border-green-200 shadow-sm object-cover" />
                        <span className="absolute -top-1.5 -right-1.5 bg-green-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">புதியது</span>
                      </div>
                    )}
                    {!coverPreview && existingCover && (
                      <img src={existingCover} alt="Current cover" className="h-32 w-auto rounded-xl border border-gray-200 shadow-sm object-cover" />
                    )}
                  </div>
                </div>

                {/* Toggles */}
                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div
                      onClick={() => setBook({ ...book, is_active: !book.is_active })}
                      className={`w-12 h-6 rounded-full transition-colors relative ${book.is_active ? "bg-green-600" : "bg-gray-300"}`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${book.is_active ? "left-6" : "left-0.5"}`} />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">செயலில் உள்ளது</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div
                      onClick={() => setBook({ ...book, is_featured: !book.is_featured })}
                      className={`w-12 h-6 rounded-full transition-colors relative ${book.is_featured ? "bg-amber-500" : "bg-gray-300"}`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${book.is_featured ? "left-6" : "left-0.5"}`} />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">⭐ சிறப்பு தேர்வு</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-green-700 text-white rounded-2xl font-bold hover:bg-green-800 transition disabled:opacity-60"
                >
                  {submitting ? "சேமிக்கிறது..." : editingId ? "மாற்றங்களை சேமி" : "+ நூலை சேர்"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
