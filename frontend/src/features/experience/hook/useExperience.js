import { useQuery } from "@tanstack/react-query";
import experienceApi from "../api/experienceApi";

export const useExperience = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["experienceData"],
    queryFn: async () => {
      const items = await experienceApi.getExperience();
      return items || [];
    },
  });

  return {
    experience: data || [],
    loading: isLoading,
  };
};

export default useExperience;
