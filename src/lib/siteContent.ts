import { useEffect, useState } from "react";
import { supabase } from "./supabase";
export function useSiteContent<T extends Record<string, any>>(
  section: string,
  fallback: T
): T {
  const [content, setContent] = useState<T>(fallback);
  useEffect(() => {
    let active = true;
    async function load() {
      const { data, error } = await supabase
        .from("company_info")
        .select("content")
        .eq("section", section)
        .limit(1)
        .maybeSingle();
      if (!error && active && data?.content) {
        setContent({
          ...fallback,
          ...(data.content as Partial<T>)
        });
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [section]);
  return content;
}
