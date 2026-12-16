import { useState, useEffect } from "react";
import { API_BASE, authHeaders, getAssetUrl } from "../utils/api";
import { Search, Filter, Trash2, Eye, ExternalLink, Download } from "lucide-react";

export default function ManageIlakkiyaNominations() {
  const [nominations, setNominations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDivision, setFilterDivision] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [search, setSearch] = useState("");
  
  const [viewItem, setViewItem] = useState(null);

  const fetchNominations = async () => {
    setLoading(true);
    try {
      let url = `${API_BASE}/admin/ilakkiya-nominations?`;
      if (filterDivision) url += `division=${filterDivision}&`;
      if (filterStatus) url += `status=${filterStatus}&`;
      
      const res = await fetch(url, { headers: authHeaders() });
      const data = await res.json();
      setNominations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNominations();
  }, [filterDivision, filterStatus]);

  const handleUpdate = async (id, data) => {
    try {
      const res = await fetch(`${API_BASE}/admin/ilakkiya-nominations/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        if (viewItem && viewItem.id === id) {
          setViewItem({ ...viewItem, ...data });
        }
        fetchNominations();
      }
    } catch (err) {
      alert("Failed to update");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("இந்த பதிவை நீக்கலாமா?")) return;
    try {
      await fetch(`${API_BASE}/admin/ilakkiya-nominations/${id}`, {
        method: 'DELETE',
        headers: authHeaders()
      });
      setViewItem(null);
      fetchNominations();
    } catch (err) {}
  };

  const filtered = nominations.filter(n => 
    n.name.toLowerCase().includes(search.toLowerCase()) || 
    n.field.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">சாதனையாளர்கள் பதிவு</h1>
          <p className="text-slate-500">பரிந்துரைகளை நிர்வகிக்க</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="பெயர் தேடுக..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
          />
        </div>
        <select value={filterDivision} onChange={e => setFilterDivision(e.target.value)} className="border rounded-lg px-4 py-2 bg-slate-50 outline-none focus:ring-2 focus:ring-amber-500">
          <option value="">அனைத்து பிரிவுகள்</option>
          <option value="தொண்டு அறக்கட்டளை">அறக்கட்டளை</option>
          <option value="இலக்கிய அமைப்பு">இலக்கியம்</option>
          <option value="பதிப்பகம்">பதிப்பகம்</option>
          <option value="மாத இதழ்">மாத இதழ்</option>
          <option value="கலை மற்றும் கலாச்சாரம்">கலை/கலாச்சாரம்</option>
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="border rounded-lg px-4 py-2 bg-slate-50 outline-none focus:ring-2 focus:ring-amber-500">
          <option value="">அனைத்து நிலைகள்</option>
          <option value="pending">புதிய பதிவு (Pending)</option>
          <option value="review">பரிசீலனையில் (Review)</option>
          <option value="shortlisted">தேர்வு பட்டியல்</option>
          <option value="winner">வெற்றியாளர்</option>
          <option value="rejected">நிராகரிக்கப்பட்டது</option>
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center p-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-600"></div></div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="p-4 font-bold">பெயர்</th>
                  <th className="p-4 font-bold">பிரிவு & துறை</th>
                  <th className="p-4 font-bold">வகை</th>
                  <th className="p-4 font-bold">நிலை</th>
                  <th className="p-4 font-bold text-center">செயல்</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(n => (
                  <tr key={n.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                          {n.photo ? <img src={getAssetUrl(n.photo)} className="w-full h-full object-cover"/> : <span className="flex items-center justify-center w-full h-full text-lg">👤</span>}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{n.name}</p>
                          <p className="text-xs text-slate-500">{n.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-sm font-semibold text-slate-800">{n.division}</p>
                      <p className="text-xs text-slate-500">{n.field}</p>
                    </td>
                    <td className="p-4">
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${n.self_nomination ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {n.self_nomination ? 'தன்னைத் தானே' : 'பரிந்துரைப்பு'}
                      </span>
                    </td>
                    <td className="p-4">
                      <select 
                        value={n.status} 
                        onChange={(e) => handleUpdate(n.id, { status: e.target.value })}
                        className={`text-xs font-bold px-2 py-1.5 rounded-lg border outline-none cursor-pointer ${
                          n.status === 'winner' ? 'bg-green-50 border-green-200 text-green-700' :
                          n.status === 'shortlisted' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                          n.status === 'rejected' ? 'bg-red-50 border-red-200 text-red-700' :
                          'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        <option value="pending">புதிய பதிவு</option>
                        <option value="review">பரிசீலனையில்</option>
                        <option value="shortlisted">தேர்வு பட்டியல்</option>
                        <option value="winner">வெற்றியாளர்</option>
                        <option value="rejected">நிராகரிக்கப்பட்டது</option>
                      </select>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => setViewItem(n)} className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition" title="பார்வையிட">
                          <Eye className="w-5 h-5" />
                        </button>
                        <button onClick={() => handleDelete(n.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" title="நீக்க">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-500">பரிந்துரைகள் இல்லை.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-bold text-slate-800">விவரங்கள்</h2>
              <button onClick={() => setViewItem(null)} className="text-slate-400 hover:text-slate-600 text-xl">✕</button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-24 h-24 rounded-2xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                  {viewItem.photo ? <img src={getAssetUrl(viewItem.photo)} className="w-full h-full object-cover"/> : <span className="flex items-center justify-center w-full h-full text-3xl">👤</span>}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{viewItem.name}</h3>
                  <div className="flex gap-4 mt-2 text-sm text-slate-600">
                    <p>📞 {viewItem.phone}</p>
                    {viewItem.email && <p>✉️ {viewItem.email}</p>}
                  </div>
                  <div className="flex gap-2 mt-3">
                    <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-md">{viewItem.division}</span>
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-md">{viewItem.field}</span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-1">பரிந்துரைத்தவர்</p>
                  <p className="font-medium text-slate-800">
                    {viewItem.self_nomination ? 'தன்னைத் தானே' : viewItem.nominated_by || 'பெயரில்லை'}
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-1">ஆதாரம்</p>
                  {viewItem.document ? (
                    <a href={getAssetUrl(viewItem.document)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm">
                      <Download className="w-4 h-4" /> ஆவணத்தை தரவிறக்க
                    </a>
                  ) : (
                    <p className="text-slate-500 text-sm">இணைக்கப்படவில்லை</p>
                  )}
                </div>
              </div>

              <div className="mb-8">
                <p className="text-xs font-bold text-slate-400 uppercase mb-2">சாதனை விவரம்</p>
                <div className="bg-slate-50 p-4 rounded-xl text-slate-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {viewItem.achievement}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-400 uppercase mb-2">நிர்வாகி குறிப்புகள் (Internal)</p>
                <textarea 
                  className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-500 bg-yellow-50/30 text-sm resize-none" 
                  rows="3"
                  defaultValue={viewItem.admin_notes || ""}
                  onBlur={(e) => {
                    if (e.target.value !== viewItem.admin_notes) {
                      handleUpdate(viewItem.id, { admin_notes: e.target.value });
                    }
                  }}
                  placeholder="பரிசீலனை குறிப்புகளை இங்கே எழுதவும்..."
                />
                <p className="text-[10px] text-slate-400 mt-1">குறிப்பை எழுதிவிட்டு வெளியே கிளிக் செய்தால் தானாகவே சேமிக்கப்படும்.</p>
              </div>
            </div>
            
            <div className="p-4 border-t bg-slate-50 flex justify-end gap-3">
              <select 
                value={viewItem.status} 
                onChange={(e) => handleUpdate(viewItem.id, { status: e.target.value })}
                className="px-4 py-2 rounded-lg border font-bold text-sm bg-white"
              >
                <option value="pending">புதிய பதிவு</option>
                <option value="review">பரிசீலனையில்</option>
                <option value="shortlisted">தேர்வு பட்டியல்</option>
                <option value="winner">வெற்றியாளர்</option>
                <option value="rejected">நிராகரிக்கப்பட்டது</option>
              </select>
              <button onClick={() => handleDelete(viewItem.id)} className="px-4 py-2 bg-red-100 text-red-700 font-bold rounded-lg hover:bg-red-200 transition">நீக்கு</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
