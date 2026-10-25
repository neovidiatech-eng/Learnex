import { useEffect, useState } from "react";
import { Package, Search, User, ArrowUpDown, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import PlanCard from "./components/PlanCard";
import ViewPlanModal from "../../../../components/models/Plan/ViewPlanModal";
import type { Plan } from "../../../../types/plan";
import { useGetPlans } from "../../hooks/usePlans";
import { useTeachers } from "../../hooks/useTeachers";
import Pagination from "../../../../components/ui/Pagination";

export default function Plans() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === 'rtl' || i18n.language?.startsWith('ar');
  const currentLang = isRtl ? 'ar' : 'en';

  const [page, setPage] = useState(1);
  const [viewingPlanId, setViewingPlanId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [debounceSearch, setDebounceSearch] = useState("");
  const [selectedTeacherId, setSelectedTeacherId] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Fetch teachers for filter
  const { data: teachersData, isLoading: isTeachersLoading } = useTeachers("1", "100");
  const teachers: any[] = Array.isArray(teachersData?.data?.teachers)
    ? teachersData.data.teachers
    : Array.isArray(teachersData?.data)
    ? teachersData.data
    : Array.isArray(teachersData)
    ? teachersData
    : [];

  // Fetch plans with filters
  const { data: plansData, isLoading } = useGetPlans({
    page,
    limit: 10,
    search: debounceSearch,
    teacherId: selectedTeacherId || undefined,
    sortOrder: sortOrder,
    lang: currentLang,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(searchTerm);
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const plans: Plan[] = plansData?.data?.items || [];

  return (
    <div className="flex flex-col gap-6 w-full animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">
        <div className="flex flex-col items-start gap-1">
          <h1 className="page-title">{t('plans.title')}</h1>
          <p className="text-sm text-[#8b9ab0]">{t('plans.subtitle')}</p>
        </div>
      </div>

      {/* Search & Filters Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[260px]">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t('plans.searchPlaceholder')}
            className={`w-full bg-white border border-gray-200/90 rounded-2xl ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 text-xs text-slate-800 placeholder:text-gray-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#163f5f]/15 focus:border-[#163f5f] transition-all`}
          />
          <div className={`pointer-events-none absolute inset-y-0 ${isRtl ? 'right-0 pr-3.5' : 'left-0 pl-3.5'} flex items-center text-gray-400`}>
            <Search className="w-4 h-4" />
          </div>
        </div>

        {/* Teacher Filter Select */}
        <div className="relative sm:w-56 md:w-64 shrink-0">
          <select
            value={selectedTeacherId}
            onChange={(e) => {
              setSelectedTeacherId(e.target.value);
              setPage(1);
            }}
            disabled={isTeachersLoading}
            className={`w-full bg-white border border-gray-200/90 rounded-2xl ${isRtl ? 'pr-10 pl-9' : 'pl-10 pr-9'} py-2.5 text-xs font-medium text-slate-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#163f5f]/15 focus:border-[#163f5f] transition-all appearance-none cursor-pointer disabled:bg-gray-50 disabled:cursor-not-allowed`}
          >
            <option value="">{isRtl ? 'جميع المعلمين' : 'All Teachers'}</option>
            {teachers.map((teacher) => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.user?.fullName || teacher.fullName || (isRtl ? 'معلم' : 'Teacher')}
              </option>
            ))}
          </select>
          <div className={`pointer-events-none absolute inset-y-0 ${isRtl ? 'right-0 pr-3.5' : 'left-0 pl-3.5'} flex items-center text-gray-400`}>
            <User className="w-4 h-4" />
          </div>
          <div className={`pointer-events-none absolute inset-y-0 ${isRtl ? 'left-0 pl-3.5' : 'right-0 pr-3.5'} flex items-center text-gray-400`}>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        {/* Sort Filter Select */}
        <div className="relative sm:w-48 md:w-52 shrink-0">
          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value as "asc" | "desc");
              setPage(1);
            }}
            className={`w-full bg-white border border-gray-200/90 rounded-2xl ${isRtl ? 'pr-10 pl-9' : 'pl-10 pr-9'} py-2.5 text-xs font-medium text-slate-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#163f5f]/15 focus:border-[#163f5f] transition-all appearance-none cursor-pointer`}
          >
            <option value="desc">{isRtl ? 'الترتيب: تنازلي' : 'Sort: Descending (desc)'}</option>
            <option value="asc">{isRtl ? 'الترتيب: تصاعدي' : 'Sort: Ascending (asc)'}</option>
          </select>
          <div className={`pointer-events-none absolute inset-y-0 ${isRtl ? 'right-0 pr-3.5' : 'left-0 pl-3.5'} flex items-center text-gray-400`}>
            <ArrowUpDown className="w-4 h-4" />
          </div>
          <div className={`pointer-events-none absolute inset-y-0 ${isRtl ? 'left-0 pl-3.5' : 'right-0 pr-3.5'} flex items-center text-gray-400`}>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Plans Cards Grid */}
      {isLoading ? (
        <div className="py-16 text-center flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 border-3 border-[#163f5f]/20 border-t-[#163f5f] rounded-full animate-spin" />
          <p className="text-sm text-gray-500">{t('common.loading')}</p>
        </div>
      ) : plans.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onView={(p) => setViewingPlanId(p.id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-[#163f5f]/10 p-12 text-center flex flex-col items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 mb-3">
            <Package className="w-8 h-8 stroke-[1.5]" />
          </div>
          <h3 className="text-base font-bold text-gray-800 mb-1">{isRtl ? 'لم يتم العثور على خطط اشتراك' : 'No subscription plans found'}</h3>
          <p className="text-xs text-gray-500 max-w-sm mb-5">
            {isRtl ? 'لا توجد خطط تطابق معايير التصفية الحالية.' : 'No plans match your current filters.'}
          </p>
        </div>
      )}
      {!isLoading && plans.length > 0 && plansData?.data?.pagination && (
        <Pagination
          pagination={plansData.data.pagination}
          page={page}
          setPage={setPage}
          itemName={t('plans.title')}
        />
      )}
      {/* Modals */}
      <ViewPlanModal
        isOpen={Boolean(viewingPlanId)}
        onClose={() => setViewingPlanId(null)}
        planId={viewingPlanId}
      />
    </div>
  );
}