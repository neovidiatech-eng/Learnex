import { X, Bell, Mail, Phone, Send, ChevronDown, XCircle } from "lucide-react";
import { SendNotificationSchema, type SendNotificationFormValues } from "../../lib/schema/SendNotification";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

interface SendNotificationProps {
  isOpen: boolean;
  onClose: () => void;
}

type NotificationType = "Push" | "Email" | "SMS";
type PriorityType = "low" | "normal" | "high" | "critical";

export default function SendNotification({ isOpen, onClose }: SendNotificationProps) {


  if (!isOpen) return null;

 

  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm<SendNotificationFormValues>({
    resolver: zodResolver(SendNotificationSchema),
    defaultValues: {
      type: "Push",
      audience: "All Users",
      title: "",
      message: "",
      deepLink: "",
      priority: "normal",
    },
  });

  const type = watch("type");
  const priority = watch("priority");

  const setType = (val: NotificationType) => setValue("type", val);
  const setPriority = (val: PriorityType) => setValue("priority", val);

  const onSubmit = (data: SendNotificationFormValues) => {
    console.log(data);
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative z-50 bg-white rounded-2xl shadow-xl w-full max-w-lg flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 shrink-0">
          <h2 className="text-[16px] font-bold text-slate-900">Create Notification</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col flex-1 overflow-y-auto scrollbar-hide max-h-[80vh] p-6 space-y-5">
          {/* Notification Type Selector */}
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              {...register("type", {
                required: "Please select notification type",
              })}
              onClick={() => setType("Push")}
              className={`flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-[13px] font-semibold border transition-all cursor-pointer ${
                type === "Push"
                  ? "bg-primary border-primary text-white shadow-sm"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Bell className="w-4 h-4" />
              <span>Push</span>
            </button>
            {
              errors.type && <p className="text-red-500 text-sm">{errors.type.message}</p>
            }
            <button
              type="button"
              {...register("type", {
                required: "Please select notification type",
              })}
              onClick={() => setType("Email")}
              className={`flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-[13px] font-semibold border transition-all cursor-pointer ${
                type === "Email"
                  ? "bg-primary border-primary text-white shadow-sm"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </button>
            <button
              type="button"
              {...register("type", {
                required: "Please select notification type",
              })}
              onClick={() => setType("SMS")}
              className={`flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-[13px] font-semibold border transition-all cursor-pointer ${
                type === "SMS"
                  ? "bg-primary border-primary text-white shadow-sm"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>SMS</span>
            </button>
          </div>

          {/* Audience */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-bold text-slate-700">Audience</label>
            <div className="relative">
              <select
                {...register("audience", {
                  required: "Please select audience",
                })}
                className="w-full rounded-xl border border-slate-200 p-2.5 pr-10 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white appearance-none cursor-pointer"
              >
                <option value="All Users">All Users</option>
                <option value="Students Only">Students Only</option>
                <option value="Teachers Only">Teachers Only</option>
                <option value="Subscribed Users">Subscribed Users</option>
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
            {
              errors.audience && <p className="text-red-500 text-sm">{errors.audience.message}</p>
            }
          </div>

          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-bold text-slate-700">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register("title", {
                required: "Please enter title",
                minLength: { value: 3, message: "Title must be at least 3 characters" },
              })}
              placeholder="Notification title..."
              className="w-full rounded-xl border border-slate-200 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white"
            />
            {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-bold text-slate-700">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              {...register("message", {
                required: "Please enter message",
                minLength: { value: 10, message: "Message must be at least 10 characters" },
              })}
              placeholder="Write your message..."
              rows={4}
              className="w-full rounded-xl border border-slate-200 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white resize-none"
            />
            {errors.message && <p className="text-red-500 text-sm">{errors.message.message}</p>}
          </div>

          {/* Deep Link URL */}
          <div className="flex flex-col gap-1">
            <label className="text-[12px] font-bold text-slate-700">Deep Link URL</label>
            <input
              type="url"
              {...register("deepLink")}
              placeholder="https://app.preplypery.com/..."
              className="w-full rounded-xl border border-slate-200 p-2.5 text-[13px] text-slate-800 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-white"
            />
            <span className="text-[11px] text-slate-400 font-medium">Optional: where to navigate on tap</span>
            {errors.deepLink && <p className="text-red-500 text-sm">{errors.deepLink.message}</p>}
          </div>

          {/* Priority */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-bold text-slate-700">Priority</label>
            <div className="flex gap-2">
              {(["low", "normal", "high", "critical"] as PriorityType[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`flex-1 py-1.5 rounded-lg text-[12px] font-semibold border transition-all capitalize cursor-pointer ${
                    priority === p
                      ? "bg-primary border-primary text-white"
                      : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            {errors.priority && <p className="text-red-500 text-sm">{errors.priority.message}</p>}
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 bg-white mt-auto shrink-0">
            <div className="flex gap-2 justify-end w-full">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-[13px] font-bold text-slate-700 border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <XCircle className="w-4 h-4 text-slate-500" />
                <span> Close</span>
              </button>
              <button
                type="submit"
                className="px-4 py-2.5 text-[13px] font-bold text-white bg-primary hover:bg-[#0f293e] rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Now</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
