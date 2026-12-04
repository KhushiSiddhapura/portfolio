import { useQuery } from "@tanstack/react-query";
import homeApi from "../api/homeApi";

export const useHome = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["homeData"],
    queryFn: async () => {
      const [profile, featuredProjects, skillsRes] = await Promise.all([
        homeApi.getProfile().catch(() => null),
        homeApi.getFeaturedProjects().catch(() => []),
        homeApi.getSkills().catch(() => ({ grouped: [] })),
      ]);

      return {
        profile,
        featuredProjects: featuredProjects || [],
        skillsGrouped: skillsRes?.grouped || [],
      };
    },
  });

  return {
    profile: data?.profile || null,
    featuredProjects: data?.featuredProjects || [],
    skillsGrouped: data?.skillsGrouped || [],
    loading: isLoading,
  };
};

export default useHome;
