import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { API_BASE, authHeaders, getAssetUrl } from "../utils/api";

const EMPTY_PUB = {
  book_name: "", author: "", introduction: "",
  published_by: "", received_by: "", location: "",
  date: "", time: "",
};

export default function ManagePublications() {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [pub, setPub] = useState({ ...EMPTY_PUB, video_links: [""] });

  // File selections (actual File objects, not base64)
  const [photoFiles, setPhotoFiles] = useState([]);
  const [videoFile, setVideoFile] = useState(null);
  const [photoPreviews, setPhotoPreviews] = useState([]);
  const [videoName, setVideoName] = useState("");

  // For edit: existing media from server
  const [existingPhotos, setExistingPhotos] = useState([]);
  const [existingVideo, setExistingVideo] = useState("");
  const [existingPoster, setExistingPoster] = useState("");

  /* ── fetch all ── */
  const fetchPublications = async () => {
    try {
      const res = await fetch(`${API_BASE}/publications`, {
        headers: { "Accept": "application/json" }
      });
      const data = await res.json();
      setPublications(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPublications(); }, []);

  // ... (keeping openCreate and openEdit from previous step)

  /* ── photo selection ── */
  const handlePhotoSelect = (e) => {
    const files = Array.from(e.target.files);
    setPhotoFiles(prev => [...prev, ...files]);
    files.forEach(file => {
      const url = URL.createObjectURL(file);
      setPhotoPreviews(prev => [...prev, url]);
    });
  };

  const removeNewPhoto = (idx) => {
    setPhotoFiles(prev => prev.filter((_, i) => i !== idx));
    setPhotoPreviews(prev => {
      URL.revokeObjectURL(prev[idx]);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const removeExistingPhoto = (idx) => {
    setExistingPhotos(prev => prev.filter((_, i) => i !== idx));
  };

  /* ── remove existing video ── */
  const removeExistingVideo = () => {
    setExistingVideo("");
  };

  /* ── video selection ── */
  const handleVideoSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setVideoFile(file);
    setVideoName(file.name);
  };

  /* ── YouTube Link Helpers ── */
  const updateLink = (idx, val) => {
    const newLinks = [...pub.video_links];
    newLinks[idx] = val;
    setPub({ ...pub, video_links: newLinks });
    // If typing, clear files
    if (val.trim()) {
      setVideoFile(null);
      setVideoName("");
    }
  };

  const addLinkField = () => {
    if (pub.video_links.length < 5) {
      setPub({ ...pub, video_links: [...pub.video_links, ""] });
    }
  };

  const removeLinkField = (idx) => {
    const newLinks = pub.video_links.filter((_, i) => i !== idx);
    setPub({ ...pub, video_links: newLinks.length ? newLinks : [""] });
  };

  /* ── open modal ── */
  const openCreate = () => {
    setEditingId(null);
    setPub({ ...EMPTY_PUB, video_links: [""] });
    setPhotoFiles([]); setVideoFile(null);
    setPhotoPreviews([]); setVideoName("");
    setExistingPhotos([]); setExistingVideo(""); setExistingPoster("");
    setIsModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);

    // Check if video is array of links or a single string (file path)
    const isLinkArray = Array.isArray(p.video) && p.video.length > 0 && p.video[0].startsWith('http');
    const isSingleLink = typeof p.video === 'string' && p.video.startsWith('http');

    let links = [""];
    if (isLinkArray) links = [...p.video];
    else if (isSingleLink) links = [p.video];

    setPub({
      book_name: p.book_name || "",
      author: p.author || "",
      introduction: p.introduction || "",
      published_by: p.published_by || "",
      received_by: p.received_by || "",
      location: p.location || "",
      date: p.date || "",
      time: p.time || "",
      video_links: links,
    });
    setPhotoFiles([]); setVideoFile(null);
    setPhotoPreviews([]); setVideoName("");
    setExistingPhotos(Array.isArray(p.photos) ? p.photos : []);

    // Existing video is only server file if it's NOT a link
    const hasServerFile = typeof p.video === 'string' && p.video && !p.video.startsWith('http');
    setExistingVideo(hasServerFile ? p.video : "");
    setExistingPoster(p.poster || "");
    setIsModalOpen(true);
  };

  // ... (helper functions handlePhotoSelect etc)

  /* ── submit ── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const fd = new FormData();

    // Text fields
    Object.entries(pub).forEach(([k, v]) => {
      if (k !== 'video_links' && v) fd.append(k, v);
    });

    // New photo files
    photoFiles.forEach(f => fd.append("photos[]", f));

    // YouTube Links: filter empty ones
    const activeLinks = pub.video_links.filter(l => l.trim() !== "");

    if (activeLinks.length > 0) {
      activeLinks.forEach(link => fd.append("video[]", link));
    } else if (videoFile) {
      fd.append("video", videoFile);
    }

    // Tell backend which existing photos to keep
    if (editingId) {
      fd.append("manage_existing", "1");
      existingPhotos.forEach(url => fd.append("existing_photos[]", url));
      if (activeLinks.length === 0 && !videoFile && !existingVideo) fd.append("remove_video", "1");
    }

    // ... (fetch call)

    const isEdit = editingId !== null;
    const url = isEdit
      ? `${API_BASE}/admin/publications/${editingId}/update`
      : `${API_BASE}/admin/publications`;

    // DEBUG — will print exactly what goes to backend
    console.log("📤 Submitting FormData:", {
      editingId,
      manage_existing: editingId ? "1" : null,
      existing_photos: existingPhotos,
      remove_video: editingId && !existingVideo && !videoFile ? "1" : null,
      new_photo_count: photoFiles.length,
      has_new_video: !!videoFile,
      url: isEdit ? `${API_BASE}/admin/publications/${editingId}/update` : `${API_BASE}/admin/publications`,
    });

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          ...authHeaders()
        },
        body: fd
      });

      if (res.ok) {
        setIsModalOpen(false);
        fetchPublications();
      } else {
        const errData = await res.json();
        console.error("Validation Errors:", errData);
        alert("பிழை: " + JSON.stringify(errData.errors || errData.message));
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("சேவையகத்தை அணுக முடியவில்லை.");
    } finally {
      setSubmitting(false);
    }
  };

  /* ── delete ── */
  const handleDelete = async (id) => {
    if (!window.confirm("இந்த வெளியீட்டை நீக்கலாமா?")) return;
    try {
      await fetch(`${API_BASE}/admin/publications/${id}`, {
        method: "DELETE",
        headers: { "Accept": "application/json", ...authHeaders() }
      });
      fetchPublications();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  /* ════════════════════ UI ════════════════════ */
  const posterSrc = existingPoster || (photoPreviews[0] ?? null);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">நூல் வெளியீடுகள் மேலாண்மை</h1>
          <p className="text-gray-500">இலக்கிய அமைப்பு சார்ந்த புத்தக வெளியீடுகளை இங்கே நிர்வகிக்கவும்.</p>
        </div>
        <button onClick={openCreate}
          className="bg-amber-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-amber-700 transition">
          + புதிய வெளியீடு
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex justify-center p-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700" />
        </div>
      ) : publications.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">📚</p>
          <p>இன்னும் வெளியீடுகள் எதுவும் சேர்க்கப்படவில்லை.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publications.map(p => (
            <div key={p.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group flex flex-col">
              <div className="h-44 bg-gray-100 relative overflow-hidden">
                {p.poster
                  ? <img src={getAssetUrl(p.poster)} alt={p.book_name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  : <div className="w-full h-full flex items-center justify-center text-5xl">📖</div>
                }
                {p.photos?.length > 0 && (
                  <span className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full">🖼 {p.photos.length}</span>
                )}
                {p.video && (
                  <span className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full">🎬 Video</span>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-bold text-gray-800 truncate text-base">{p.book_name}</h3>
                <p className="text-sm text-amber-700 font-medium">{p.author}</p>
                {p.location && <p className="text-xs text-gray-400 mt-0.5">📍 {p.location}</p>}
                <div className="mt-auto pt-3 text-xs text-gray-400">
                  {p.date} {p.time && `· ${p.time}`}
                </div>
              </div>
              <div className="border-t border-gray-100 flex">
                <button onClick={() => openEdit(p)}
                  className="flex-1 py-2.5 flex items-center justify-center gap-1.5 text-sm font-semibold text-amber-700 hover:bg-amber-50 transition">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  திருத்து
                </button>
                <div className="w-px bg-gray-100" />
                <button onClick={() => handleDelete(p.id)}
                  className="flex-1 py-2.5 flex items-center justify-center gap-1.5 text-sm font-semibold text-red-500 hover:bg-red-50 transition">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  நீக்கு
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ═══ Modal ═══ */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50" onClick={() => setIsModalOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-100 bg-amber-50 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">
                  {editingId ? "வெளியீட்டை திருத்து" : "புதிய வெளியீடு சேர்க்க"}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {/* Text fields */}
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="புத்தகப் பெயர் *"
                    className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none"
                    value={pub.book_name} onChange={e => setPub({ ...pub, book_name: e.target.value })} />
                  <input placeholder="ஆசிரியர்"
                    className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none"
                    value={pub.author} onChange={e => setPub({ ...pub, author: e.target.value })} />
                </div>
                <textarea placeholder="அறிமுகம்"
                  className="w-full p-3 rounded-lg border h-20 focus:ring-2 focus:ring-amber-500 outline-none resize-none"
                  value={pub.introduction} onChange={e => setPub({ ...pub, introduction: e.target.value })} />
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="வெளியிட்டவர்"
                    className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none"
                    value={pub.published_by} onChange={e => setPub({ ...pub, published_by: e.target.value })} />
                  <input placeholder="பெற்றுக்கொண்டவர்"
                    className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none"
                    value={pub.received_by} onChange={e => setPub({ ...pub, received_by: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="இடம்"
                    className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none"
                    value={pub.location} onChange={e => setPub({ ...pub, location: e.target.value })} />
                  <div className="flex gap-2">
                    <input required type="date" className="w-full p-3 rounded-lg border text-sm"
                      value={pub.date} onChange={e => setPub({ ...pub, date: e.target.value })} />
                    <input required type="time" className="w-full p-3 rounded-lg border text-sm"
                      value={pub.time} onChange={e => setPub({ ...pub, time: e.target.value })} />
                  </div>
                </div>

                {/* ── Photos ── */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">📸 படங்கள்</label>

                  {/* Existing photos (edit mode) */}
                  {existingPhotos.length > 0 && (
                    <div className="mb-2">
                      <p className="text-xs text-gray-400 mb-1">தற்போதுள்ள படங்கள் — நீக்க ✕ அழுத்தவும்</p>
                      <div className="flex flex-wrap gap-2">
                        {existingPhotos.map((url, i) => (
                          <div key={i} className="relative group w-20 h-20 rounded-xl overflow-hidden shadow-sm">
                            <img src={getAssetUrl(url)} className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => removeExistingPhoto(i)}
                              className="absolute inset-0 bg-red-600/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white font-bold"
                            >✕</button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* New photo previews */}
                  {photoPreviews.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {photoPreviews.map((url, i) => (
                        <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden border-2 border-amber-300">
                          <img src={url} className="w-full h-full object-cover" />
                          <button type="button" onClick={() => removeNewPhoto(i)}
                            className="absolute top-0.5 right-0.5 w-4 h-4 bg-red-500 text-white rounded-full text-xs flex items-center justify-center leading-none">✕</button>
                        </div>
                      ))}
                    </div>
                  )}

                  <label className="flex items-center gap-3 p-3 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition">
                    <span className="text-2xl">🖼️</span>
                    <span className="text-sm text-gray-500">படங்களைத் தேர்ந்தெடு (எத்தனை வேண்டுமானாலும்)</span>
                    <input type="file" multiple accept="image/*" className="hidden" onChange={handlePhotoSelect} />
                  </label>
                </div>

                {/* ── Video / YouTube Links ── */}
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-2">🎬 YouTube இணைப்புகள் (அதிகபட்சம் 5)</label>

                  <div className="space-y-3 mb-4">
                    {pub.video_links.map((link, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          placeholder={`YouTube Link ${idx + 1}`}
                          className="flex-1 p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none text-sm"
                          value={link}
                          onChange={e => updateLink(idx, e.target.value)}
                        />
                        {pub.video_links.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeLinkField(idx)}
                            className="w-10 h-10 flex items-center justify-center bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition"
                          >✕</button>
                        )}
                      </div>
                    ))}

                    {pub.video_links.length < 5 && (
                      <button
                        type="button"
                        onClick={addLinkField}
                        className="text-xs font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
                      >
                        + மற்றுமொரு இணைப்புச் சேர்
                      </button>
                    )}
                  </div>

                  {/* Show File Upload only if no links are provided */}
                  {pub.video_links.every(l => !l.trim()) && (
                    <div className="pt-2 border-t border-gray-100">
                      <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-tight">அல்லது வீடியோ கோப்பாக ஏற்று</label>

                      {/* Existing server video */}
                      {existingVideo && !videoFile && (
                        <div className="flex items-center gap-2 mb-2 p-2 bg-green-50 rounded-lg border border-green-200">
                          <span className="text-2xl">🎬</span>
                          <span className="text-green-700 text-sm font-medium flex-1">இணைக்கப்பட்ட வீடியோ ✓</span>
                          <button
                            type="button"
                            onClick={removeExistingVideo}
                            className="text-red-500 hover:text-red-700 text-sm font-bold px-2 py-1 rounded hover:bg-red-50 transition"
                          >
                            ✕ நீக்கு
                          </button>
                        </div>
                      )}

                      {/* Newly selected video */}
                      {videoName && (
                        <div className="flex items-center gap-2 mb-2 p-2 bg-amber-50 rounded-lg border border-amber-200">
                          <span className="text-2xl">🎬</span>
                          <span className="text-amber-700 text-sm font-medium flex-1 truncate">{videoName}</span>
                          <button
                            type="button"
                            onClick={() => { setVideoFile(null); setVideoName(""); }}
                            className="text-red-500 hover:text-red-700 text-sm font-bold px-2 py-1 rounded hover:bg-red-50 transition"
                          >
                            ✕ நீக்கு
                          </button>
                        </div>
                      )}

                      {!existingVideo && (
                        <label className="flex items-center gap-3 p-3 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition text-gray-400 hover:text-gray-600">
                          <span className="text-2xl">🎬</span>
                          <span className="text-sm">வீடியோவைத் தேர்ந்தெடு</span>
                          <input type="file" accept="video/*" className="hidden" onChange={handleVideoSelect} />
                        </label>
                      )}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-3 bg-gray-100 rounded-lg font-bold hover:bg-gray-200 transition">
                    ரத்து
                  </button>
                  <button type="submit" disabled={submitting}
                    className="flex-1 py-3 bg-amber-600 text-white rounded-lg font-bold hover:bg-amber-700 transition disabled:opacity-60 flex items-center justify-center gap-2">
                    {submitting && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                    {submitting ? "சேமிக்கிறது..." : (editingId ? "மாற்றங்களை சேமி" : "சேமி")}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
