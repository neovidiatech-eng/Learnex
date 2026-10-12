// import { X, Package, Clock, Video, Users, CheckCircle2, Edit } from "lucide-react";
// import type { Plan } from "../../../types/plan";

// interface ViewPlanModalProps {
//   isOpen: boolean;
//   onClose: () => void;
//   plan: Plan | null;
//   onEdit?: (plan: Plan) => void;
// }

// const getBillingCycleText = (cycle: string) => {
//   switch (cycle) {
//     case "MONTHLY":
//       return "Monthly";
//     case "QUARTERLY":
//       return "Quarterly";
//     case "SEMI_ANNUAL":
//       return "Semi-Annual";
//     case "ANNUAL":
//       return "Annual";
//     case "LIFETIME":
//       return "Lifetime";
//     default:
//       return cycle;
//   }
// };

// export default function ViewPlanModal({ isOpen, onClose, plan, onEdit }: ViewPlanModalProps) {
//   if (!isOpen || !plan) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       {/* Backdrop */}
//       <div
//         className="fixed inset-0 bg-[#0f293e]/60 backdrop-blur-sm transition-opacity"
//         onClick={onClose}
//       />

//       {/* Modal Dialog */}
//       <div dir="ltr" className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-10 border border-gray-100 text-left">
//         {/* Header */}
//         <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-[#f8fafc]">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-2xl bg-[#163f5f]/10 text-[#163f5f] flex items-center justify-center shadow-xs">
//               <Package className="w-5 h-5" />
//             </div>
//             <div>
//               <h2 className="text-base font-bold text-[#163f5f]">Subscription Plan Details</h2>
//               <p className="text-xs text-gray-400">Review package information, quotas & included features</p>
//             </div>
//           </div>
//           <button
//             type="button"
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
//           >
//             <X className="w-5 h-5" />
//           </button>
//         </div>

//         {/* Modal Body */}
//         <div className="p-6 overflow-y-auto space-y-6">
//           {/* Card Top Presentation */}
//           <div className="bg-gradient-to-b from-[#f8fafc] to-white p-5 rounded-2xl border border-gray-100 text-center relative overflow-hidden">
//             {plan.isPopular && (
//               <span className="absolute top-3 right-3 bg-amber-500 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm tracking-wider uppercase">
//                 POPULAR
//               </span>
//             )}

//             <span className="inline-block px-3 py-1 bg-[#163f5f]/10 text-[#163f5f] text-xs font-bold rounded-full mb-2 uppercase tracking-wider">
//               {getBillingCycleText(plan.billingCycle)}
//             </span>

//             <h3 className="text-xl font-extrabold text-[#1a1a2e] mb-1">{plan.name}</h3>
//             {plan.description && (
//               <p className="text-xs text-gray-500 max-w-md mx-auto mb-4">{plan.description}</p>
//             )}

//             {/* Price Box */}
//             <div className="mt-3 flex items-baseline justify-center gap-2">
//               <span className="text-xs font-semibold text-gray-400 uppercase">{plan.currency}</span>
//               <span className="text-4xl font-black text-[#163f5f] tracking-tight">{plan.price}</span>
//               {plan.originalPrice && (
//                 <span className="text-sm text-gray-400 line-through font-medium">
//                   {plan.originalPrice} {plan.currency}
//                 </span>
//               )}
//             </div>
//             <span className="text-[11px] text-gray-400 font-medium">
//               Billed every {plan.durationMonths} {plan.durationMonths === 1 ? "month" : "months"}
//             </span>

//             {/* Metrics Chips */}
//             <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-gray-200/60 text-xs">
//               <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-white border border-gray-100">
//                 <Clock className="w-4 h-4 text-[#163f5f] mb-1" />
//                 <span className="font-bold text-gray-800">{plan.durationMonths} {plan.durationMonths === 1 ? 'Month' : 'Months'}</span>
//                 <span className="text-[10px] text-gray-400">Duration</span>
//               </div>
//               <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-white border border-gray-100">
//                 <Video className="w-4 h-4 text-[#163f5f] mb-1" />
//                 <span className="font-bold text-gray-800">{plan.lecturesCount} Lessons</span>
//                 <span className="text-[10px] text-gray-400">Lectures</span>
//               </div>
//               <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-white border border-gray-100">
//                 <Users className="w-4 h-4 text-[#163f5f] mb-1" />
//                 <span className="font-bold text-gray-800">{plan.liveSessionsCount} Live</span>
//                 <span className="text-[10px] text-gray-400">Interactive</span>
//               </div>
//             </div>
//           </div>

//           {/* Features Checklist */}
//           <div>
//             <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">
//               Included Features ({plan.features?.length || 0})
//             </h4>
//             {plan.features && plan.features.length > 0 ? (
//               <div className="space-y-2">
//                 {plan.features.map((feat, idx) => (
//                   <div
//                     key={idx}
//                     className="flex items-center gap-2.5 p-2.5 rounded-xl bg-gray-50/70 border border-gray-100 text-xs text-gray-700 font-medium"
//                   >
//                     <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0" />
//                     <span>{feat}</span>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <p className="text-xs text-gray-400 italic">No specific features specified for this plan yet.</p>
//             )}
//           </div>

//           {/* Status info */}
//           <div className="flex items-center justify-between text-xs p-3 bg-gray-50 rounded-xl border border-gray-100">
//             <span className="text-gray-500 font-medium">Plan Status:</span>
//             <span
//               className={`px-3 py-1 rounded-full font-bold uppercase tracking-wider ${
//                 plan.status === "ACTIVE"
//                   ? "bg-[#e2f5ed] text-[#1aa06d] border border-[#1aa06d]/20"
//                   : "bg-gray-200 text-gray-600"
//               }`}
//             >
//               {plan.status === "ACTIVE" ? "Active" : "Inactive"}
//             </span>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="flex items-center justify-between px-6 py-4 bg-[#f8fafc] border-t border-gray-100">
//           <button
//             type="button"
//             onClick={onClose}
//             className="px-5 py-2 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
//           >
//             Close
//           </button>
//           {onEdit && (
//             <button
//               type="button"
//               onClick={() => {
//                 onClose();
//                 onEdit(plan);
//               }}
//               className="flex items-center gap-1.5 px-5 py-2 text-xs font-semibold text-white bg-[#163f5f] hover:bg-[#1a4d74] rounded-xl transition-colors shadow-sm cursor-pointer"
//             >
//               <Edit className="w-3.5 h-3.5" />
//               Edit Plan
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
