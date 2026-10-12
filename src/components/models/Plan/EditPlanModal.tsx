import { useState, useEffect } from "react";
import { X, Plus, Package, Trash2, CheckCircle2 } from "lucide-react";
import type { Plan, UpdatePlanInput, PlanBillingCycle, PlanStatus } from "../../../types/plan";

interface EditPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: Plan | null;
  onSubmit: (data: UpdatePlanInput) => void;
  isSubmitting?: boolean;
}

export default function EditPlanModal({
  isOpen,
  onClose,
  plan,
  onSubmit,
  isSubmitting = false,
}: EditPlanModalProps) {
  const [name, setName] = useState("");
  const [billingCycle, setBillingCycle] = useState<PlanBillingCycle>("QUARTERLY");
  const [price, setPrice] = useState<number | "">("");
  const [originalPrice, setOriginalPrice] = useState<number | "">("");
  const [currency, setCurrency] = useState("EGP");
  const [durationMonths, setDurationMonths] = useState<number>(1);
  const [lecturesCount, setLecturesCount] = useState<number>(0);
  const [liveSessionsCount, setLiveSessionsCount] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [isPopular, setIsPopular] = useState(false);
  const [status, setStatus] = useState<PlanStatus>("ACTIVE");
  const [features, setFeatures] = useState<string[]>([]);
  const [featureInput, setFeatureInput] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (plan) {
      setName(plan.name || "");
      setBillingCycle(plan.billingCycle || "QUARTERLY");
      setPrice(plan.price ?? "");
      setOriginalPrice(plan.originalPrice ?? "");
      setCurrency(plan.currency || "EGP");
      setDurationMonths(plan.durationMonths || 1);
      setLecturesCount(plan.lecturesCount || 0);
      setLiveSessionsCount(plan.liveSessionsCount || 0);
      setDescription(plan.description || "");
      setIsPopular(Boolean(plan.isPopular));
      setStatus(plan.status || "ACTIVE");
      setFeatures(Array.isArray(plan.features) ? [...plan.features] : []);
      setError("");
    }
  }, [plan, isOpen]);

  if (!isOpen || !plan) return null;

  const handleAddFeature = () => {
    const trimmed = featureInput.trim();
    if (trimmed && !features.includes(trimmed)) {
      setFeatures([...features, trimmed]);
      setFeatureInput("");
    }
  };

  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter a valid plan name");
      return;
    }
    if (price === "" || price < 0) {
      setError("Please specify a valid price for the plan");
      return;
    }

    setError("");
    onSubmit({
      id: plan.id,
      name: name.trim(),
      billingCycle,
      price: Number(price),
      originalPrice: originalPrice !== "" ? Number(originalPrice) : null,
      currency,
      durationMonths: Number(durationMonths) || 1,
      lecturesCount: Number(lecturesCount) || 0,
      liveSessionsCount: Number(liveSessionsCount) || 0,
      description: description.trim(),
      features,
      status,
      isPopular,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div dir="ltr" className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-10 text-left">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-[#f8fafc]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#163f5f]/10 text-[#163f5f] flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#163f5f]">Edit Subscription Plan</h2>
              <p className="text-xs text-gray-500">Update package: {plan.name}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {error && (
            <div className="bg-red-50 text-red-600 text-xs font-semibold p-3 rounded-lg border border-red-100">
              {error}
            </div>
          )}

          {/* Plan Name & Billing Cycle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700">
                Plan Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Plan Name"
                className="border border-gray-200 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f]"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700">
                Billing Cycle <span className="text-red-500">*</span>
              </label>
              <select
                value={billingCycle}
                onChange={(e) => setBillingCycle(e.target.value as PlanBillingCycle)}
                className="border border-gray-200 rounded-lg px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f]"
              >
                <option value="MONTHLY">Monthly</option>
                <option value="QUARTERLY">Quarterly</option>
                <option value="SEMI_ANNUAL">Semi-Annual</option>
                <option value="ANNUAL">Annual</option>
                <option value="LIFETIME">Lifetime</option>
              </select>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700">
                Price <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={price}
                onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="46"
                className="border border-gray-200 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f]"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700">Original Price (Optional)</label>
              <input
                type="number"
                min="0"
                step="any"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value === "" ? "" : Number(e.target.value))}
                placeholder="Previous Price"
                className="border border-gray-200 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="border border-gray-200 rounded-lg px-3.5 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f]"
              >
                <option value="EGP">EGP (Egyptian Pound)</option>
                <option value="USD">USD (US Dollar)</option>
                <option value="SAR">SAR (Saudi Riyal)</option>
                <option value="AED">AED (UAE Dirham)</option>
              </select>
            </div>
          </div>

          {/* Metrics Row (Duration, Lectures, Live Sessions) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50/70 p-4 rounded-xl border border-gray-100">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700">Duration (Months)</label>
              <input
                type="number"
                min="1"
                value={durationMonths}
                onChange={(e) => setDurationMonths(Number(e.target.value))}
                placeholder="1"
                className="border border-gray-200 bg-white rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700">Lectures / Sessions Count</label>
              <input
                type="number"
                min="0"
                value={lecturesCount}
                onChange={(e) => setLecturesCount(Number(e.target.value))}
                placeholder="5"
                className="border border-gray-200 bg-white rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-gray-700">Live Sessions Count</label>
              <input
                type="number"
                min="0"
                value={liveSessionsCount}
                onChange={(e) => setLiveSessionsCount(Number(e.target.value))}
                placeholder="3"
                className="border border-gray-200 bg-white rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f]"
              />
            </div>
          </div>

          {/* Features Section */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-700">Included Plan Features</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={featureInput}
                onChange={(e) => setFeatureInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddFeature();
                  }
                }}
                placeholder="Add a new feature"
                className="flex-1 border border-gray-200 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#163f5f]/20 focus:border-[#163f5f]"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="bg-[#163f5f] hover:bg-[#1a4d74] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>

            {features.length > 0 && (
              <div className="space-y-1.5 mt-2 bg-gray-50/60 p-3 rounded-xl border border-gray-100 max-h-36 overflow-y-auto">
                {features.map((feat, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-white px-3 py-1.5 rounded-lg border border-gray-200 text-xs">
                    <div className="flex items-center gap-2 text-gray-700 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
                      <span>{feat}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveFeature(idx)}
                      className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer p-0.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Options: Status & Popular Badge */}
          <div className="flex items-center justify-between gap-4 pt-2 border-t border-gray-100">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isPopular}
                onChange={(e) => setIsPopular(e.target.checked)}
                className="w-4 h-4 rounded text-[#163f5f] focus:ring-[#163f5f] accent-[#163f5f]"
              />
              <span className="text-xs font-semibold text-gray-700">Mark as Popular Plan</span>
            </label>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-600 font-semibold">Status:</span>
              <button
                type="button"
                onClick={() => setStatus((prev) => (prev === "ACTIVE" ? "INACTIVE" : "ACTIVE"))}
                className={`text-xs font-bold px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  status === "ACTIVE"
                    ? "bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20"
                    : "bg-gray-100 text-gray-500 border border-gray-200"
                }`}
              >
                {status === "ACTIVE" ? "Active" : "Inactive"}
              </button>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex justify-end items-center gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 text-sm font-semibold text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-lg transition-colors shadow-sm shadow-[#163f5f]/20 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
