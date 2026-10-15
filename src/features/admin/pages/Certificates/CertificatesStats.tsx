import { Award, CheckCircle2, Clock } from "lucide-react";
import StatCard from "../../../../components/ui/Card";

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
  const stats = [
    {
      label: "Total Certificates",
      value: totalCertificates,
      description: "Certificates issued",
      icon: <Award size={18} />,
      iconBg: "bg-blue-50",
      iconColor: "text-[#163f5f]",
      trend: "+14.2% this month",
      trendType: "up" as const,
    },
    {
      label: "Total Courses",
      value: totalCourses,
      description: "Courses having certificates",
      icon: <CheckCircle2 size={18} />,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      trend: "1,408 courses",
      trendType: "up" as const,
    },
    {
      label: "Total Students",
      value: pendingRequests,
      description: "Students received certificates",
      icon: <Clock size={18} />,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      trend: "15 this month",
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
