import { GraduationCap, Users, BookOpen, DollarSign, Activity } from "lucide-react";
import StatCard from "../../../../../components/ui/Card";
import { useTranslation } from "react-i18next";
import type { ReportCards } from "../../../../../types/report";

interface ReportStatsProps {
  cards?: ReportCards;
}

export default function ReportStats({ cards }: ReportStatsProps) {
  const { t } = useTranslation();
  const stats = [
    {
      label: t("reports.totalStudents"),
      value: cards?.totalStudents?.count?.toLocaleString() ?? '0',
      description: cards?.totalStudents?.subTitle ?? t("reports.acrossAllCourses"),
      icon: <GraduationCap size={20} />,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
      trend: cards?.totalStudents
        ? `${cards.totalStudents.growthPercent >= 0 ? '+' : ''}${cards.totalStudents.growthPercent}% ${t("reports.thisMonth")}`
        : undefined,
      trendType: (cards?.totalStudents && cards.totalStudents.growthPercent < 0 ? 'down' : 'up') as 'up' | 'down',
      to: "../students"
    },
    {
      label: t("reports.totalTeachers"),
      value: cards?.totalTeachers?.count?.toLocaleString() ?? '0',
      description: t("reports.pendingApproval", { count: cards?.totalTeachers?.pendingApprovalCount ?? 0 }),
      icon: <Users size={20} />,
      iconBg: 'bg-purple-50',
      iconColor: 'text-purple-500',
      trend: cards?.totalTeachers ? `+${cards.totalTeachers.thisMonthCount} ${t("reports.thisMonth")}` : undefined,
      trendType: 'up' as const,
      to: "../teachers"

    },
    {
      label: t("reports.activeCourses"),
      value: cards?.activeCourses?.count?.toLocaleString() ?? '0',
      description: t("reports.inDraft", { count: cards?.activeCourses?.draftCount ?? 0 }),
      icon: <BookOpen size={20} />,
      iconBg: 'bg-sky-50',
      iconColor: 'text-sky-500',
      trend: cards?.activeCourses ? `+${cards.activeCourses.thisMonthCount} ${t("reports.thisMonth")}` : undefined,
      trendType: 'up' as const,
      to: '../courses?status=PUBLISHED',

    },
    {
      label: t("reports.monthlyRevenue"),
      value: cards?.monthlyRevenue
        ? `$${cards.monthlyRevenue.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        : '$0.00',
      description: cards?.monthlyRevenue?.monthName ?? '',
      icon: <DollarSign size={20} />,
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-500',
      trend: cards?.monthlyRevenue
        ? `${cards.monthlyRevenue.growthPercent >= 0 ? '+' : ''}${cards.monthlyRevenue.growthPercent}% ${t("reports.vsLast")}`
        : undefined,
      trendType: (cards?.monthlyRevenue && cards.monthlyRevenue.growthPercent < 0 ? 'down' : 'up') as 'up' | 'down',
      to: "../finance"

    },
    {
      label: t("reports.activeSessions"),
      value: cards?.activeSessions?.count?.toLocaleString() ?? '0',
      description: cards?.activeSessions?.subTitle ?? t("reports.rightNow"),
      icon: <Activity size={20} />,
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-500',
      trend: cards?.activeSessions
        ? `${cards.activeSessions.growthPercent >= 0 ? '+' : ''}${cards.activeSessions.growthPercent}%`
        : undefined,
      trendType: (cards?.activeSessions && cards.activeSessions.growthPercent < 0 ? 'down' : 'up') as 'up' | 'down',
      to: "../sessions"

    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 my-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}
