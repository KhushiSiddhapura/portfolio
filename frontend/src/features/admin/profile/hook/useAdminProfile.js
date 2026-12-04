import { useState, useEffect, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import adminProfileApi from "../api/adminProfileApi";

export const useAdminProfile = () => {
  const queryClient = useQueryClient();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminProfileApi.getProfile();
      setProfile(data);
    } catch {
      toast.error("Failed to load profile details");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleSave = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setSaving(true);
    try {
      const updated = await adminProfileApi.updateProfile(profile);
      setProfile(updated);
      queryClient.invalidateQueries({ queryKey: ["homeData"] });
      queryClient.invalidateQueries({ queryKey: ["aboutData"] });
      queryClient.invalidateQueries({ queryKey: ["resumeData"] });
      toast.success("Profile information updated successfully");
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const addEducation = () => {
    setProfile((prev) => ({
      ...prev,
      education: [
        ...(prev.education || []),
        {
          degree: "",
          institution: "",
          duration: "",
          score: "",
          description: "",
        },
      ],
    }));
  };

  const updateEducation = (index, field, value) => {
    setProfile((prev) => ({
      ...prev,
      education: (prev.education || []).map((edu, i) =>
        i === index ? { ...edu, [field]: value } : edu,
      ),
    }));
  };

  const removeEducation = (index) => {
    setProfile((prev) => ({
      ...prev,
      education: (prev.education || []).filter((_, i) => i !== index),
    }));
  };

  return {
    profile,
    setProfile,
    loading,
    saving,
    handleSave,
    addEducation,
    updateEducation,
    removeEducation,
  };
};

export default useAdminProfile;
