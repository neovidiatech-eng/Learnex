import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createRole, deleteRole, getPermissions, getRoles, getRoleById, updateRole } from "../services/rolesServices"
import type { CreateRolePayload, UpdateRolePayload } from "../../../types/role"

export const useRoles = (page: number, limit: number) => {
    return useQuery({
        queryKey: ["roles", page, limit],
        queryFn: () => getRoles(page, limit)
    })
}

export const useRoleById = (roleId?: string, enabled: boolean = true) => {
    return useQuery({
        queryKey: ["role", roleId],
        queryFn: () => getRoleById(roleId!),
        enabled: Boolean(roleId) && enabled,
    });
};

export const usePermissions = (page?: number, limit?: number) => {
    return useQuery({
        queryKey : ["permissions", page, limit],
        queryFn : () => getPermissions(page, limit)
    })
}

export const useCreateRole = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreateRolePayload) => createRole(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["roles"] });
        }
    });
};

export const useUpdateRole = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: {id:string, data:UpdateRolePayload}) => updateRole(payload.id, payload.data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["roles"] });
        }
    });
};

export const useDeleteRole = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (roleId: string) => deleteRole(roleId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["roles"] });
        }
    });
};

