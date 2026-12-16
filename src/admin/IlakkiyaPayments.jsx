import { useEffect, useMemo, useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import { API_BASE, authHeaders } from "../utils/api";

export default function IlakkiyaPayments() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payType, setPayType] = useState("all");
  const [payStatus, setPayStatus] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [confirm, setConfirm] = useState(null);

  const normalizeList = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
  };

  useEffect(() => {
    const headers = { ...authHeaders(), Accept: "application/json" };
    Promise.all([
      fetch(`${API_BASE}/admin/ilakkiya-subscriptions`, { headers }).then((res) => res.json()),
      fetch(`${API_BASE}/admin/ilakkiya-donations`, { headers }).then((res) =>
        res.json()
      ),
    ])
      .then(([subsRes, donationsRes]) => {
        setSubscriptions(normalizeList(subsRes));
        setDonations(normalizeList(donationsRes));
      })
      .finally(() => setLoading(false));
  }, []);

  const refresh = () => {
    setLoading(true);
    const headers = { ...authHeaders(), Accept: "application/json" };
    Promise.all([
      fetch(`${API_BASE}/admin/ilakkiya-subscriptions`, { headers }).then((res) => res.json()),
      fetch(`${API_BASE}/admin/ilakkiya-donations`, { headers }).then((res) =>
        res.json()
      ),
    ])
      .then(([subsRes, donationsRes]) => {
        setSubscriptions(normalizeList(subsRes));
        setDonations(normalizeList(donationsRes));
      })
      .finally(() => setLoading(false));
  };

  const deletePayment = (payment) => {
    setConfirm({
      title: "Delete payment",
      message: "Delete this payment record? This action cannot be undone.",
      onConfirm: async () => {
        if (payment.type === "subscription") {
          await fetch(`${API_BASE}/admin/ilakkiya-subscriptions/${payment.id.replace("sub-", "")}`, {
            method: "DELETE",
            headers: { ...authHeaders(), Accept: "application/json" },
          });
        } else {
          await fetch(`${API_BASE}/admin/ilakkiya-donations/${payment.id.replace("don-", "")}`, {
            method: "DELETE",
            headers: { ...authHeaders(), Accept: "application/json" },
          });
        }
        refresh();
      },
      confirmText: "Delete",
    });
  };

  const statusBadge = (status) => {
    const value = String(status || "").toLowerCase();
    if (value.includes("success")) return "bg-green-50 text-green-700";
    if (value.includes("active")) return "bg-green-50 text-green-700";
    if (value.includes("cancel")) return "bg-orange-50 text-orange-700";
    if (value.includes("fail")) return "bg-red-50 text-red-700";
    return "bg-slate-100 text-slate-600";
  };

  const payments = useMemo(() => {
    const subPayments = subscriptions
      .filter(
        (s) =>
          s.razorpay_payment_id ||
          String(s.status || "").toLowerCase().includes("active")
      )
      .map((s) => ({
        id: `sub-${s.id}`,
        donor_name: s.donor_name,
        amount: s.amount,
        status: s.status || "active",
        payment_id: s.razorpay_payment_id || "-",
        date: s.created_at,
        date_iso: s.created_at_iso,
        type: "subscription",
      }));

    const oneTime = donations.map((d) => ({
      id: `don-${d.id}`,
      donor_name: d.donor_name,
      amount: d.amount,
      status: d.status,
      payment_id: d.payment_id || "-",
      date: d.date,
      date_iso: d.created_at_iso,
      type: "one_time",
    }));

    return [...subPayments, ...oneTime].sort((a, b) => {
      const aTime = a.date_iso ? new Date(a.date_iso).getTime() : 0;
      const bTime = b.date_iso ? new Date(b.date_iso).getTime() : 0;
      return bTime - aTime;
    });
  }, [subscriptions, donations]);

  const filteredPayments = payments.filter((p) => {
    const matchesType = payType === "all" || p.type === payType;
    const value = String(p.status || "").toLowerCase();
    const matchesStatus =
      payStatus === "all" ||
      (payStatus === "success" && value.includes("success")) ||
      (payStatus === "active" && value.includes("active")) ||
      (payStatus === "failed" && value.includes("fail")) ||
      (payStatus === "cancelled" && value.includes("cancel"));

    const iso = p.date_iso ? new Date(p.date_iso) : null;
    const afterStart = !startDate || (iso && iso >= new Date(startDate));
    const beforeEnd = !endDate || (iso && iso <= new Date(`${endDate}T23:59:59`));

    const amt = Number(p.amount || 0);
    const minOk = !minAmount || amt >= Number(minAmount);
    const maxOk = !maxAmount || amt <= Number(maxAmount);

    return matchesType && matchesStatus && afterStart && beforeEnd && minOk && maxOk;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Payments Received</h2>
        <span className="text-sm text-slate-500">
          {filteredPayments.length} records
        </span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="grid md:grid-cols-6 gap-3 mb-4">
          <select
            className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={payType}
            onChange={(e) => setPayType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="subscription">Subscription</option>
            <option value="one_time">One-Time</option>
          </select>
          <select
            className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={payStatus}
            onChange={(e) => setPayStatus(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="success">Success</option>
            <option value="active">Active</option>
            <option value="failed">Failed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <input
            type="date"
            className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <input
            type="date"
            className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
          <input
            type="number"
            placeholder="Min"
            className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={minAmount}
            onChange={(e) => setMinAmount(e.target.value)}
          />
          <input
            type="number"
            placeholder="Max"
            className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={maxAmount}
            onChange={(e) => setMaxAmount(e.target.value)}
          />
        </div>

        <div className="divide-y divide-slate-100">
          {loading && (
            <div className="py-3 text-sm text-slate-500">Loading payments...</div>
          )}
          {!loading && filteredPayments.length === 0 && (
            <div className="py-3 text-sm text-slate-500">No payments found.</div>
          )}
          {filteredPayments.map((p) => (
            <div
              key={p.id}
              className="py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2 hover:bg-slate-50/60 transition px-2 rounded-xl"
            >
              <div>
                <p className="font-semibold text-slate-900">
                  {p.donor_name || "Donor"} • Rs {p.amount || "-"}
                </p>
                <p className="text-xs text-slate-500">
                  {p.type === "subscription" ? "Subscription" : "One-Time"} •
                  Payment ID: {p.payment_id}
                </p>
                <p className="text-xs text-slate-400">{p.date || ""}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2.5 py-1 rounded-full ${statusBadge(p.status)}`}>
                  {p.status || "unknown"}
                </span>
                <button
                  onClick={() => deletePayment(p)}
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
