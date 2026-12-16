import { useEffect, useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import { API_BASE, authHeaders } from "../utils/api";

export default function CancelledSubscriptions() {
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [confirm, setConfirm] = useState(null);

  const normalizeList = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
  };

  useEffect(() => {
    fetch(`${API_BASE}/admin/subscriptions`, {
      headers: { ...authHeaders(), Accept: "application/json" },
    })
      .then((res) => res.json())
      .then((data) => setSubs(normalizeList(data)))
      .finally(() => setLoading(false));
  }, []);

  const refresh = () => {
    setLoading(true);
    fetch(`${API_BASE}/admin/subscriptions`, {
      headers: { ...authHeaders(), Accept: "application/json" },
    })
      .then((res) => res.json())
      .then((data) => setSubs(normalizeList(data)))
      .finally(() => setLoading(false));
  };

  const deleteSubscription = (id) => {
    setConfirm({
      title: "Delete subscription",
      message: "Delete this cancelled subscription record? This action cannot be undone.",
      onConfirm: async () => {
        await fetch(`${API_BASE}/admin/subscriptions/${id}`, {
          method: "DELETE",
          headers: { ...authHeaders(), Accept: "application/json" },
        });
        refresh();
      },
      confirmText: "Delete",
    });
  };

  const cancelledSubs = subs.filter((s) =>
    String(s.status || "").toLowerCase().includes("cancel")
  );

  const filteredSubs = cancelledSubs.filter((s) => {
    const q = query.toLowerCase();
    const matchesQuery =
      (s.donor_name || "").toLowerCase().includes(q) ||
      (s.email || "").toLowerCase().includes(q) ||
      (s.plan_name || "").toLowerCase().includes(q) ||
      (s.phone || "").toLowerCase().includes(q);

    const iso = s.created_at_iso ? new Date(s.created_at_iso) : null;
    const afterStart = !startDate || (iso && iso >= new Date(startDate));
    const beforeEnd = !endDate || (iso && iso <= new Date(`${endDate}T23:59:59`));

    return matchesQuery && afterStart && beforeEnd;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Cancelled Subscriptions</h2>
        <span className="text-sm text-slate-500">
          {filteredSubs.length} of {cancelledSubs.length} cancelled
        </span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100 bg-orange-50/50">
          <p className="font-semibold text-slate-900">Subscriptions that were cancelled</p>
        </div>
        <div className="px-6 py-4 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center gap-3">
          <input
            placeholder="Search donor, plan or phone..."
            className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm w-full lg:w-64 bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="flex gap-2 w-full lg:w-auto">
            <input
              type="date"
              className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm w-full bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <input
              type="date"
              className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm w-full bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
        <div className="divide-y divide-slate-100">
          {loading && (
            <div className="px-6 py-4 text-sm text-slate-500">
              Loading...
            </div>
          )}
          {!loading && filteredSubs.length === 0 && (
            <div className="px-6 py-4 text-sm text-slate-500">
              No cancelled subscriptions found.
            </div>
          )}
          {filteredSubs.map((s) => (
            <div
              key={s.id}
              className="px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 hover:bg-slate-50/60 transition"
            >
              <div>
                <p className="font-semibold text-slate-900">
                  {s.donor_name || "Donor"}
                </p>
                <p className="text-sm text-slate-500">
                  {s.email || "No email"} • {s.plan_name || "Plan"}
                </p>
                <p className="text-sm text-slate-500 flex flex-wrap items-center gap-2">
                  Mobile: {s.phone || "-"}
                  {s.phone && (
                    <a
                      href={`tel:${(s.phone || "").replace(/\s/g, "")}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-teal-600 hover:text-teal-700 bg-teal-50 hover:bg-teal-100 px-2 py-1 rounded transition-colors"
                    >
                      Call now
                    </a>
                  )}
                  •{" "}
                  <span className="font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">
                    Rs {s.amount || "-"}
                  </span>
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Sub ID: {s.razorpay_subscription_id || "-"} • Payment ID: {s.razorpay_payment_id || "-"}
                </p>
                <p className="text-xs text-slate-400">
                  {s.created_at || ""}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs px-2.5 py-1 rounded-full bg-orange-50 text-orange-700">
                  Cancelled
                </span>
                <button
                  onClick={() => deleteSubscription(s.id)}
                  className="px-3 py-2 rounded-xl text-xs bg-red-600 text-white shadow hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ConfirmDialog
        open={!!confirm}
        title={confirm?.title}
        message={confirm?.message}
        confirmText={confirm?.confirmText || "Confirm"}
        onCancel={() => setConfirm(null)}
        onConfirm={async () => {
          if (confirm?.onConfirm) await confirm.onConfirm();
          setConfirm(null);
        }}
      />
    </div>
  );
}
