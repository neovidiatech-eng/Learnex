import { useState, useMemo, useEffect } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import { Table } from "../../../../components/ui/Table";
import { Search, Eye, Calendar, BookOpen, Check, X } from "lucide-react";
import ViewCertificateModal, {
  type CertificateModalData,
} from "../../../../components/models/ViewCertificateModal";
import RejectModal from "../../../../components/models/Requests/RejectModal";
import CertificatesStats from "./CertificatesStats";
import { useTranslation } from "react-i18next";
import {
  useGetAllCertificates,
  useGetCertificateById,
  useVerifyCertificate,
  useRejectCertificate,
} from "../../hooks/useCertificates";
import { type CertificateItem } from "../../../../types/certificates";

const columnHelper = createColumnHelper<CertificateItem>();

const getInitials = (name: string) => {
  if (!name) return "ST";
  return name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

export default function Certificates() {
  const { t, i18n } = useTranslation();

  const [page, setPage] = useState<number>(1);
  const [limit] = useState<number>(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [selectedCertificate, setSelectedCertificate] = useState<CertificateModalData | null>(null);
  const [selectedCertificateId, setSelectedCertificateId] = useState<string | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [rejectTargetId, setRejectTargetId] = useState<string | null>(null);

  const verifyMutation = useVerifyCertificate();
  const rejectMutation = useRejectCertificate();



  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // 1. Hook for all certificates list
  const { data: certificatesData } = useGetAllCertificates(page, limit, debouncedSearch);

  // 2. Hook for single certificate by ID
  const { data: singleCertificateData } = useGetCertificateById(
    selectedCertificateId || undefined,
    isViewModalOpen && Boolean(selectedCertificateId)
  );


  const rawItems: any[] = useMemo(() => {
    if (!certificatesData) return [];
    const res = certificatesData as any;
    if (Array.isArray(res.data?.resultWithCourses)) return res.data.resultWithCourses;
    if (Array.isArray(res.data?.items)) return res.data.items;
    if (Array.isArray(res.data?.certificates)) return res.data.certificates;
    if (Array.isArray(res.data)) return res.data;
    if (Array.isArray(res.items)) return res.items;
    if (Array.isArray(res.resultWithCourses)) return res.resultWithCourses;
    return [];
  }, [certificatesData]);

  const certificates: CertificateItem[] = useMemo(() => {
    if (rawItems.length > 0) {
      const currentLang = i18n.language?.startsWith("ar") ? "ar" : "en";
      return rawItems.map((item) => ({
        id: item.id,
        studentName: item.student?.user?.fullName || "Student",
        studentEmail: item.student?.user?.email || "",
        courseName:item.course?.name || item.title ||
          item.course?.translations?.find?.((t: any) => t.locale === currentLang)?.title ||
          item.course?.translations?.[0]?.title ||
          "—",
        courseType: item.courseType === "teacher_course" ? "Teacher Course" : "Course",
        achievedAt: item.achivedAt || item.achievedAt || item.createdAt || "",
        instructorName:
          item.course?.teacher?.user?.fullName ||
          item.course?.teacher?.fullName ||
          item.course?.instructor?.fullName ||
          "—",
        grade: item.grade,
        status: item.status,
      } as CertificateItem & { status?: string }));
    }
    return [];
  }, [rawItems, i18n.language]);

  const filteredCertificates = useMemo(() => {
    if (!debouncedSearch.trim()) return certificates;
    const query = debouncedSearch.toLowerCase();
    return certificates.filter((c) =>
      c.studentName?.toLowerCase().includes(query) ||
      c.courseName?.toLowerCase().includes(query) ||
      (c.studentEmail && c.studentEmail.toLowerCase().includes(query))
    );
  }, [certificates, debouncedSearch]);

  const statsData = (certificatesData as any)?.data;
  const paginationData = statsData?.pagination;
  const totalCount = paginationData?.totalItems ?? (rawItems.length > 0 ? rawItems.length : filteredCertificates.length);
  const totalPages = paginationData?.totalPages ?? Math.ceil(totalCount / limit);

  // Handlers
  const handleView = (certificate: CertificateItem) => {
    setSelectedCertificateId(certificate.id);
    setSelectedCertificate(certificate);
    setIsViewModalOpen(true);
  };




  // Table Columns (4 Columns: Student, Course, Date, Actions)
  const columns: any = useMemo(
    () => [
      // 1. Student Name
      columnHelper.accessor("studentName", {
        id: "studentName",
        header: t("certificates.colStudent"),
        cell: (info) => (
          <div className="flex items-center gap-3 min-w-50">
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary border border-primary/15 flex items-center justify-center text-xs font-bold shrink-0">
              {getInitials(info.getValue())}
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-[#1a1a2e] text-[13.5px]">
                {info.getValue()}
              </span>
              {info.row.original.studentEmail && (
                <span className="text-xs text-[#8b9ab0]">
                  {info.row.original.studentEmail}
                </span>
              )}
            </div>
          </div>
        ),
      }),

      // 2. Course Name
      columnHelper.accessor("courseName", {
        id: "courseName",
        header: t("certificates.colCourse"),
        cell: (info) => (
          <div className="flex items-center gap-2.5 min-w-55">
            <div className="w-8 h-8 rounded-lg bg-[#f4f7fa] flex items-center justify-center text-primary shrink-0 border border-primary/5">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-medium text-[#1a1a2e] text-[13px]">
                {info.getValue()}
              </span>

            </div>
          </div>
        ),
      }),

      // 3. Date
      columnHelper.accessor("achievedAt", {
        id: "achievedAt",
        header: t("certificates.colIssueDate"),
        cell: (info) => {
          const dateVal = info.getValue();
          const locale = i18n.language.startsWith("ar") ? "ar-EG" : "en-US";
          const formattedDate = dateVal
            ? new Date(dateVal).toLocaleDateString(locale, {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
            : "-";

          return (
            <div className="flex items-center gap-2 text-[#4a6680] text-[13px] whitespace-nowrap">
              <Calendar className="w-3.5 h-3.5 text-[#8b9ab0]" />
              <span>{formattedDate}</span>
            </div>
          );
        },
      }),

      // 4. Actions 
      columnHelper.display({
        id: "actions",
        header: t("certificates.colActions"),
        cell: (info) => {
          const rowItem = info.row.original as CertificateItem & { status?: string };
          const isPending = rowItem.status?.toUpperCase() === "PENDING";
          return (
            <div className="flex items-center gap-1.5 text-[#8b9ab0]">
              <button
                onClick={() => handleView(info.row.original)}
                className="p-1.5 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
                title={t("certificates.viewCertificate")}
                aria-label={t("certificates.viewCertificate")}
              >
                <Eye className="w-4 h-4" />
              </button>
              {isPending && (
                <>
                  <button
                    onClick={() => verifyMutation.mutate(rowItem.id)}
                    disabled={verifyMutation.isPending}
                    className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer disabled:opacity-50"
                    title={t("requests.approve", "Approve")}
                    aria-label="Approve"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setRejectTargetId(rowItem.id)}
                    disabled={rejectMutation.isPending}
                    className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-50"
                    title={t("requests.reject", "Reject")}
                    aria-label="Reject"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          );
        },
      }),
    ],
    [t, i18n.language]
  );

  return (
    <div className="flex flex-col gap-6 max-w-350 w-full animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="page-title">{t("certificates.title")}</h1>
          <p className="text-[#8b9ab0] text-[14px] font-medium m-0">
            {t("certificates.foundCount", { count: totalCount })}
          </p>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <CertificatesStats
        totalCertificates={totalCount}
        totalCourses={
          statsData?.totalCourses !== undefined
            ? String(statsData.totalCourses)
            : String(new Set(certificates.map((c) => c.courseName).filter((n) => n && n !== "—")).size)
        }
        pendingRequests={
          statsData?.totalStudentsCertificates !== undefined
            ? statsData.totalStudentsCertificates
            : new Set(certificates.map((c) => c.studentEmail || c.studentName).filter(Boolean)).size
        }
      />

      {/* Main Card with Table */}
      <div className="bg-white rounded-xl border border-primary/10 shadow-[0_4px_20px_rgba(22,63,95,0.03)]">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-5 border-b border-primary/5 gap-4">
          <div className="relative w-full sm:max-w-100">
            <Search className="w-4 h-4 text-[#8b9ab0] absolute start-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t("certificates.searchBy")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-9.5 ps-9 pe-4 bg-[#f4f7fa] border-none rounded-lg text-[13px] text-[#1a1a2e] placeholder-[#8b9ab0] outline-none focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        {/* TanStack Table */}
        <Table
          data={filteredCertificates}
          columns={columns}
          pagination={true}
          pageSize={limit}
          manualPagination={Boolean(paginationData)}
          currentPage={page}
          pageCount={totalPages}
          totalItems={totalCount}
          onPageChange={(newPage) => setPage(newPage)}
          className="border-none shadow-none rounded-none"
        />
      </div>

      {/* Preview Modal */}
      <ViewCertificateModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedCertificate(null);
          setSelectedCertificateId(null);
        }}
        certificate={singleCertificateData || selectedCertificate}
      />

      <RejectModal
        isOpen={Boolean(rejectTargetId)}
        isLoading={rejectMutation.isPending}
        onClose={() => setRejectTargetId(null)}
        onConfirm={(reason) => {
          if (!rejectTargetId) return;
          rejectMutation.mutate(
            { certificateId: rejectTargetId, rejectionReason: reason },
            { onSuccess: () => setRejectTargetId(null) }
          );
        }}
      />
    </div>
  );
}
