import { useQuery } from "@tanstack/react-query"
import { getCourses } from "../services/coursesServices"

export const useCourses = (page: string, limit: string) => {
    return useQuery({
        queryKey: ["courses", page, limit],
        queryFn: () => getCourses(page, limit),
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    })
}