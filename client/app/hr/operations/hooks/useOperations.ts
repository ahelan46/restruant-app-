import { useState, useEffect } from "react";
import { fetchOperationsData, OperationsData } from "../services/operationsApi";

export const useOperations = () => {
  const [data, setData] = useState<OperationsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      const response = await fetchOperationsData();
      setData(response);
      setError(null);
    } catch (err: any) {
      console.error("Failed to load operations data:", err);
      setError("Failed to load operations data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // Poll every 15 seconds to keep the dashboard live
    const interval = setInterval(loadData, 15000);
    return () => clearInterval(interval);
  }, []);

  return { data, loading, error, refetch: loadData };
};
