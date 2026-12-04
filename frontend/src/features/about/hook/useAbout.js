import { useQuery } from "@tanstack/react-query";
import aboutApi from "../api/aboutApi";

export const useAbout = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["aboutData"],
    queryFn: async () => {
      const [profile, experience, achievements] = await Promise.all([
        aboutApi.getProfile().catch(() => null),
        aboutApi.getExperience().catch(() => []),
        aboutApi.getAchievements().catch(() => []),
      ]);

      return {
        profile,
        experience: experience || [],
        achievements: achievements || [],
      };
    },
  });

  return {
    profile: data?.profile || null,
    experience: data?.experience || [],
    achievements: data?.achievements || [],
    loading: isLoading,
  };
};

export default useAbout;
