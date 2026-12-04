import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";
import adminSettingsApi from "../api/adminSettingsApi";
import { initialSettingsState } from "../state/adminSettingsState";

export const useAdminSettings = () => {
  const [settings, setSettings] = useState(initialSettingsState);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      const res = await adminSettingsApi.getSettings();
      if (res?.data) {
        setSettings({
          ...initialSettingsState,
          ...res.data,
          socialLinks: {
            ...initialSettingsState.socialLinks,
            ...(res.data.socialLinks || {}),
          },
        });
      }
    } catch {
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const updateField = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const updateSocialLink = (network, value) => {
    setSettings((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [network]: value,
      },
    }));
  };

  const saveSettings = async (e) => {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      await adminSettingsApi.updateSettings(settings);
      toast.success("Website settings updated successfully");
    } catch {
      toast.error("Failed to update website settings");
    } finally {
      setSaving(false);
    }
  };

  return {
    settings,
    loading,
    saving,
    updateField,
    updateSocialLink,
    saveSettings,
  };
};

export default useAdminSettings;
