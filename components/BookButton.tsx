"use client";
import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { site } from "@/data/site";

export default function BookButton({
  className = "",
  children = "Book a call",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi();
      cal("ui", { layout: "month_view", hideEventTypeDetails: false });
    })();
  }, []);
  return (
    <button
      type="button"
      data-cal-link={site.cal}
      data-cal-config='{"layout":"month_view"}'
      className={className}
    >
      {children}
    </button>
  );
}
