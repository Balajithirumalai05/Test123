import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { API_BASE, authHeaders, getAssetUrl } from "../utils/api";

const EMPTY_AWARD = {
  year: "", title: "", recipient: "", category: "",
  description: "", presented_by: "", location: "", date: ""
};

export default function ManageIlakkiyaAwards() {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // Need video_links array similar to publications
  const [award, setAward] = useState({ ...EMPTY_AWARD, video_links: [""] });

  const [photoFiles, setPhotoFiles] = useState([]);
  const [imageFile, setImageFile] = useState(null); // Used for main image
  const [photoPreviews, setPhotoPreviews] = useState([]);
  const [imagePreview, setImagePreview] = useState("");

  const [existingPhotos, setExistingPhotos] = useState([]);
  const [existingImage, setExistingImage] = useState("");

  const fetchAwards = async () => {
    try {
      const res = await fetch(`${API_BASE}/ilakkiya-awards`, {
        headers: { "Accept": "application/json" }
      });
      const data = await res.json();
      setAwards(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAwards(); }, []);

  const handlePhotoSelect = (e) => {
    const files = Array.from(e.target.files);
    setPhotoFiles(prev => [...prev, ...files]);
    files.forEach(f => setPhotoPreviews(prev => [...prev, URL.createObjectURL(f)]));
  };

  const removeNewPhoto = (idx) => {
    setPhotoFiles(prev => prev.filter((_, i) => i !== idx));
    setPhotoPreviews(prev => prev.filter((_, i) => i !== idx));
  };

  const removeExistingPhoto = (idx) => {
    setExistingPhotos(prev => prev.filter((_, i) => i !== idx));
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const updateLink = (idx, val) => {
    const newLinks = [...award.video_links];
    newLinks[idx] = val;
    setAward({ ...award, video_links: newLinks });
  };

  const addLinkField = () => {
    if (award.video_links.length < 5) setAward({ ...award, video_links: [...award.video_links, ""] });
  };

  const removeLinkField = (idx) => {
    const newLinks = award.video_links.filter((_, i) => i !== idx);
    setAward({ ...award, video_links: newLinks.length ? newLinks : [""] });
  };

  const openCreate = () => {
    setEditingId(null);
    setAward({ ...EMPTY_AWARD, video_links: [""] });
    setPhotoFiles([]); setImageFile(null);
    setPhotoPreviews([]); setImagePreview("");
    setExistingPhotos([]); setExistingImage("");
    setIsModalOpen(true);
  };

  const openEdit = (a) => {
    setEditingId(a.id);
    const isLinkArray = Array.isArray(a.video) && a.video.length > 0 && a.video[0].startsWith('http');
    const isSingleLink = typeof a.video === 'string' && a.video.startsWith('http');
    let links = [""];
    if (isLinkArray) links = [...a.video];
    else if (isSingleLink) links = [a.video];

    setAward({
      year: a.year || "",
      title: a.title || "",
      recipient: a.recipient || "",
      category: a.category || "",
      description: a.description || "",
      presented_by: a.presented_by || "",
      location: a.location || "",
      date: a.date || "",
      video_links: links,
    });
    setPhotoFiles([]); setImageFile(null);
    setPhotoPreviews([]); setImagePreview("");
    setExistingPhotos(Array.isArray(a.photos) ? a.photos : []);
    setExistingImage(a.image || "");
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData();

    Object.entries(award).forEach(([k, v]) => {
      if (k !== 'video_links' && v) fd.append(k, v);
    });

    photoFiles.forEach(f => fd.append("photos[]", f));
    if (imageFile) fd.append("image", imageFile);

    const activeLinks = award.video_links.filter(l => l.trim() !== "");
    activeLinks.forEach(link => fd.append("video[]", link));

    if (editingId) {
      fd.append("manage_existing", "1");
      existingPhotos.forEach(url => fd.append("existing_photos[]", url));
      if (activeLinks.length === 0) fd.append("remove_video", "1");
    }

    const url = editingId ? `${API_BASE}/admin/ilakkiya-awards/${editingId}/update` : `${API_BASE}/admin/ilakkiya-awards`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Accept": "application/json", ...authHeaders() },
        body: fd
      });
      if (res.ok) {
        setIsModalOpen(false);
        fetchAwards();
      } else {
        const errData = await res.json();
        alert("பிழை: " + JSON.stringify(errData.errors || errData.message));
      }
    } catch (err) {
      alert("சேவையகத்தை அணுக முடியவில்லை.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("இந்த விருதை நீக்கலாமா?")) return;
    try {
      await fetch(`${API_BASE}/admin/ilakkiya-awards/${id}`, {
        method: "DELETE",
        headers: { "Accept": "application/json", ...authHeaders() }
      });
      fetchAwards();
    } catch (err) {}
  };

  const titleSrc = existingImage || imagePreview || (photoPreviews[0] ?? null);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">விருதுகள் மேலாண்மை</h1>
          <p className="text-gray-500">இலக்கிய விருதுகள் மற்றும் அங்கீகாரங்களை இங்கே நிர்வகிக்கவும்.</p>
        </div>
        <button onClick={openCreate} className="bg-amber-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-amber-700 transition">
          + புதிய விருது
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center p-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700" />
        </div>
      ) : awards.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">🏆</p>
          <p>இன்னும் விருதுகள் எதுவும் சேர்க்கப்படவில்லை.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {awards.map(a => (
            <div key={a.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
              <div className="h-44 bg-gray-100 relative overflow-hidden flex items-center justify-center">
                {a.image ? (
                  <img src={getAssetUrl(a.image)} alt={a.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-5xl">🏆</div>
                )}
              </div>
              <div className="p-4 flex-1">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold text-amber-600 uppercase">{a.year}</span>
                  <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{a.category}</span>
                </div>
                <h3 className="font-bold text-gray-800 text-lg">{a.recipient}</h3>
                <p className="text-sm text-gray-500">{a.title}</p>
              </div>
              <div className="border-t border-gray-100 flex">
                <button onClick={() => openEdit(a)} className="flex-1 py-2.5 text-sm font-semibold text-amber-700 hover:bg-amber-50 transition">திருத்து</button>
                <div className="w-px bg-gray-100" />
                <button onClick={() => handleDelete(a.id)} className="flex-1 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50 transition">நீக்கு</button>
              </div>
            </div>
          ))}
        </div>
      )}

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
                <h2 className="text-xl font-bold text-gray-800">{editingId ? "விருதை திருத்து" : "புதிய விருது சேர்க்க"}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="ஆண்டு (உதா: 2024)*" className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none" value={award.year} onChange={e => setAward({ ...award, year: e.target.value })} />
                  <input required placeholder="விருது பெற்றவர் *" className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none" value={award.recipient} onChange={e => setAward({ ...award, recipient: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="விருதின் பெயர் (உதா: சிறந்த கவிஞர்)*" className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none" value={award.title} onChange={e => setAward({ ...award, title: e.target.value })} />
                  <input required placeholder="வகை (உதா: நவீன கவிதை)*" className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none" value={award.category} onChange={e => setAward({ ...award, category: e.target.value })} />
                </div>
                <textarea placeholder="விருது பற்றிய சிறுகுறிப்பு" className="w-full p-3 rounded-lg border h-20 focus:ring-2 focus:ring-amber-500 outline-none resize-none" value={award.description} onChange={e => setAward({ ...award, description: e.target.value })} />
                
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="வழங்கியவர்" className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none" value={award.presented_by} onChange={e => setAward({ ...award, presented_by: e.target.value })} />
                  <input placeholder="இடம்" className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none" value={award.location} onChange={e => setAward({ ...award, location: e.target.value })} />
                </div>
                <input type="date" className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-amber-500 outline-none" value={award.date} onChange={e => setAward({ ...award, date: e.target.value })} />

                <div className="border border-dashed border-gray-300 p-4 rounded-xl space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">முதன்மை படம் (Image)</label>
                        <input type="file" accept="image/*" onChange={handleImageSelect} className="text-sm" />
                    </div>
                    {imagePreview && <img src={imagePreview} className="h-20 w-auto rounded border" />}
                    {!imagePreview && existingImage && <img src={getAssetUrl(existingImage)} className="h-20 w-auto rounded border" />}
                    
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">கூடுதல் புகைப்படங்கள் (Gallery)</label>
                        <input type="file" accept="image/*" multiple onChange={handlePhotoSelect} className="text-sm" />
                        <div className="flex gap-2flex-wrap mt-2">
                        {existingPhotos.map((url, idx) => (
                            <div key={"e"+idx} className="relative group">
                            <img src={getAssetUrl(url)} className="h-16 w-16 object-cover rounded opacity-50" />
                            <button type="button" onClick={() => removeExistingPhoto(idx)} className="absolute inset-0 m-auto w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">✕</button>
                            </div>
                        ))}
                        {photoPreviews.map((url, idx) => (
                            <div key={"n"+idx} className="relative group">
                            <img src={url} className="h-16 w-16 object-cover rounded" />
                            <button type="button" onClick={() => removeNewPhoto(idx)} className="absolute inset-0 m-auto w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">✕</button>
                            </div>
                        ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">யூடியூப் இணைப்புகள் (YouTube Links)</label>
                        {award.video_links.map((link, idx) => (
                        <div key={idx} className="flex gap-2 mb-2">
                            <input
                            type="url"
                            placeholder="https://youtube.com/..."
                            value={link}
                            onChange={(e) => updateLink(idx, e.target.value)}
                            className="flex-1 p-2 rounded border focus:ring-2 focus:ring-amber-500 outline-none"
                            />
                            {award.video_links.length > 1 && (
                            <button type="button" onClick={() => removeLinkField(idx)} className="px-3 bg-gray-100 hover:bg-red-100 hover:text-red-600 rounded border">✕</button>
                            )}
                        </div>
                        ))}
                        {award.video_links.length < 5 && (
                        <button type="button" onClick={addLinkField} className="text-sm text-blue-600 font-medium mt-1">+ Add Link</button>
                        )}
                    </div>
                </div>

                <button disabled={submitting} type="submit" className="w-full py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition disabled:opacity-50">
                  {submitting ? "சேமிக்கிறது..." : (editingId ? "மாற்றங்களை சேமி" : "விருதைச் சேர்")}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
