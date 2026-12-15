import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createStaff, exportStaff, getAllStaff, getStaffById, getStaffRoles, updateStaffStatus, updateStaff, deleteStaff } from "../services/staffServices";
import type { CreateStaffPayload, StaffListResponse, UpdateStaffPayload } from "../../../types/staff";

export const useStaff = (page: string, limit: string, search: string, status?: string, roleId?: string) => {
    return useQuery<StaffListResponse>({
        queryKey: ["staff", page, limit, search, status, roleId],
        queryFn: () => getAllStaff(page, limit, search, status, roleId),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    });
};

export const useStaffById = (staffId: string | undefined) => {
    return useQuery({
        queryKey: ["staff", staffId],
        queryFn: () => getStaffById(staffId!),
        enabled: !!staffId,
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    });
};

export const useStaffRoles = () => {
    return useQuery({
        queryKey: ["staffRoles"],
        queryFn: () => getStaffRoles(),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    });
};

export const useUpdateStaffStatus = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ staffId, status }: { staffId: string; status: string }) => updateStaffStatus(staffId, status),
        onSuccess: (res: any, variables) => {
            const newStatus = res?.data?.status ?? variables.status;
            queryClient.setQueriesData({ queryKey: ["staff"] }, (old: any) => {
                if (!old?.data?.staff) return old;
                return {
                    ...old,
                    data: {
                        ...old.data,
                        staff: old.data.staff.map((st: any) =>
                            st.id === variables.staffId
                                ? { ...st, status: newStatus, user: st.user ? { ...st.user, status: newStatus } : st.user }
                                : st
                        ),
                    },
                };
            });
            queryClient.invalidateQueries({ queryKey: ["staff"] });
        }
    });
};  

export const useUpdateStaff = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ staffId, data }: { staffId: string, data: UpdateStaffPayload }) => updateStaff(staffId, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["staff"] });
        }
    });
};  

export const useDeleteStaff = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ staffId }: { staffId: string }) => deleteStaff(staffId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["staff"] });
        }
    });
};  
export const useexportStaff = () => {
    return useMutation({
        mutationFn: () => exportStaff(),
    });
};

export const useCreateStaff = () =>{
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateStaffPayload) => createStaff(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
    }
  });

}
