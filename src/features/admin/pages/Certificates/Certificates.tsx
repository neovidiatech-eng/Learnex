import { useState, useMemo } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import { Table } from "../../../../components/ui/Table";
import { Search, Eye, Download, Trash2, Calendar, BookOpen } from "lucide-react";
import DeleteModal from "../../../../components/models/DeleteModal";
import ViewCertificateModal, {
  type CertificateModalData,
} from "../../../../components/models/ViewCertificateModal";
import CertificatesStats from "./CertificatesStats";
import { useTranslation } from "react-i18next";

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

const INITIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: "1",
    studentName: "Omar Al-Hassan",
    studentEmail: "omar.hassan@example.com",
    courseName: "Full-Stack Web Development Bootcamp",
    courseCategory: "Software Engineering",
    issueDate: "2026-03-15",
    credentialId: "LX-CERT-2026-001",
    instructorName: "Dr. Khaled Fawzy",
  },
  {
    id: "2",
    studentName: "Sarah Jenkins",
    studentEmail: "sarah.j@example.com",
    courseName: "UI/UX Design Masterclass & Figma",
    courseCategory: "Design",
    issueDate: "2026-03-22",
    credentialId: "LX-CERT-2026-002",
    instructorName: "Eng. Maya Salem",
  },
  {
    id: "3",
    studentName: "Mohamed Tariq",
    studentEmail: "mohamed.tariq@example.com",
    courseName: "Advanced React & TypeScript Architecture",
    courseCategory: "Frontend",
    issueDate: "2026-04-01",
    credentialId: "LX-CERT-2026-003",
    instructorName: "Eng. Ahmed Ali",
  },
  {
    id: "4",
    studentName: "Nouran Ezzat",
    studentEmail: "nouran.ezzat@example.com",
    courseName: "Python for Data Science & Machine Learning",
    courseCategory: "Data Science",
    issueDate: "2026-04-05",
    credentialId: "LX-CERT-2026-004",
    instructorName: "Dr. Samy Mahmoud",
  },
  {
    id: "5",
    studentName: "Ali Al-Ghamdi",
    studentEmail: "ali.ghamdi@example.com",
    courseName: "Cloud Computing & AWS Solutions Architect",
    courseCategory: "DevOps",
    issueDate: "2026-04-08",
    credentialId: "LX-CERT-2026-005",
    instructorName: "Eng. Tarek Nabil",
  },
  {
    id: "6",
    studentName: "Laila Youssef",
    studentEmail: "laila.youssef@example.com",
    courseName: "Mobile App Development with Flutter",
    courseCategory: "Mobile",
    issueDate: "2026-04-10",
    credentialId: "LX-CERT-2026-006",
    instructorName: "Eng. Kareem Adel",
  },
];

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
  const [certificates, setCertificates] = useState<CertificateItem[]>(INITIAL_CERTIFICATES);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateModalData | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [certificateToDelete, setCertificateToDelete] = useState<CertificateItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const filteredCertificates = useMemo(() => {
    if (!searchTerm.trim()) return certificates;
    const query = searchTerm.toLowerCase();
    return certificates.filter((c) =>
      c.studentName.toLowerCase().includes(query) ||
      c.courseName.toLowerCase().includes(query) ||
      (c.credentialId && c.credentialId.toLowerCase().includes(query)) ||
      (c.studentEmail && c.studentEmail.toLowerCase().includes(query))
    );
  }, [certificates, searchTerm]);

  // Handlers
  const handleView = (certificate: CertificateItem) => {
    setSelectedCertificate(certificate);
    setIsViewModalOpen(true);
  };

  const handleDownload = (certificate: CertificateItem) => {
    alert(`Downloading certificate for ${certificate.studentName} (${certificate.credentialId})`);
  };

  const handleDeleteClick = (certificate: CertificateItem) => {
    setCertificateToDelete(certificate);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!certificateToDelete) return;
    setCertificates((prev) => prev.filter((item) => item.id !== certificateToDelete.id));
    setCertificateToDelete(null);
    setIsDeleteModalOpen(false);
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
          <div className="flex items-center gap-2 text-[#8b9ab0]">
            <button
              onClick={() => handleView(info.row.original)}
              className="p-1.5 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
              title={t("certificates.viewCertificate")}
              aria-label={t("certificates.viewCertificate")}
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleDownload(info.row.original)}
              className="p-1.5 rounded-lg hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
              title={t("certificates.downloadPdf")}
              aria-label={t("certificates.downloadPdf")}
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleDeleteClick(info.row.original)}
              className="p-1.5 rounded-lg hover:bg-red-50 hover:text-red-500 transition-colors cursor-pointer"
              title={t("certificates.deleteCertificate")}
              aria-label={t("certificates.deleteCertificate")}
            >
              <Trash2 className="w-4 h-4" />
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
            {t("certificates.foundCount", { count: filteredCertificates.length })}
          </p>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <CertificatesStats />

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
          pageSize={8}
          className="border-none shadow-none rounded-none"
        />
      </div>

      {/* Preview Modal */}
      <ViewCertificateModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setSelectedCertificate(null);
        }}
        certificate={selectedCertificate}
      />

      {/* Delete Confirmation Modal */}
      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setCertificateToDelete(null);
        }}
        name={certificateToDelete ? `${certificateToDelete.studentName} (${certificateToDelete.credentialId})` : ""}
        onDelete={handleConfirmDelete}
      />
    </div>
  );
}