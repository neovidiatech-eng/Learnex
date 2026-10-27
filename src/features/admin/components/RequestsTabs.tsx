import { useState } from "react";
import StudentRequests from "../pages/Requests/components/StudentRequests";
import TeacherRequests from "../pages/Requests/components/TeacherRequests";
import WithdrawRequests from "../pages/Requests/components/WithdrawRequests";
import { useTranslation } from "react-i18next";

export default function RequestsTabs() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("Student");

  const tabs = [
    { key: "Student", label: t("requests.studentTab") },
    { key: "Teacher", label: t("requests.teacherTab") },
    { key: "Withdrawal", label: t("requests.withdrawalTab") },
  ];

  return (
    <div className="mt-6">
      <div className="flex border-b border-gray-200 cursor-pointer">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-[13px] cursor-pointer ${
              activeTab === tab.key
                ? "text-active font-semibold border-b-2 border-active"
                : "text-gray-500"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {activeTab === "Student" && <StudentRequests />}
      {activeTab === "Teacher" && <TeacherRequests />}
      {activeTab === "Withdrawal" && <WithdrawRequests />}
    </div>
  );
}
