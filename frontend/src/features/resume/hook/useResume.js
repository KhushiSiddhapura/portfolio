import { useQuery } from "@tanstack/react-query";
import resumeApi from "../api/resumeApi";

export const useResume = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["resumeData"],
    queryFn: async () => {
      const [profile, resumeInfo, experience, skills, projects, achievements] =
        await Promise.all([
          resumeApi.getProfile().catch(() => null),
          resumeApi.getResume().catch(() => null),
          resumeApi.getExperience().catch(() => []),
          resumeApi.getSkills().catch(() => []),
          resumeApi.getProjects().catch(() => []),
          resumeApi.getAchievements().catch(() => []),
        ]);

      return {
        profile,
        resumeInfo,
        experience: Array.isArray(experience) ? experience : [],
        skills: Array.isArray(skills) ? skills : [],
        projects: Array.isArray(projects) ? projects : [],
        achievements: Array.isArray(achievements) ? achievements : [],
      };
    },
  });

  const downloadOrPrint = () => {
    if (data?.resumeInfo?.resumeUrl) {
      window.open(data.resumeInfo.resumeUrl, "_blank");
    } else {
      window.print();
    }
  };

  return {
    profile: data?.profile || null,
    experience: data?.experience || [],
    skills: data?.skills || [],
    projects: data?.projects || [],
    achievements: data?.achievements || [],
    loading: isLoading,
    downloadOrPrint,
  };
};

export default useResume;
