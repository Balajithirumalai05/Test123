import { useEffect, useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import { API_BASE, authHeaders } from "../utils/api";

export default function ManageIlakkiyaDonations() {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirm, setConfirm] = useState(null);

  const normalizeList = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
  };

  useEffect(() => {
    fetch(`${API_BASE}/admin/ilakkiya-donations`, {
      headers: { ...authHeaders(), Accept: "application/json" },
    })
      .then((res) => res.json())
      .then((data) => setDonations(normalizeList(data)))
      .finally(() => setLoading(false));
  }, []);

  const refresh = () => {
    setLoading(true);
    fetch(`${API_BASE}/admin/ilakkiya-donations`, {
      headers: { ...authHeaders(), Accept: "application/json" },
    })
      .then((res) => res.json())
      .then((data) => setDonations(normalizeList(data)))
      .finally(() => setLoading(false));
  };

  const deleteDonation = (id) => {
    setConfirm({
      title: "Delete donation",
      message: "Delete this donation record? This action cannot be undone.",
      onConfirm: async () => {
        await fetch(`${API_BASE}/admin/ilakkiya-donations/${id}`, {
          method: "DELETE",
          headers: { ...authHeaders(), Accept: "application/json" },
        });
        refresh();
      },
      confirmText: "Delete",
    });
  };

  const statusBadge = (status) => {
    const value = String(status || "").toLowerCase();
    if (value.includes("success")) return "bg-green-50 text-green-700";
    if (value.includes("fail")) return "bg-red-50 text-red-700";
    return "bg-slate-100 text-slate-600";
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6">
        <h2 className="text-2xl font-bold text-slate-900">One-Time Donations</h2>
        <span className="text-sm text-slate-500">
          {donations.length} total
        </span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <p className="font-semibold text-slate-900">Donations</p>
        </div>
        <div className="divide-y divide-slate-100">
          {loading && (
            <div className="px-6 py-4 text-sm text-slate-500">
              Loading donations...
            </div>
          )}
          {!loading && donations.length === 0 && (
            <div className="px-6 py-4 text-sm text-slate-500">
              No donations found.
            </div>
          )}
          {donations.map((d) => (
            <div
              key={d.id}
              className="px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 hover:bg-slate-50/60 transition"
            >
              <div>
                <p className="font-semibold text-slate-900">
                  {d.donor_name || "Donor"}
                </p>
                <p className="text-sm text-slate-500">
                  {d.email || "No email"} • Rs {d.amount || "-"}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`text-xs px-2.5 py-1 rounded-full ${statusBadge(
                    d.status
                  )}`}
                >
                  {d.status || "unknown"}
                </span>
                <button
                  onClick={() => deleteDonation(d.id)}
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
