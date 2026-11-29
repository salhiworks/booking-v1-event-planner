import { useEffect, useState } from "react";
import { isMissingTableError, supabase } from "../lib/supabase";
import type { BusinessSettings } from "../types";

export const useBusinessSettings = () => {
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  // The settings table doesn't exist: a fresh database without the setup SQL.
  const [missingTable, setMissingTable] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const fetchSettings = async () => {
      setFailed(false);
      setMissingTable(false);
      try {
        const { data, error } = await supabase
          .from("business_settings")
          .select("*")
          .limit(1)
          .maybeSingle();
        if (error) throw error;
        if (!cancelled) setSettings(data ?? null);
      } catch (e) {
        if (!cancelled) {
          setSettings(null);
          setFailed(true);
          setMissingTable(isMissingTableError(e));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchSettings();
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const reload = () => setAttempt((n) => n + 1);

  return { settings, loading, failed, missingTable, reload };
};
