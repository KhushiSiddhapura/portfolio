import { useQuery } from "@tanstack/react-query";
import achievementsApi from "../api/achievementsApi";

export const useAchievements = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["achievementsData"],
    queryFn: async () => {
      const items = await achievementsApi.getAchievements();
      return items || [];
    },
  });

  return {
    achievements: data || [],
    loading: isLoading,
  };
};

export default useAchievements;
