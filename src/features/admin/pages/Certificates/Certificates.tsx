import { useState, useMemo, useEffect } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import { Table } from "../../../../components/ui/Table";
import { Search, Eye, Calendar, BookOpen } from "lucide-react";
import ViewCertificateModal, {
  type CertificateModalData,
} from "../../../../components/models/ViewCertificateModal";
import CertificatesStats from "./CertificatesStats";
import { useTranslation } from "react-i18next";
import {
  useGetAllCertificates,
  useGetCertificateById,
} from "../../hooks/useCertificates";

export interface CertificateItem {
  id: string;
  studentName: string;
  studentEmail?: string;
  courseName: string;
  courseCategory?: string;
  issueDate: string;
  credentialId: string;
  instructorName?: string;
}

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

 

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // 1. Hook for all certificates list
  const { data: certificatesData, isLoading } = useGetAllCertificates(page, limit, debouncedSearch);

  // 2. Hook for single certificate by ID
  const { data: singleCertificateData } = useGetCertificateById(
    selectedCertificateId || undefined,
    isViewModalOpen && Boolean(selectedCertificateId)
  );


  const rawItems: any[] = useMemo(() => {
    if (!certificatesData) return [];
    const res = certificatesData as any;
    if (Array.isArray(res.data?.items)) return res.data.items;
    if (Array.isArray(res.data?.certificates)) return res.data.certificates;
    if (Array.isArray(res.data)) return res.data;
    if (Array.isArray(res.items)) return res.items;
    return [];
  }, [certificatesData]);

  const certificates: CertificateItem[] = useMemo(() => {
    if (rawItems.length > 0) {
      return rawItems.map((item) => ({
        id: item.id,
        studentName:
          item.student?.user?.fullName ||
          item.student?.fullName ||
          item.studentName ||
          "Student",
        studentEmail:
          item.student?.user?.email ||
          item.student?.email ||
          item.studentEmail ||
          "",
        courseName:
          item.course?.title ||
          item.course?.name ||
          item.courseName ||
          (item.courseId ? `Course #${item.courseId}` : "Course"),
        courseCategory:
          item.course?.category?.name ||
          item.course?.category ||
          item.courseCategory ||
          "",
        issueDate: item.achivedAt || item.issueDate || item.createdAt || "",
        credentialId: item.credentialId || `LX-CERT-${item.id?.slice(0, 6) || "001"}`,
        instructorName:
          item.course?.instructor?.fullName ||
          item.instructorName ||
          "",
      }));
    }
    if (!certificatesData && !isLoading) {
      return ;
    }
    return [];
  }, [rawItems, certificatesData, isLoading]);

  const filteredCertificates = useMemo(() => {
    if (!debouncedSearch.trim()) return certificates;
    const query = debouncedSearch.toLowerCase();
    return certificates.filter((c) =>
      c.studentName.toLowerCase().includes(query) ||
      c.courseName.toLowerCase().includes(query) ||
      (c.credentialId && c.credentialId.toLowerCase().includes(query)) ||
      (c.studentEmail && c.studentEmail.toLowerCase().includes(query))
    );
  }, [certificates, debouncedSearch]);

  const paginationData = (certificatesData as any)?.data?.pagination;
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
              {info.row.original.credentialId && (
                <span className="text-[11px] font-mono text-[#8b9ab0]">
                  {info.row.original.credentialId}
                </span>
              )}
            </div>
          </div>
        ),
      }),

      // 3. Date
      columnHelper.accessor("issueDate", {
        id: "issueDate",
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
        cell: (info) => (
          <div className="flex items-center text-[#8b9ab0]">
            <button
              onClick={() => handleView(info.row.original)}
              className="p-1.5 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
              title={t("certificates.viewCertificate")}
              aria-label={t("certificates.viewCertificate")}
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        ),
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
      <CertificatesStats totalCertificates={totalCount} />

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
        certificateId={selectedCertificateId}
      />
    </div>
  );
}
