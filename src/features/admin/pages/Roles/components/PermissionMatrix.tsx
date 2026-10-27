import { useState, useMemo, useEffect } from "react";
import { CheckCircle, XCircle } from "lucide-react";
import type { Permission, Role } from "../../../../../types/role";
import Pagination, { type PaginationData } from "../../../../../components/ui/Pagination";
import { useTranslation } from "react-i18next";

interface PermissionMatrixProps {
  permissions?: Permission[];
  roles?: Role[];
  isLoading?: boolean;
  pageSize?: number;
  page?: number;
  onPageChange?: (page: number) => void;
  pagination?: PaginationData | null;
}

export default function PermissionMatrix({
  permissions = [],
  roles = [],
  isLoading,
  pageSize: propPageSize = 10,
  page: propPage,
  onPageChange,
  pagination: propPagination,
}: PermissionMatrixProps) {
  const { t } = useTranslation();
  const [internalPage, setInternalPage] = useState(1);
  const [internalPageSize, setInternalPageSize] = useState(propPageSize);

  const isControlled = propPage !== undefined;
  const currentPage = isControlled ? propPage : internalPage;
  const pageSize = internalPageSize;

  const totalItems = propPagination?.totalItems ?? permissions.length;
  const totalPages = propPagination?.totalPages ?? Math.max(1, Math.ceil(totalItems / pageSize));

  const handlePageChange = (newPage: number | ((prev: number) => number)) => {
    const nextVal = typeof newPage === "function" ? newPage(currentPage) : newPage;
    if (onPageChange) {
      onPageChange(nextVal);
    }
    if (!isControlled) {
      setInternalPage(nextVal);
    }
  };

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      handlePageChange(totalPages);
    }
  }, [totalPages, currentPage]);

  const displayedPermissions = useMemo(() => {
    if (propPagination) {
      return permissions;
    }
    const start = (currentPage - 1) * pageSize;
    return permissions.slice(start, start + pageSize);
  }, [permissions, currentPage, pageSize, propPagination]);

  const paginationData: PaginationData = propPagination ?? {
    page: currentPage,
    totalPages,
    totalItems,
    limit: pageSize,
    hasNextPage: currentPage < totalPages,
  };

  const getRoleDisplayName = (role: Role) => {
    return (
      role.roleTranslations?.find((t) => t.locale === "en" || t.lang === "en")?.name ||
      role.roleTranslations?.[0]?.name ||
      role.slug ||
      "Role"
    );
  };

  const hasPermission = (role: Role, perm: Permission) => {
    return (
      role.rolePermissions?.some(
        (rp) =>
          rp.permission?.id === perm.id ||
          rp.permission?.code === perm.code
      ) ?? false
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm mt-6 border border-gray-100 mb-8 h-auto">
      <div className="p-6 pb-4 flex items-center justify-between">
        <div>
          <h3 className="text-md font-semibold text-gray-800">{t("roles.permissionMatrix")}</h3>
          <p className="text-xs text-gray-400">{t("roles.matrixOverview")}</p>
        </div>
        {permissions.length > 0 && (
          <span className="text-xs font-semibold px-2.5 py-1 bg-[#f4f7fa] text-primary rounded-full border border-gray-200">
            {t("roles.permissionsCount", { count: totalItems })}
          </span>
        )}
      </div>

      <div className="overflow-x-auto w-full">
        <table className="w-full text-start border-collapse min-w-175 table-auto">
          <thead>
            <tr className="border-b border-gray-100 bg-[#f8fafc]">
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider sticky start-0 bg-[#f8fafc] z-10 shadow-[1px_0_0_0_#f3f4f6]">
                {t("roles.permission")}
              </th>
              {roles.map((role) => (
                <th
                  key={role.id}
                  className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-center"
                >
                  <div className="flex flex-col items-center gap-1">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: role.color || "#163f5f" }}
                    />
                    <span>{getRoleDisplayName(role)}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {isLoading ? (
              <tr>
                <td colSpan={roles.length + 1} className="px-6 py-8 text-center text-xs text-gray-400">
                  {t("common.loading")}
                </td>
              </tr>
            ) : permissions.length === 0 ? (
              <tr>
                <td colSpan={roles.length + 1} className="px-6 py-8 text-center text-xs text-gray-400">
                  {t("common.noData")}
                </td>
              </tr>
            ) : (
              displayedPermissions.map((perm) => (
                <tr key={perm.id} className="group hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3.5 text-xs font-medium text-gray-700 sticky start-0 bg-white group-hover:bg-gray-50 z-10 shadow-[1px_0_0_0_#f3f4f6]">
                    <div>
                      <p className="font-semibold text-gray-800">{perm.name}</p>
                      <span className="text-[11px] text-gray-400 font-mono">{perm.code}</span>
                    </div>
                  </td>
                  {roles.map((role) => {
                    const granted = hasPermission(role, perm);
                    return (
                      <td key={role.id} className="px-6 py-3.5 text-center">
                        <div className="flex justify-center">
                          {granted ? (
                            <CheckCircle className="size-4.5 text-emerald-500" strokeWidth={2} />
                          ) : (
                            <XCircle className="size-4.5 text-gray-200" strokeWidth={1.5} />
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!isLoading && totalItems > 0 && (
        <div className="px-6 py-3.5 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#fbfcfd] rounded-b-2xl">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-medium">{t("common.showing")}</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setInternalPageSize(Number(e.target.value));
                handlePageChange(1);
              }}
              className="text-xs border border-gray-200 rounded-lg px-2.5 py-1 text-gray-700 bg-white focus:outline-none focus:border-primary cursor-pointer hover:border-gray-300 transition-colors shadow-2xs"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>

          <Pagination
            pagination={paginationData}
            page={currentPage}
            setPage={handlePageChange}
            itemName={t("roles.permission")}
            className="w-auto mt-0"
          />
        </div>
      )}
    </div>
  );
}



