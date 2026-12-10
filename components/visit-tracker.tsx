
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { createClient } from "../lib/supabase/client";

export default function VisitTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) {
      return;
    }

    let visitorId = localStorage.getItem("carlosdev_visitor_id");

    if (!visitorId) {
      visitorId = crypto.randomUUID();
      localStorage.setItem("carlosdev_visitor_id", visitorId);
    }

    const supabase = createClient();

    async function recordVisit() {
      const { error } = await supabase.from("site_visits").insert({
        visitor_id: visitorId,
        path: pathname,
      });

      if (error) {
        console.error("Visit tracking error:", error.message);
      }
    }

    void recordVisit();
  }, [pathname]);

  return null;
}
