import { useState, useEffect, useCallback } from "react";
import dashboardApi from "../api/dashboardApi";
import { initialDashboardState } from "../state/dashboardState";

export const useDashboard = () => {
  const [data, setData] = useState(initialDashboardState);

  const fetchStats = useCallback(async () => {
    setData((prev) => ({ ...prev, loading: true }));
    try {
      const stats = await dashboardApi.getStats();
      setData({
        counts: stats.counts || initialDashboardState.counts,
        recentProjects: stats.recentProjects || [],
        recentMessages: stats.recentMessages || [],
        loading: false,
      });
    } catch {
      setData((prev) => ({ ...prev, loading: false }));
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return data;
};

export default useDashboard;
