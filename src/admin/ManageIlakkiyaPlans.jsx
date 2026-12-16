import { useEffect, useState } from "react";
import ConfirmDialog from "./ConfirmDialog";
import { API_BASE, authHeaders } from "../utils/api";

export default function ManageIlakkiyaPlans() {
  const [plans, setManageIlakkiyaPlans] = useState([]);
  const [form, setForm] = useState({ name: "", amount: "", description: "" });
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", amount: "", description: "" });
  const [confirm, setConfirm] = useState(null);
  const [linkingPlanId, setLinkingPlanId] = useState(null);
  const [linkError, setLinkError] = useState("");

  const normalizeList = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
  };

  const fetchManageIlakkiyaPlans = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE}/admin/ilakkiya-plans`, {
      headers: { ...authHeaders(), Accept: "application/json" },
    });
    const data = await res.json();
    setManageIlakkiyaPlans(normalizeList(data));
    setLoading(false);
  };

  useEffect(() => {
    fetchManageIlakkiyaPlans();
  }, []);

  const createPlan = async (e) => {
    e.preventDefault();
    await fetch(`${API_BASE}/admin/ilakkiya-plans`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...authHeaders(),
      },
      body: JSON.stringify(form),
    });
    setForm({ name: "", amount: "", description: "" });
    fetchManageIlakkiyaPlans();
  };

  const togglePlan = async (id) => {
    await fetch(`${API_BASE}/admin/ilakkiya-plans/${id}/toggle`, {
      method: "POST",
      headers: { ...authHeaders(), Accept: "application/json" },
    });
    fetchManageIlakkiyaPlans();
  };

  const startEdit = (plan) => {
    setEditing(plan);
    setEditForm({
      name: plan.name || "",
      amount: plan.amount || "",
      description: plan.description || "",
    });
  };

  const saveEdit = async () => {
    if (!editing) return;
    await fetch(`${API_BASE}/admin/ilakkiya-plans/${editing.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...authHeaders(),
      },
      body: JSON.stringify(editForm),
    });
    setEditing(null);
    fetchManageIlakkiyaPlans();
  };

  const createInRazorpay = async (planId) => {
    setLinkError("");
    setLinkingPlanId(planId);
    try {
      const res = await fetch(`${API_BASE}/admin/ilakkiya-plans/${planId}/create-in-razorpay`, {
        method: "POST",
        headers: { ...authHeaders(), Accept: "application/json" },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || data.message || "Failed");
      fetchManageIlakkiyaPlans();
    } catch (e) {
      setLinkError(e.message || "Could not create plan in Razorpay.");
    } finally {
      setLinkingPlanId(null);
    }
  };

  const deletePlan = (id) => {
    setConfirm({
      title: "Delete plan",
      message: "Delete this plan? This action cannot be undone.",
      onConfirm: async () => {
        await fetch(`${API_BASE}/admin/ilakkiya-plans/${id}`, {
          method: "DELETE",
          headers: { ...authHeaders(), Accept: "application/json" },
        });
        fetchManageIlakkiyaPlans();
      },
    });
  };

  const filteredManageIlakkiyaPlans = plans.filter((plan) => {
    const matchesQuery =
      plan.name?.toLowerCase().includes(query.toLowerCase()) ||
      plan.description?.toLowerCase().includes(query.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && plan.is_active) ||
      (statusFilter === "inactive" && !plan.is_active);
    return matchesQuery && matchesStatus;
  });

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Donation ManageIlakkiyaPlans</h2>
        <span className="text-sm text-slate-500">Create and manage plans</span>
      </div>

      <form
        onSubmit={createPlan}
        className="bg-white/90 backdrop-blur p-6 rounded-2xl shadow-sm border border-slate-100 mb-8"
      >
        <div className="grid md:grid-cols-3 gap-4">
          <input
            placeholder="Plan Name"
            className="border border-slate-200 p-2.5 rounded-xl bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Amount"
            type="number"
            className="border border-slate-200 p-2.5 rounded-xl bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <input
            placeholder="Description"
            className="border border-slate-200 p-2.5 rounded-xl bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <button className="mt-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white px-6 py-2.5 rounded-xl shadow-lg shadow-slate-900/20 hover:from-slate-800 hover:to-slate-700 transition">
          Create Plan
        </button>
      </form>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <p className="font-semibold text-slate-900">All ManageIlakkiyaPlans</p>
          <span className="text-sm text-slate-500">{filteredManageIlakkiyaPlans.length} total</span>
        </div>
        {linkError && (
          <div className="px-6 py-2 bg-red-50 text-red-700 text-sm border-b border-red-100">
            {linkError}
          </div>
        )}
        <div className="px-6 py-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center gap-3">
          <input
            placeholder="Search plan..."
            className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm w-full md:w-64 bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="border border-slate-200 rounded-xl px-3 py-2.5 text-sm w-full md:w-40 bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div className="divide-y divide-slate-100">
          {loading && (
            <div className="px-6 py-4 text-sm text-slate-500">Loading...</div>
          )}
          {!loading && filteredManageIlakkiyaPlans.length === 0 && (
            <div className="px-6 py-4 text-sm text-slate-500">
              No plans created yet.
            </div>
          )}
          {filteredManageIlakkiyaPlans.map((p) => (
            <div
              key={p.id}
              className="px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 hover:bg-slate-50/60 transition"
            >
              <div>
                <p className="font-semibold text-slate-900">{p.name}</p>
                <p className="text-sm text-slate-500">
                  Rs {p.amount} • {p.description || "No description"}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Razorpay: {p.razorpay_plan_id ? p.razorpay_plan_id : "Not linked"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => createInRazorpay(p.id)}
                  disabled={linkingPlanId === p.id}
                  className="px-3 py-2 rounded-xl text-sm bg-orange-600 text-white shadow hover:bg-orange-700 disabled:opacity-60"
                  title={p.razorpay_plan_id ? "Re-create in Razorpay and update link (fixes invalid ID)" : "Create this plan in Razorpay and link it"}
                >
                  {linkingPlanId === p.id ? "Linking…" : (p.razorpay_plan_id ? "Re-link Razorpay" : "Create in Razorpay")}
                </button>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full ${
                    p.is_active
                      ? "bg-green-50 text-green-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {p.is_active ? "Active" : "Inactive"}
                </span>
                <button
                  onClick={() => startEdit(p)}
                  className="px-3 py-2 rounded-xl text-sm bg-slate-900 text-white shadow hover:bg-slate-800 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => togglePlan(p.id)}
                  className={`px-4 py-2 rounded-xl text-white text-sm shadow ${
                    p.is_active ? "bg-red-500" : "bg-green-600"
                  }`}
                >
                  {p.is_active ? "Deactivate" : "Activate"}
                </button>
                <button
                  onClick={() => deletePlan(p.id)}
                  className="px-3 py-2 rounded-xl text-sm bg-red-600 text-white shadow hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900">Edit Plan</h3>
              <button onClick={() => setEditing(null)} className="text-slate-500">✕</button>
            </div>
            <div className="grid gap-3">
              <input
                className="border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                placeholder="Plan Name"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              />
              <input
                className="border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                placeholder="Amount"
                type="number"
                value={editForm.amount}
                onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
              />
              <input
                className="border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50/60 focus:ring-2 focus:ring-orange-200 focus:border-orange-400"
                placeholder="Description"
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50">
                Cancel
              </button>
              <button onClick={saveEdit} className="px-4 py-2 rounded-xl bg-slate-900 text-white shadow hover:bg-slate-800">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
      <ConfirmDialog
        open={!!confirm}
        title={confirm?.title}
        message={confirm?.message}
        confirmText="Delete"
        onCancel={() => setConfirm(null)}
        onConfirm={async () => {
          if (confirm?.onConfirm) await confirm.onConfirm();
          setConfirm(null);
        }}
      />
    </div>
  );
}
