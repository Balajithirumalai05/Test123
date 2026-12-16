import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { API_BASE, authHeaders } from "../utils/api";
import { BookOpen, ShoppingBag, Phone, Mail, MapPin, X, ChevronDown } from "lucide-react";

export default function ManagePadhipagamOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_BASE}/admin/padhipagam/orders`, {
        headers: { Accept: "application/json", ...authHeaders() },
      });
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const filtered = orders.filter(o => {
    const matchSearch =
      (o.buyer_name || "").toLowerCase().includes(search.toLowerCase()) ||
      (o.phone || "").includes(search) ||
      (o.email || "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusBadge = (status) => {
    const map = {
      success: "bg-green-100 text-green-700 border-green-200",
      created: "bg-amber-100 text-amber-700 border-amber-200",
      failed:  "bg-red-100 text-red-600 border-red-200",
    };
    const labels = { success: "✓ வெற்றி", created: "⏳ நிலுவை", failed: "✗ தோல்வி" };
    return (
      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${map[status] || "bg-gray-100 text-gray-500 border-gray-200"}`}>
        {labels[status] || status}
      </span>
    );
  };

  const totalRevenue = orders.filter(o => o.status === "success").reduce((s, o) => s + (o.total_amount || 0), 0);
  const successCount = orders.filter(o => o.status === "success").length;
  const pendingCount = orders.filter(o => o.status === "created").length;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">🛍️ ஆர்டர்கள் மேலாண்மை</h1>
        <p className="text-gray-500 text-sm mt-1">பதிப்பகம் — அனைத்து நூல் கொள்முதல்களும் இங்கே.</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "மொத்த ஆர்டர்கள்", value: orders.length, color: "text-slate-800", bg: "bg-white" },
          { label: "வெற்றிகரமான", value: successCount, color: "text-green-700", bg: "bg-green-50" },
          { label: "நிலுவையில்", value: pendingCount, color: "text-amber-700", bg: "bg-amber-50" },
          { label: "மொத்த வருவாய்", value: `₹${totalRevenue.toLocaleString()}`, color: "text-green-800", bg: "bg-green-50" },
        ].map((s, i) => (
          <div key={i} className={`${s.bg} rounded-2xl p-5 border border-gray-100 shadow-sm`}>
            <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="பெயர், கைபேசி அல்லது மின்னஞ்சல் தேட..."
          className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-green-500 bg-white"
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
        >
          <option value="all">அனைத்து நிலைகள்</option>
          <option value="success">வெற்றிகரமான</option>
          <option value="created">நிலுவையில்</option>
          <option value="failed">தோல்வியுற்றவை</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex justify-center p-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">🛍️</p>
          <p>{orders.length === 0 ? "இன்னும் ஆர்டர்கள் எதுவும் வரவில்லை." : "பொருந்தும் ஆர்டர்கள் இல்லை."}</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-5 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">#</th>
                  <th className="text-left px-5 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">வாங்குபவர்</th>
                  <th className="text-left px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">நூல்கள்</th>
                  <th className="text-right px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">தொகை</th>
                  <th className="text-center px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">வகை</th>
                  <th className="text-center px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">நிலை</th>
                  <th className="text-left px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">தேதி</th>
                  <th className="text-center px-4 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">விவரம்</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(order => (
                  <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-4 text-gray-400 text-xs font-bold">#{order.id}</td>
                    <td className="px-5 py-4">
                      <p className="font-bold text-gray-900">{order.buyer_name}</p>
                      {order.phone && <p className="text-[11px] text-gray-400">{order.phone}</p>}
                      {order.email && <p className="text-[11px] text-gray-400">{order.email}</p>}
                    </td>
                    <td className="px-4 py-4">
                      <div className="space-y-1">
                        {(Array.isArray(order.items) ? order.items : []).slice(0, 2).map((item, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <BookOpen className="w-3 h-3 text-green-500 flex-shrink-0" />
                            <span className="text-xs text-gray-700 line-clamp-1">{item.title}</span>
                            <span className="text-[10px] text-gray-400">×{item.qty}</span>
                          </div>
                        ))}
                        {Array.isArray(order.items) && order.items.length > 2 && (
                          <p className="text-[10px] text-gray-400 pl-4">+{order.items.length - 2} மேலும்</p>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span className="font-black text-green-700">₹{order.total_amount}</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={`text-[9px] font-bold px-2 py-1 rounded-full ${
                        order.order_type === "buy_now"
                          ? "bg-blue-50 text-blue-600 border border-blue-100"
                          : "bg-purple-50 text-purple-600 border border-purple-100"
                      }`}>
                        {order.order_type === "buy_now" ? "Buy Now" : "Cart"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center">{statusBadge(order.status)}</td>
                    <td className="px-4 py-4 text-gray-500 text-xs whitespace-nowrap">{order.date}</td>
                    <td className="px-4 py-4 text-center">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-bold hover:bg-green-100 transition"
                      >
                        காண்க
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Order Detail Modal ── */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-gray-100 bg-green-50 flex items-center justify-between sticky top-0">
                <div>
                  <h2 className="font-black text-gray-900">ஆர்டர் #{selectedOrder.id}</h2>
                  <p className="text-xs text-gray-500 mt-0.5">{selectedOrder.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  {statusBadge(selectedOrder.status)}
                  <button onClick={() => setSelectedOrder(null)} className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-gray-100 text-gray-400 hover:text-gray-600">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Buyer Info */}
                <div>
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">வாங்குபவர் விவரங்கள்</h3>
                  <div className="bg-slate-50 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-black text-sm">
                        {(selectedOrder.buyer_name || "?")[0].toUpperCase()}
                      </div>
                      <span className="font-bold text-gray-900">{selectedOrder.buyer_name}</span>
                    </div>
                    {selectedOrder.phone && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Phone className="w-3.5 h-3.5 text-gray-400" />
                        {selectedOrder.phone}
                      </div>
                    )}
                    {selectedOrder.email && (
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="w-3.5 h-3.5 text-gray-400" />
                        {selectedOrder.email}
                      </div>
                    )}
                    {selectedOrder.address && (
                      <div className="flex items-start gap-2 text-sm text-gray-600">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                        <span>{selectedOrder.address}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Items */}
                <div>
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">கொள்முதல் பொருட்கள்</h3>
                  <div className="space-y-2">
                    {(Array.isArray(selectedOrder.items) ? selectedOrder.items : []).map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                          <BookOpen className="w-4 h-4 text-green-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-gray-900 text-sm line-clamp-1">{item.title}</p>
                          {item.author && <p className="text-[11px] text-gray-400">{item.author}</p>}
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="font-black text-green-700 text-sm">₹{item.price * item.qty}</p>
                          <p className="text-[10px] text-gray-400">₹{item.price} × {item.qty}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total & Payment */}
                <div className="border-t border-gray-100 pt-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-gray-500">வகை</span>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                      selectedOrder.order_type === "buy_now"
                        ? "bg-blue-50 text-blue-600 border border-blue-100"
                        : "bg-purple-50 text-purple-600 border border-purple-100"
                    }`}>
                      {selectedOrder.order_type === "buy_now" ? "Buy Now" : "Cart Checkout"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-gray-500">கொடுப்பனவு ID</span>
                    <span className="text-xs text-gray-500 font-mono break-all text-right max-w-[180px]">
                      {selectedOrder.payment_id || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-green-50 rounded-xl p-3">
                    <span className="font-black text-gray-900">மொத்த தொகை</span>
                    <span className="text-2xl font-black text-green-700">₹{selectedOrder.total_amount}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
