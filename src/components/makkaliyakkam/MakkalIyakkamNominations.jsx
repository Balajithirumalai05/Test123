import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Upload, FileText, CheckCircle, Shield, Award, UserPlus, Users } from "lucide-react";
import { API_BASE, getAssetUrl } from "../../utils/api";

const DIVISIONS = [
  { id: "arakattalai", name: "தொண்டு அறக்கட்டளை", icon: "🏛️", desc: "சமூக சேவையாளர்கள், கல்வி உதவி செய்பவர்கள்" },
  { id: "ilakkiya", name: "இலக்கிய அமைப்பு", icon: "📚", desc: "கவிஞர்கள், எழுத்தாளர்கள், கட்டுரையாளர்கள்" },
  { id: "padhipagam", name: "பதிப்பகம்", icon: "📖", desc: "நூல் எழுத்தாளர்கள், வெளியீட்டாளர்கள்" },
  { id: "maadha_ithal", name: "மாத இதழ்", icon: "📰", desc: "கட்டுரை எழுத்தாளர்கள், சமூக சிந்தனையாளர்கள்" },
  { id: "kalai", name: "கலை மற்றும் கலாச்சாரம்", icon: "🎨", desc: "ஓவியர்கள், நாடக/நாட்டுப்புற கலைஞர்கள்" }
];

export default function MakkalIyakkamNominations() {
  const [achievers, setAchievers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState("self"); // 'self' or 'other'
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", phone: "", email: "", division: "", field: "",
    achievement: "", nominated_by: "", consent: false
  });
  const [photo, setPhoto] = useState(null);
  const [docFile, setDocFile] = useState(null);

  useEffect(() => {
    fetchAchievers();
  }, []);

  const fetchAchievers = async () => {
    try {
      const res = await fetch(`${API_BASE}/ilakkiya-nominations`);
      const data = await res.json();
      setAchievers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e, type) => {
    if (e.target.files && e.target.files[0]) {
      if (type === 'photo') setPhoto(e.target.files[0]);
      if (type === 'document') setDocFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.consent) {
      alert("தகவல்கள் உண்மையானவை என ஒப்புதல் அளிக்க வேண்டும்.");
      return;
    }
    
    setSubmitting(true);
    const fd = new FormData();
    Object.keys(form).forEach(k => {
      if (k !== 'consent') fd.append(k, form[k]);
    });
    fd.append('self_nomination', formMode === 'self' ? 1 : 0);
    if (photo) fd.append('photo', photo);
    if (docFile) fd.append('document', docFile);

    try {
      const res = await fetch(`${API_BASE}/ilakkiya-nominations`, {
        method: "POST",
        body: fd
      });
      if (res.ok) {
        setSubmitted(true);
        setForm({ name: "", phone: "", email: "", division: "", field: "", achievement: "", nominated_by: "", consent: false });
        setPhoto(null); setDocFile(null);
      } else {
        const err = await res.json();
        alert("பிழை: " + (err.message || "சமர்ப்பிக்க முடியவில்லை"));
      }
    } catch (err) {
      alert("சேவையகத்தை அணுக முடியவில்லை.");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredAchievers = achievers.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.field.toLowerCase().includes(search.toLowerCase());
    const matchTab = activeTab === "all" || a.division === activeTab;
    return matchSearch && matchTab;
  });

  return (
    <div className="min-h-screen bg-[#fafaf9] pt-24 pb-20 font-sans">
      
      {/* Nominations Page Hero Banner */}
      <div className="relative bg-slate-950 text-white overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-600/8 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-amber-500/10 border border-amber-400/20 mb-8 backdrop-blur-md"
          >
            <Award className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-bold tracking-[0.2em] text-amber-300 uppercase">விருதுகள் 2026</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight tracking-tight"
          >
            தமிழ் அந்தாதி{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">
              சாதனையாளர்கள் மையம்
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-10 font-medium"
          >
            தமிழ் அந்தாதியின் பல்வேறு பிரிவுகளில் சிறந்து விளங்கும் ஆளுமைகளை அடையாளப்படுத்தி, அவர்களை விருதிற்காகப் பரிந்துரைக்கும் ஒருங்கிணைந்த தளம்.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-start gap-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 max-w-2xl text-left shadow-2xl"
          >
            <Shield className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-slate-300 text-sm leading-relaxed">
              இப்பக்கத்தில் இடம்பெறும் நபர்கள் பரிந்துரைக்கப்பட்ட மற்றும் பரிசீலனையில் உள்ளவர்கள். இறுதி விருது அறிவிப்பு{" "}
              <span className="font-bold text-amber-400">15 ஆகஸ்ட் 2026</span> அன்று வெளியிடப்படும்.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 -mt-12 relative z-20 mb-20">
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <motion.button 
            whileHover={{ scale: 1.02, y: -4 }} whileTap={{ scale: 0.98 }}
            onClick={() => { 
              setFormMode('self'); 
              setShowForm(true); 
              setTimeout(() => {
                const el = document.getElementById('form-section');
                if(el) el.scrollIntoView({behavior:'smooth', block: 'start'});
              }, 300); 
            }}
            className="bg-white p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 flex items-center justify-center gap-6 group hover:border-amber-200 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-all duration-300 shadow-inner group-hover:shadow-amber-600/30">
              <UserPlus className="w-8 h-8" />
            </div>
            <div className="text-left">
              <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-1">உங்களை பரிந்துரைக்க</h3>
              <p className="text-sm text-slate-500 font-medium">உங்கள் சாதனைகளை இங்கே பதிவு செய்க</p>
            </div>
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.02, y: -4 }} whileTap={{ scale: 0.98 }}
            onClick={() => { 
              setFormMode('other'); 
              setShowForm(true); 
              setTimeout(() => {
                const el = document.getElementById('form-section');
                if(el) el.scrollIntoView({behavior:'smooth', block: 'start'});
              }, 300); 
            }}
            className="bg-white p-6 md:p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-slate-100 flex items-center justify-center gap-6 group hover:border-teal-200 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 shadow-inner group-hover:shadow-teal-600/30">
              <Users className="w-8 h-8" />
            </div>
            <div className="text-left">
              <h3 className="text-xl md:text-2xl font-black text-slate-800 mb-1">மற்றவரை பரிந்துரைக்க</h3>
              <p className="text-sm text-slate-500 font-medium">தகுதியான நபர்களை முன்மொழிக</p>
            </div>
          </motion.button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 mb-24">
        <h2 className="text-3xl md:text-4xl font-black text-center text-slate-900 mb-14 tracking-tight">தமிழ் அந்தாதி பிரிவுகள்</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIVISIONS.map((div, i) => (
            <motion.div key={div.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
              <div className="text-5xl mb-6 bg-slate-50 w-20 h-20 flex items-center justify-center rounded-2xl group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">{div.icon}</div>
              <h3 className="text-2xl font-black text-slate-800 mb-3">{div.name}</h3>
              <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-8 flex-1 font-medium">{div.desc}</p>
              <button 
                onClick={() => { 
                  setForm(prev => ({...prev, division: div.name})); 
                  setShowForm(true); 
                  setTimeout(() => {
                    const el = document.getElementById('form-section');
                    if(el) el.scrollIntoView({behavior:'smooth', block: 'start'});
                  }, 300); 
                }}
                className="w-full py-3.5 bg-slate-50 text-slate-700 font-bold rounded-xl border border-slate-200 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors text-sm uppercase tracking-wider"
              >
                இந்தப் பிரிவில் பரிந்துரைக்க
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Form Section */}
      <AnimatePresence>
        {showForm && (
          <motion.div id="form-section" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="max-w-4xl mx-auto px-4 md:px-8 mb-24 overflow-hidden">
            <div className="bg-white rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-100 p-8 md:p-14 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-amber-100 to-transparent opacity-50 rounded-bl-full" />
              
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 mb-2">
                    {formMode === 'self' ? 'உங்களை பரிந்துரைக்க' : 'மற்றவரை பரிந்துரைக்க'}
                  </h2>
                  <p className="text-slate-500">சரியான விவரங்களை நிரப்பவும்</p>
                </div>
                <button onClick={() => setShowForm(false)} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors">✕</button>
              </div>

              {submitted ? (
                <div className="text-center py-12">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">பரிந்துரை பெறப்பட்டது!</h3>
                  <p className="text-slate-600 mb-8">உங்கள் பரிந்துரை வெற்றிகரமாக பதிவு செய்யப்பட்டது. எங்கள் குழு விரைவில் பரிசீலிக்கும்.</p>
                  <button onClick={() => {setSubmitted(false); setShowForm(false);}} className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition">
                    முடிக்க
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">பரிந்துரைக்கப்படும் நபர் பெயர் <span className="text-amber-500">*</span></label>
                      <input required type="text" className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-500/10 transition-all font-medium text-slate-800" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">தொடர்பு எண் <span className="text-amber-500">*</span></label>
                      <input required type="tel" className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-500/10 transition-all font-medium text-slate-800" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">மின்னஞ்சல்</label>
                      <input type="email" className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-500/10 transition-all font-medium text-slate-800" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
                    </div>
                    {formMode === 'other' && (
                      <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                        <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">முன்மொழிபவர் பெயர்</label>
                        <input type="text" className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-500/10 transition-all font-medium text-slate-800" value={form.nominated_by} onChange={e => setForm({...form, nominated_by: e.target.value})} />
                      </motion.div>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">பிரிவு <span className="text-amber-500">*</span></label>
                      <select required className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-500/10 transition-all font-medium text-slate-800 appearance-none" value={form.division} onChange={e => setForm({...form, division: e.target.value})}>
                        <option value="">பிரிவைத் தேர்ந்தெடுக்கவும்</option>
                        {DIVISIONS.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">துறை <span className="text-amber-500">*</span></label>
                      <input required type="text" placeholder="உதா: கவிஞர், சமூக சேவகர்" className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-500/10 transition-all font-medium text-slate-800" value={form.field} onChange={e => setForm({...form, field: e.target.value})} />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-2">சாதனை விவரம் <span className="text-amber-500">*</span></label>
                    <textarea required rows={4} className="w-full bg-slate-50/50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-amber-400 focus:ring-4 focus:ring-amber-500/10 transition-all font-medium text-slate-800 resize-none" value={form.achievement} onChange={e => setForm({...form, achievement: e.target.value})} placeholder="சாதனைகளை சுருக்கமாக விவரிக்கவும்..." />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="border border-dashed border-slate-300 rounded-xl p-4 bg-slate-50 text-center relative hover:bg-slate-100 transition">
                      <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'photo')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                      <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm font-bold text-slate-700">புகைப்படம் பதிவேற்றம்</p>
                      <p className="text-xs text-slate-500 mt-1">{photo ? photo.name : "படம் தேர்ந்தெடுக்கவும்"}</p>
                    </div>
                    <div className="border border-dashed border-slate-300 rounded-xl p-4 bg-slate-50 text-center relative hover:bg-slate-100 transition">
                      <input type="file" onChange={(e) => handleFileChange(e, 'document')} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                      <FileText className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm font-bold text-slate-700">ஆதார ஆவணங்கள்</p>
                      <p className="text-xs text-slate-500 mt-1">{docFile ? docFile.name : "PDF / DOC இணைக்கவும் (விருப்பப்பட்டால்)"}</p>
                    </div>
                  </div>

                  <div className="bg-amber-50 p-4 rounded-xl flex gap-4 items-start border border-amber-200/50">
                    <input type="checkbox" id="consent" required checked={form.consent} onChange={e => setForm({...form, consent: e.target.checked})} className="mt-1 w-5 h-5 accent-amber-600 rounded cursor-pointer" />
                    <label htmlFor="consent" className="text-sm text-slate-700 leading-relaxed cursor-pointer font-medium">
                      நான் வழங்கும் தகவல்கள் அனைத்தும் உண்மையானவை. இந்த விவரங்களை தமிழ் அந்தாதி தளத்தில் வெளியிட நான் அனுமதி அளிக்கிறேன்.
                    </label>
                  </div>

                  <button type="submit" disabled={submitting} className="w-full py-4 bg-amber-600 hover:bg-slate-900 text-white font-black rounded-xl transition-all shadow-lg shadow-amber-600/20 hover:shadow-slate-900/20 disabled:opacity-70 disabled:cursor-not-allowed">
                    {submitting ? "சமர்ப்பிக்கப்படுகிறது..." : "பரிந்துரையை சமர்ப்பிக்க"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievers List */}
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-black text-slate-900 mb-8 text-center">சாதனையாளர்கள் பட்டியல்</h2>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="பெயர் மூலம் தேட..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            <button onClick={() => setActiveTab('all')} className={`px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap transition-colors ${activeTab === 'all' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>
              அனைத்தும்
            </button>
            {DIVISIONS.map(d => (
              <button key={d.id} onClick={() => setActiveTab(d.name)} className={`px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap transition-colors ${activeTab === d.name ? 'bg-amber-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>
                {d.name}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-600"></div></div>
        ) : filteredAchievers.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[32px] border border-slate-100">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-slate-500 text-lg">பரிந்துரைகள் எதுவும் கிடைக்கவில்லை.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredAchievers.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 relative group">
                <div className="h-2 w-full bg-gradient-to-r from-amber-400 to-orange-400 absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="p-8 flex flex-col items-center text-center">
                  <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-xl mb-5 bg-slate-50 relative">
                    {a.photo ? (
                      <img src={getAssetUrl(a.photo)} alt={a.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-4xl">👤</div>
                    )}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 mb-1">{a.name}</h3>
                  <p className="text-amber-600 font-bold text-sm mb-3">{a.field}</p>
                  <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-5 bg-slate-50 px-4 py-1.5 rounded-full">{a.division}</p>
                  
                  <div className="w-full bg-slate-50/50 rounded-2xl p-4 text-left border border-slate-100">
                    <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">{a.achievement}</p>
                  </div>
                  
                  <div className="mt-5 pt-5 border-t border-slate-100 w-full flex justify-between items-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">நிலை</span>
                    <span className={`text-[11px] font-black uppercase tracking-wider px-3 py-1.5 rounded-lg ${
                      a.status === 'winner' ? 'bg-green-100 text-green-700' :
                      a.status === 'shortlisted' ? 'bg-amber-100 text-amber-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {a.status === 'winner' ? 'வெற்றியாளர்' : a.status === 'shortlisted' ? 'தேர்வு பட்டியல்' : 'பரிசீலனையில்'}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Procedure Timeline */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 mt-32 mb-20">
        <div className="text-center mb-16">
          <span className="text-amber-500 font-bold tracking-widest uppercase text-xs">பயணம்</span>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-2">தேர்வு நடைமுறை</h2>
        </div>
        
        <div className="bg-white rounded-[3rem] p-8 md:p-16 border border-slate-100 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl" />
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-6 md:before:ml-[50%] before:-translate-x-px before:h-full before:w-1 before:bg-gradient-to-b before:from-amber-200 before:via-amber-400 before:to-orange-500 z-10">
            {[
              { title: "பரிந்துரைகள் பெறப்படும்", desc: "பல்வேறு துறைகளில் இருந்து பரிந்துரைகள் வரவேற்கப்படுகின்றன." },
              { title: "பிரிவுகளின் அடிப்படையில் பிரித்தல்", desc: "பரிந்துரைகள் தகுந்த பிரிவுகளின் கீழ் வகைப்படுத்தப்படும்." },
              { title: "குழு மூலம் பரிசீலனை", desc: "சிறப்பு தேர்வுக்குழு ஒவ்வொரு நபரையும் ஆராயும்." },
              { title: "இடைக்கால பட்டியல்", desc: "தகுதியான நபர்கள் தேர்வு பட்டியலில் இணைக்கப்படுவார்கள்." },
              { title: "விருது வழங்குதல்", desc: "15 ஆகஸ்ட் 2026 அன்று இறுதி தேர்வு முடிவுகள் அறிவிக்கப்பட்டு விருதுகள் வழங்கப்படும்." }
            ].map((step, idx) => (
              <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-xl shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:scale-110 transition-transform">
                  <span className="text-base font-black">{idx + 1}</span>
                </div>
                <div className="w-[calc(100%-5rem)] md:w-[calc(50%-3rem)] bg-white p-6 rounded-[2rem] border border-slate-100 shadow-lg shadow-slate-200/40 hover:shadow-xl hover:border-amber-200 transition-all duration-300 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50/50 rounded-bl-full -z-10 transition-all group-hover:bg-amber-100/50" />
                  <h4 className="font-black text-slate-800 text-lg mb-2">{step.title}</h4>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="text-center mt-20 px-4">
        <p className="text-slate-400 font-medium italic">"தமிழ் மொழி, இலக்கியம், கலை, கலாச்சாரம் மற்றும் மனிதநேயத்தை உயர்த்தும் நோக்கில் செயல்படும் தமிழ் அந்தாதி."</p>
      </div>
    </div>
  );
}
