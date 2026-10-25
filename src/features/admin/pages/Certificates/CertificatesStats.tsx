import { Award, CheckCircle2, Clock } from "lucide-react";
import StatCard from "../../../../components/ui/Card";
import { useTranslation } from "react-i18next";

interface CertificatesStatsProps {
  totalCertificates?: number | string;
  totalCourses?: string;
  pendingRequests?: number | string;
}

export default function CertificatesStats({
  totalCertificates = "820",
  totalCourses = "155",
  pendingRequests = 48,
}: CertificatesStatsProps) {
  const { t } = useTranslation();

  const stats = [
    {
      label: t("certificates.totalCertificates"),
      value: totalCertificates,
      description: t("certificates.certificatesIssued"),
      icon: <Award size={18} />,
      iconBg: "bg-blue-50",
      iconColor: "text-[#163f5f]",
      trend: t("certificates.trendMonth"),
      trendType: "up" as const,
    },
    {
      label: t("certificates.totalCourses"),
      value: totalCourses,
      description: t("certificates.coursesWithCerts"),
      icon: <CheckCircle2 size={18} />,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      trend: t("certificates.trendCourses"),
      trendType: "up" as const,
    },
    {
      label: t("certificates.totalStudents"),
      value: pendingRequests,
      description: t("certificates.studentsReceived"),
      icon: <Clock size={18} />,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      trend: t("certificates.trendStudents"),
      trendType: "up" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
