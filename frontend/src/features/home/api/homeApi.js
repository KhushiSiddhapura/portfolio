import axiosInstance from "../../../services/axiosInstance";

export const homeApi = {
  getProfile: async () => {
    const res = await axiosInstance.get("/profile");
    return res.data.data;
  },
  getFeaturedProjects: async () => {
    const res = await axiosInstance.get("/projects/featured");
    return res.data.data;
  },
  getSkills: async () => {
    const res = await axiosInstance.get("/skills");
    return res.data;
  },
};

export default homeApi;
