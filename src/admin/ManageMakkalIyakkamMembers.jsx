import { useState, useEffect } from "react";
import { API_BASE, authHeaders } from "../utils/api";
import { Search, Trash2, Eye, Mail, Phone, MapPin, Briefcase, GraduationCap, Calendar, User, MessageCircle, CheckCircle, Tag } from "lucide-react";

export default function ManageMakkalIyakkamMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [search, setSearch] = useState("");
  
  const [viewItem, setViewItem] = useState(null);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      let mData = [];
      let sData = [];

      // Fetch Makkal Iyakkam members if we didn't filter exclusively for supporters (aadharika)
      if (filterType !== 'aadharika_supporter') {
        let url = `${API_BASE}/admin/makkal-iyakkam/members?`;
        if (filterType) url += `join_type=${filterType}&`;
        if (filterStatus) url += `status=${filterStatus}&`;
        
        const res = await fetch(url, { headers: authHeaders() });
        const data = await res.json();
        mData = Array.isArray(data) ? data : [];
      }

      // Fetch Aadharika supporters if we filter for aadharika_supporter or have no type filter
      if ((!filterType || filterType === 'aadharika_supporter') && !filterStatus) {
        const res = await fetch(`${API_BASE}/admin/aadharika/supporters`, { headers: authHeaders() });
        const data = await res.json();
        sData = (Array.isArray(data) ? data : []).map(s => ({
          ...s,
          join_type: 'aadharika_supporter',
          status: 'active'
        }));
      }

      setMembers([...mData, ...sData]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, [filterType, filterStatus]);

  const handleUpdate = async (id, data) => {
    try {
      const res = await fetch(`${API_BASE}/admin/makkal-iyakkam/members/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        if (viewItem && viewItem.id === id) {
          setViewItem({ ...viewItem, ...data });
        }
        fetchMembers();
      }
    } catch (err) {
      alert("Failed to update");
    }
  };

  const handleDelete = async (id, join_type) => {
    if (!window.confirm("இந்த பதிவை நீக்கலாமா?")) return;
    try {
      const endpoint = join_type === 'aadharika_supporter'
        ? `${API_BASE}/admin/aadharika/supporters/${id}`
        : `${API_BASE}/admin/makkal-iyakkam/members/${id}`;
        
      await fetch(endpoint, {
        method: 'DELETE',
        headers: authHeaders()
      });
      setViewItem(null);
      fetchMembers();
    } catch (err) {}
  };

  const filtered = members.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.phone.includes(search) || 
    (m.city && m.city.toLowerCase().includes(search.toLowerCase()))
  );

  const getTypeBadge = (type) => {
    switch(type) {
      case 'student': return { label: 'மாணவர்', cls: 'bg-blue-100 text-blue-700' };
      case 'supporter': return { label: 'ஆதரவாளர்', cls: 'bg-purple-100 text-purple-700' };
      case 'aadharika_supporter': return { label: 'ஆதரிப்பாளர் (Legacy)', cls: 'bg-amber-100 text-amber-700' };
      default: return { label: 'பொதுமக்கள்', cls: 'bg-green-100 text-green-700' };
    }
  };

  const TagList = ({ items, color = "purple" }) => {
    if (!items || items.length === 0) return <span className="text-slate-400 text-sm">-</span>;
    const colors = {
      purple: "bg-amber-50 text-amber-700 border-amber-200",
      blue: "bg-blue-50 text-blue-700 border-blue-200",
      green: "bg-green-50 text-green-700 border-green-200",
    };
    return (
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, i) => (
          <span key={i} className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${colors[color] || colors.purple}`}>
            {item}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">மக்கள் இயக்க உறுப்பினர்கள்</h1>
          <p className="text-slate-500">ஆதரவாளர், மாணவர், மக்கள் இயக்கம் மற்றும் Legacy ஆதரிப்பாளர் பதிவுகள்</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="பெயர், தொலைபேசி அல்லது ஊர் தேடுக..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
          />
        </div>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} className="border rounded-lg px-4 py-2 bg-slate-50 outline-none focus:ring-2 focus:ring-amber-500">
          <option value="">அனைத்து வகைகளும்</option>
          <option value="student">மாணவர் இயக்கம்</option>
          <option value="public">மக்கள் இயக்கம்</option>
          <option value="supporter">ஆதரவாளர் (New)</option>
          <option value="aadharika_supporter">ஆதரிப்பாளர் (Legacy)</option>
        </select>
        {filterType !== 'aadharika_supporter' && (
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="border rounded-lg px-4 py-2 bg-slate-50 outline-none focus:ring-2 focus:ring-amber-500">
            <option value="">அனைத்து நிலைகளும்</option>
            <option value="pending">புதிய பதிவு (Pending)</option>
            <option value="active">செயலில் (Active)</option>
            <option value="inactive">செயலற்றது (Inactive)</option>
          </select>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center p-20"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-600"></div></div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-500">
                  <th className="p-4 font-bold">உறுப்பினர் விவரம்</th>
                  <th className="p-4 font-bold">ஊர் / மாவட்டம்</th>
                  <th className="p-4 font-bold">வகை</th>
                  <th className="p-4 font-bold">நிலை</th>
                  <th className="p-4 font-bold text-center">செயல்</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(m => {
                  const badge = getTypeBadge(m.join_type);
                  return (
                    <tr key={`${m.join_type}-${m.id}`} className="hover:bg-slate-50/50 transition">
                      <td className="p-4">
                        <div>
                          <p className="font-bold text-slate-900">{m.name}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                            <Phone className="w-3 h-3" /> {m.phone}
                          </p>
                          {m.gender && <p className="text-xs text-slate-400 mt-0.5">{m.gender}</p>}
                        </div>
                      </td>
                      <td className="p-4">
                        <p className="text-sm font-semibold text-slate-800">{m.city || '-'}</p>
                        <p className="text-xs text-slate-500">{m.district || '-'}</p>
                      </td>
                      <td className="p-4">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${badge.cls}`}>
                          {badge.label}
                        </span>
                      </td>
                      <td className="p-4">
                        {m.join_type === 'aadharika_supporter' ? (
                          <span className="text-xs font-bold px-2 py-1 bg-slate-100 text-slate-600 rounded-lg">
                            -
                          </span>
                        ) : (
                          <select 
                            value={m.status} 
                            onChange={(e) => handleUpdate(m.id, { status: e.target.value })}
                            className={`text-xs font-bold px-2 py-1.5 rounded-lg border outline-none cursor-pointer ${
                              m.status === 'active' ? 'bg-green-50 border-green-200 text-green-700' :
                              m.status === 'inactive' ? 'bg-red-50 border-red-200 text-red-700' :
                              'bg-amber-50 border-amber-200 text-amber-700'
                            }`}
                          >
                            <option value="pending">Pending</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                          </select>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button onClick={() => setViewItem(m)} className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition" title="பார்வையிட">
                            <Eye className="w-5 h-5" />
                          </button>
                          <button onClick={() => handleDelete(m.id, m.join_type)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" title="நீக்க">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-500">பதிவுகள் இல்லை.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* View Modal - Enhanced with all new fields */}
      {viewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-bold text-slate-800">உறுப்பினர் விவரங்கள்</h2>
              <button onClick={() => setViewItem(null)} className="text-slate-400 hover:text-slate-600 text-xl">✕</button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar">
              {/* Header with name and badge */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{viewItem.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`inline-block text-[10px] font-bold px-2.5 py-1 rounded-full ${getTypeBadge(viewItem.join_type).cls}`}>
                      {getTypeBadge(viewItem.join_type).label}
                    </span>
                    {viewItem.pledge_accepted && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-green-100 text-green-700">
                        <CheckCircle className="w-3 h-3" /> உறுதிமொழி ஏற்றார்
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right text-xs text-slate-400">
                  <p>பதிவு செய்த தேதி</p>
                  <p className="font-bold text-slate-600">{viewItem.created_at}</p>
                </div>
              </div>

              {/* Basic Info Grid */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 p-4 rounded-xl flex items-start gap-3">
                  <Phone className="w-5 h-5 text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">மொபைல் எண்</p>
                    <p className="font-medium text-slate-800">{viewItem.phone}</p>
                  </div>
                </div>
                {viewItem.whatsapp && (
                  <div className="bg-slate-50 p-4 rounded-xl flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">வாட்ஸ்அப் எண்</p>
                      <p className="font-medium text-slate-800">{viewItem.whatsapp}</p>
                    </div>
                  </div>
                )}
                <div className="bg-slate-50 p-4 rounded-xl flex items-start gap-3">
                  <Mail className="w-5 h-5 text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">மின்னஞ்சல்</p>
                    <p className="font-medium text-slate-800">{viewItem.email || '-'}</p>
                  </div>
                </div>
                {viewItem.gender && (
                  <div className="bg-slate-50 p-4 rounded-xl flex items-start gap-3">
                    <User className="w-5 h-5 text-slate-400 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">பாலினம் / வயது</p>
                      <p className="font-medium text-slate-800">
                        {viewItem.gender}{viewItem.age ? ` • ${viewItem.age} வயது` : ''}{viewItem.dob ? ` • ${viewItem.dob}` : ''}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Location Info */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 p-4 rounded-xl flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">ஊர் / மாவட்டம் / மாநிலம்</p>
                    <p className="font-medium text-slate-800">
                      {viewItem.city || '-'}{viewItem.district ? `, ${viewItem.district}` : ''}{viewItem.state ? `, ${viewItem.state}` : ''}
                    </p>
                  </div>
                </div>
                {(viewItem.full_address || viewItem.address) && (
                  <div className="bg-slate-50 p-4 rounded-xl flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">முழு முகவரி</p>
                      <p className="font-medium text-slate-800">{viewItem.full_address || viewItem.address || '-'}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Education & Occupation */}
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {viewItem.education && (
                  <div className="bg-slate-50 p-4 rounded-xl flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-slate-400 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">கல்வித்தகுதி</p>
                      <p className="font-medium text-slate-800">{viewItem.education}</p>
                    </div>
                  </div>
                )}
                {viewItem.occupation && (
                  <div className="bg-slate-50 p-4 rounded-xl flex items-start gap-3">
                    <Briefcase className="w-5 h-5 text-slate-400 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">தொழில் / படிப்பு</p>
                      <p className="font-medium text-slate-800">{viewItem.occupation}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Multi-select fields: Who are you, Contribution areas, How heard */}
              {viewItem.who_are_you && viewItem.who_are_you.length > 0 && (
                <div className="mb-5">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" /> நீங்கள் யார்?
                  </p>
                  <TagList items={viewItem.who_are_you} color="purple" />
                </div>
              )}

              {viewItem.contribution_areas && viewItem.contribution_areas.length > 0 && (
                <div className="mb-5">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" /> பங்களிக்க விரும்பும் துறைகள்
                  </p>
                  <TagList items={viewItem.contribution_areas} color="blue" />
                </div>
              )}

              {viewItem.how_heard && viewItem.how_heard.length > 0 && (
                <div className="mb-5">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" /> எவ்வாறு அறிந்தீர்கள்?
                  </p>
                  <TagList items={viewItem.how_heard} color="green" />
                </div>
              )}

              {/* Reason */}
              {viewItem.join_type !== 'aadharika_supporter' && viewItem.reason && (
                <div className="mb-6">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2">இயக்கத்தில் சேர காரணம்</p>
                  <div className="bg-purple-50/50 p-4 rounded-xl text-slate-700 text-sm leading-relaxed border border-purple-100">
                    {viewItem.reason}
                  </div>
                </div>
              )}

              {/* Admin Notes */}
              {viewItem.join_type !== 'aadharika_supporter' && (
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2">நிர்வாகி குறிப்புகள் (Internal)</p>
                  <textarea 
                    className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-500 bg-yellow-50/30 text-sm resize-none" 
                    rows="3"
                    defaultValue={viewItem.admin_notes || ""}
                    onBlur={(e) => {
                      if (e.target.value !== viewItem.admin_notes) {
                        handleUpdate(viewItem.id, { admin_notes: e.target.value });
                      }
                    }}
                    placeholder="பரிசீலனை குறிப்புகளை இங்கே எழுதவும்..."
                  />
                </div>
              )}
            </div>
            
            <div className="p-4 border-t bg-slate-50 flex justify-end gap-3">
              {viewItem.join_type !== 'aadharika_supporter' && (
                <select 
                  value={viewItem.status} 
                  onChange={(e) => handleUpdate(viewItem.id, { status: e.target.value })}
                  className="px-4 py-2 rounded-lg border font-bold text-sm bg-white"
                >
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              )}
              <button onClick={() => handleDelete(viewItem.id, viewItem.join_type)} className="px-4 py-2 bg-red-100 text-red-700 font-bold rounded-lg hover:bg-red-200 transition">நீக்கு</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
