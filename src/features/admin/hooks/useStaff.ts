import { useQuery } from "@tanstack/react-query";
import { getAllStaff } from "../services/staffServices";
import type { StaffListResponse } from "../../../types/staff";

export const useStaff = () => {
    return useQuery<StaffListResponse>({
        queryKey: ["staff"],
        queryFn: () => getAllStaff(),
    });
};
