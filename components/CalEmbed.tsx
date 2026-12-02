"use client";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { site } from "@/data/site";

const calLink: string = site.cal ?? "shahzeb149/intro";

export default function CalEmbed() {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        styles: { branding: { brandColor: "#2563eb" } },
        layout: "month_view",
        hideEventTypeDetails: true,
      });
    })();
  }, []);

  return (
    <div className="h-[640px] overflow-auto rounded-2xl border border-line bg-white">
      <Cal
        calLink={calLink}
        style={{ width: "100%", height: "100%" }}
        config={{ layout: "month_view", theme: "light" }}
      />
    </div>
  );
}
