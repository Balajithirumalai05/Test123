import { useEffect, useMemo, useState } from "react";
import { API_BASE, authHeaders } from "../utils/api";

export default function AdminDashboard() {
  const [plans, setPlans] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const normalizeList = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
  };

  useEffect(() => {
    const headers = {
      ...authHeaders(),
      Accept: "application/json",
    };

    Promise.all([
      fetch(`${API_BASE}/admin/plans`, { headers }).then((res) => res.json()),
      fetch(`${API_BASE}/admin/subscriptions`, { headers }).then((res) =>
        res.json()
      ),
      fetch(`${API_BASE}/admin/one-time-donations`, { headers }).then((res) =>
        res.json()
      ),
    ])
      .then(([plansRes, subsRes, donationsRes]) => {
        setPlans(normalizeList(plansRes));
        setSubscriptions(normalizeList(subsRes));
        setDonations(normalizeList(donationsRes));
      })
      .finally(() => setLoading(false));
  }, []);

  const summary = useMemo(() => {
    const totalPlans = plans.length;
    const activePlans = plans.filter((p) => p.is_active).length;
    const totalSubs = subscriptions.length;
    const activeSubs = subscriptions.filter((s) =>
      String(s.status || "").toLowerCase().includes("active")
    ).length;
    const inRange = (iso) => {
      if (!iso) return false;
      const date = new Date(iso);
      const afterStart = !startDate || date >= new Date(startDate);
      const beforeEnd = !endDate || date <= new Date(`${endDate}T23:59:59`);
      return afterStart && beforeEnd;
    };

    const subscriptionAmount = subscriptions
      .filter(
        (s) =>
          inRange(s.created_at_iso) &&
          (String(s.status || "").toLowerCase().includes("active") ||
            s.razorpay_payment_id)
      )
      .reduce((sum, s) => sum + Number(s.amount || 0), 0);

    const oneTimeAmount = donations
      .filter(
        (d) =>
          inRange(d.created_at_iso) &&
          String(d.status || "").toLowerCase().includes("success")
      )
      .reduce((sum, d) => sum + Number(d.amount || 0), 0);

    const totalCollected = subscriptionAmount + oneTimeAmount;

    return {
      totalPlans,
      activePlans,
      totalSubs,
      activeSubs,
      subscriptionAmount,
      oneTimeAmount,
      totalCollected,
    };
  }, [plans, subscriptions, donations, startDate, endDate]);

  const statusBadge = (status) => {
    const value = String(status || "").toLowerCase();
    if (value.includes("active")) return "bg-green-50 text-green-700";
    if (value.includes("cancel")) return "bg-orange-50 text-orange-700";
    if (value.includes("fail")) return "bg-red-50 text-red-700";
    return "bg-slate-100 text-slate-600";
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
          Admin Dashboard
        </h1>
        <span className="text-sm text-slate-500">
          Overview of donations and subscriptions
        </span>
      </div>

      <div className="bg-white/90 backdrop-blur rounded-2xl border border-slate-100 shadow-sm p-4 mb-6">
        <div className="grid md:grid-cols-4 gap-3">
          <div className="md:col-span-2">
            <label className="text-xs text-slate-500">Start Date</label>
            <input
              type="date"
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs text-slate-500">End Date</label>
            <input
              type="date"
              className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition">
          <p className="text-xs text-slate-500">Total Plans</p>
          <p className="text-2xl font-bold text-slate-900">
            {summary.totalPlans}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition">
          <p className="text-xs text-slate-500">Active Plans</p>
          <p className="text-2xl font-bold text-slate-900">
            {summary.activePlans}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition">
          <p className="text-xs text-slate-500">Total Subscriptions</p>
          <p className="text-2xl font-bold text-slate-900">
            {summary.totalSubs}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md transition">
          <p className="text-xs text-slate-500">Active Subscriptions</p>
          <p className="text-2xl font-bold text-slate-900">
            {summary.activeSubs}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-orange-50 via-white to-orange-50 rounded-2xl border border-orange-100 shadow-sm p-5 hover:shadow-md transition">
          <p className="text-xs text-slate-500">Amount via Subscriptions</p>
          <p className="text-2xl font-bold text-slate-900">
            Rs {summary.subscriptionAmount}
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 via-white to-blue-50 rounded-2xl border border-blue-100 shadow-sm p-5 hover:shadow-md transition">
          <p className="text-xs text-slate-500">Amount via One-Time</p>
          <p className="text-2xl font-bold text-slate-900">
            Rs {summary.oneTimeAmount}
          </p>
        </div>
        <div className="bg-gradient-to-br from-emerald-50 via-white to-emerald-50 rounded-2xl border border-emerald-100 shadow-sm p-5 hover:shadow-md transition">
          <p className="text-xs text-slate-500">Total Collected</p>
          <p className="text-2xl font-bold text-slate-900">
            Rs {summary.totalCollected}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Donation Plans
          </h2>
          {loading && (
            <p className="text-sm text-slate-500">Loading plans...</p>
          )}
          {!loading && plans.length === 0 && (
            <p className="text-sm text-slate-500">No plans created yet.</p>
          )}
          <div className="grid gap-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className="flex items-center justify-between border border-slate-100 rounded-2xl px-4 py-3 bg-slate-50/40 hover:bg-white transition"
              >
                <div>
                  <p className="font-semibold text-slate-900">{plan.name}</p>
                  <p className="text-sm text-slate-500">Rs {plan.amount} / mo</p>
                </div>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full ${
                    plan.is_active
                      ? "bg-green-50 text-green-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {plan.is_active ? "Active" : "Inactive"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Recent Subscriptions
          </h2>
          {loading && (
            <p className="text-sm text-slate-500">Loading subscriptions...</p>
          )}
          {!loading && subscriptions.length === 0 && (
            <p className="text-sm text-slate-500">No subscriptions found.</p>
          )}
          <div className="grid gap-3">
            {subscriptions.slice(0, 6).map((sub) => (
              <div
                key={sub.id}
                className="flex items-center justify-between border border-slate-100 rounded-2xl px-4 py-3 bg-slate-50/40 hover:bg-white transition"
              >
                <div>
                  <p className="font-semibold text-slate-900">
                    {sub.donor_name || "Donor"}
                  </p>
                  <p className="text-sm text-slate-500">
                    {sub.plan_name || "Plan"} • Rs {sub.amount || "-"}
                  </p>
                </div>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full ${statusBadge(
                    sub.status
                  )}`}
                >
                  {sub.status || "unknown"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
