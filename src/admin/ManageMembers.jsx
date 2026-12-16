import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { API_BASE, authHeaders } from "../utils/api";

export default function ManageMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchMembers = async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/memberships`, {
        headers: { ...authHeaders(), "Accept": "application/json" }
      });
      const data = await res.json();
      setMembers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMembers(); }, []);

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`${API_BASE}/admin/memberships/${id}`, {
        method: "PUT",
        headers: {
          ...authHeaders(),
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) fetchMembers();
      else alert("பதிவு மாற்றத்தில் பிழை!");
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteMember = async (id) => {
    if (!window.confirm("நிச்சயமாக நீக்க வேண்டுமா?")) return;
    try {
      const res = await fetch(`${API_BASE}/admin/memberships/${id}`, {
        method: "DELETE",
        headers: { ...authHeaders(), "Accept": "application/json" }
      });
      if (res.ok) fetchMembers();
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusColor = (s) => {
    switch (s) {
      case 'approved': return 'bg-green-100 text-green-700';
      case 'rejected': return 'bg-red-100 text-red-700';
      default: return 'bg-amber-100 text-amber-700';
    }
  };

  const getStatusLabel = (s) => {
    switch (s) {
      case 'approved': return 'ஏற்கப்பட்டது';
      case 'rejected': return 'நிராகரிக்கப்பட்டது';
      default: return 'காத்திருப்பில்';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-black text-gray-800">இலக்கிய உறுப்பினர்கள்</h1>
          <p className="text-gray-500 text-sm">விண்ணப்பித்த உறுப்பினர்களின் விபரங்களை இங்கே நிர்வகிக்கவும்.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">உறுப்பினர்</th>
                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">ஆர்வமுள்ள துறை</th>
                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">விண்ணப்பித்த தேதி</th>
                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">நிலை</th>
                <th className="px-6 py-4 text-xs font-black text-gray-400 uppercase tracking-widest">செயல்</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              <AnimatePresence>
                {members.map((m) => (
                  <motion.tr 
                    key={m.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-800">{m.name}</div>
                      <div className="text-gray-400 text-xs">{m.phone}</div>
                      <div className="text-gray-400 text-xs">{m.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                        {m.interest}
                      </span>
                      {m.experience && (
                        <p className="text-xs text-gray-400 mt-1 max-w-xs truncate" title={m.experience}>
                          {m.experience}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(m.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusColor(m.status)}`}>
                        {getStatusLabel(m.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <select 
                          className="text-xs border rounded px-2 py-1 outline-none focus:ring-1 focus:ring-amber-500"
                          value={m.status}
                          onChange={(e) => updateStatus(m.id, e.target.value)}
                          disabled={updatingId === m.id}
                        >
                          <option value="pending">காத்திருப்பில்</option>
                          <option value="approved">ஏற்கப்பட்டது</option>
                          <option value="rejected">நிராகரிக்கப்பட்டது</option>
                        </select>
                        <button 
                          onClick={() => deleteMember(m.id)}
                          className="text-red-400 hover:text-red-600 transition"
                          title="நீக்கு"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>

          {!loading && members.length === 0 && (
            <div className="p-20 text-center text-gray-400">
              <div className="text-5xl mb-4">📭</div>
              <p>விண்ணப்பங்கள் எதுவும் இல்லை.</p>
            </div>
          )}

          {loading && (
            <div className="p-20 text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600 mx-auto"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

