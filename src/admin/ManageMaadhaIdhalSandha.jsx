import { useState, useEffect } from "react";
import { API_BASE, authHeaders } from "../utils/api";
import {
  Mail, Phone, MapPin, User, Calendar, Check, X,
  Loader2, Trash2, AlertCircle, CheckCircle, Search,
  Newspaper, Filter, Download
} from "lucide-react";

const PLAN_LABELS = {
  monthly: "மாதாந்திர",
  halfyearly: "அரையாண்டு",
  annual: "ஆண்டு",
};
const DELIVERY_LABELS = {
  post: "தபால்",
  digital: "டிஜிட்டல்",
  both: "இரண்டும்",
};
const STATUS_COLORS = {
  pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
  active: "bg-green-50 text-green-700 border-green-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
  expired: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function ManageMaadhaIdhalSandha() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [search, setSearch] = useState("");
  const [filterPlan, setFilterPlan] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [updatingId, setUpdatingId] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchSubscribers = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/admin/sandha-subscribers`, {
        headers: { ...authHeaders(), Accept: "application/json" },
      });
      const data = await res.json();
      setSubscribers(Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : []));
    } catch {
      showToast("சந்தாதாரர்களை ஏற்ற முடியவில்லை", "error");
      setSubscribers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSubscribers(); }, []);

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`${API_BASE}/admin/sandha-subscribers/${id}`, {
        method: "PATCH",
        headers: { ...authHeaders(), "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        showToast("நிலை புதுப்பிக்கப்பட்டது");
        fetchSubscribers();
      } else {
        showToast("புதுப்பிக்க முடியவில்லை", "error");
      }
    } catch {
      showToast("Server error", "error");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    setDeleteId(null);
    try {
      const res = await fetch(`${API_BASE}/admin/sandha-subscribers/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (res.ok) {
        showToast("சந்தாதாரர் நீக்கப்பட்டார்");
        fetchSubscribers();
      } else {
        showToast("நீக்க முடியவில்லை", "error");
      }
    } catch {
      showToast("Server error", "error");
    }
  };

  const exportCSV = () => {
    const headers = ["Name","Email","Phone","Plan","Delivery","Status","Date","Address","City","Pincode","State"];
    const rows = filtered.map(s => [
      s.name, s.email, s.phone,
      PLAN_LABELS[s.plan] || s.plan,
      DELIVERY_LABELS[s.delivery] || s.delivery,
      s.status || "pending",
      s.created_at?.split("T")[0] || "",
      s.address || "", s.city || "", s.pincode || "", s.state || ""
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `maadha-idhal-subscribers-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = subscribers.filter(s => {
    const matchSearch = search
      ? s.name?.toLowerCase().includes(search.toLowerCase()) ||
        s.email?.toLowerCase().includes(search.toLowerCase()) ||
        s.phone?.includes(search)
      : true;
    const matchPlan = filterPlan === "all" || s.plan === filterPlan;
    const matchStatus = filterStatus === "all" || (s.status || "pending") === filterStatus;
    return matchSearch && matchPlan && matchStatus;
  });

  const summary = {
    total: subscribers.length,
    active: subscribers.filter(s => s.status === "active").length,
    pending: subscribers.filter(s => !s.status || s.status === "pending").length,
    monthly: subscribers.filter(s => s.plan === "monthly").length,
    halfyearly: subscribers.filter(s => s.plan === "halfyearly").length,
    annual: subscribers.filter(s => s.plan === "annual").length,
  };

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

      {/* Delete Dialog */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 text-center">
            <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-7 h-7 text-red-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">சந்தாதாரர் நீக்கவா?</h3>
            <p className="text-sm text-slate-500 mb-6">இந்த சந்தாதாரர் நிரந்தரமாக நீக்கப்படுவார்.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">மாத இதழ் சந்தாதாரர்கள்</h1>
          <p className="text-slate-500 text-sm mt-1">Maadha Idhal Sandha Subscribers</p>
        </div>
        <button
          onClick={exportCSV}
          disabled={filtered.length === 0}
          className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg disabled:opacity-50 transition-all"
        >
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: "மொத்தம்", value: summary.total, color: "bg-slate-100 text-slate-900" },
          { label: "செயலில்", value: summary.active, color: "bg-green-50 text-green-700" },
          { label: "நிலுவை", value: summary.pending, color: "bg-yellow-50 text-yellow-700" },
          { label: "மாதாந்திர", value: summary.monthly, color: "bg-amber-50 text-amber-700" },
          { label: "அரையாண்டு", value: summary.halfyearly, color: "bg-blue-50 text-blue-700" },
          { label: "ஆண்டு", value: summary.annual, color: "bg-purple-50 text-purple-700" },
        ].map((c, i) => (
          <div key={i} className={`${c.color} rounded-2xl p-4 border border-slate-100 shadow-sm`}>
            <p className="text-xs font-medium opacity-70">{c.label}</p>
            <p className="text-2xl font-black mt-1">{c.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="பெயர், மின்னஞ்சல் அல்லது தொலைபேசி தேட..."
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>
        <select
          value={filterPlan}
          onChange={e => setFilterPlan(e.target.value)}
          className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400"
        >
          <option value="all">அனைத்து திட்டங்கள்</option>
          <option value="monthly">மாதாந்திர</option>
          <option value="halfyearly">அரையாண்டு</option>
          <option value="annual">ஆண்டு</option>
        </select>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-amber-400"
        >
          <option value="all">அனைத்து நிலை</option>
          <option value="pending">நிலுவை</option>
          <option value="active">செயலில்</option>
          <option value="cancelled">ரத்து</option>
          <option value="expired">காலாவதி</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <Newspaper className="w-14 h-14 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-500">
            {subscribers.length === 0 ? "சந்தாதாரர்கள் இல்லை" : "பொருந்தும் சந்தாதாரர்கள் இல்லை"}
          </h3>
          <p className="text-slate-400 text-sm mt-1">
            {subscribers.length === 0
              ? "சந்தா கோரிக்கைகள் வந்தவுடன் இங்கே காட்டப்படும்."
              : "வடிகட்டல்களை மாற்றி மீண்டும் முயற்சிக்கவும்."}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-5 py-4 font-bold text-slate-600 whitespace-nowrap">சந்தாதாரர்</th>
                  <th className="text-left px-5 py-4 font-bold text-slate-600 whitespace-nowrap">தொலைபேசி / மின்னஞ்சல்</th>
                  <th className="text-left px-5 py-4 font-bold text-slate-600 whitespace-nowrap">திட்டம்</th>
                  <th className="text-left px-5 py-4 font-bold text-slate-600 whitespace-nowrap">வழங்கும் முறை</th>
                  <th className="text-left px-5 py-4 font-bold text-slate-600 whitespace-nowrap">முகவரி</th>
                  <th className="text-left px-5 py-4 font-bold text-slate-600 whitespace-nowrap">நிலை</th>
                  <th className="text-left px-5 py-4 font-bold text-slate-600 whitespace-nowrap">தேதி</th>
                  <th className="text-right px-5 py-4 font-bold text-slate-600">செயல்</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                          {s.name?.[0]?.toUpperCase() || "S"}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{s.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-slate-700">{s.phone}</p>
                      <p className="text-slate-400 text-xs">{s.email}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className="bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold px-2.5 py-1 rounded-full">
                        {PLAN_LABELS[s.plan] || s.plan}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold px-2.5 py-1 rounded-full">
                        {DELIVERY_LABELS[s.delivery] || s.delivery}
                      </span>
                    </td>
                    <td className="px-5 py-4 max-w-[180px]">
                      {s.address ? (
                        <div className="text-xs text-slate-500 leading-relaxed">
                          <p className="truncate">{s.address}</p>
                          <p>{[s.city, s.pincode, s.state].filter(Boolean).join(", ")}</p>
                        </div>
                      ) : (
                        <span className="text-slate-300 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={s.status || "pending"}
                        onChange={e => handleStatusChange(s.id, e.target.value)}
                        disabled={updatingId === s.id}
                        className={`text-xs font-bold px-2.5 py-1 rounded-full border cursor-pointer outline-none ${STATUS_COLORS[s.status || "pending"] || STATUS_COLORS.pending}`}
                      >
                        <option value="pending">நிலுவை</option>
                        <option value="active">செயலில்</option>
                        <option value="cancelled">ரத்து</option>
                        <option value="expired">காலாவதி</option>
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1 text-xs text-slate-400 whitespace-nowrap">
                        <Calendar className="w-3.5 h-3.5" />
                        {s.created_at?.split("T")[0] || "—"}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setDeleteId(s.id)}
                        className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-400">
            {filtered.length} சந்தாதாரர்கள் காட்டப்படுகிறது (மொத்தம்: {subscribers.length})
          </div>
        </div>
      )}
    </div>
  );
}
