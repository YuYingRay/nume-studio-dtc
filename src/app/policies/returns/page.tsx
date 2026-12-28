import React from "react";
import type { Metadata } from "next";
import { ReturnsPolicyClient } from "@/components/PolicyPagesClient";

export const metadata: Metadata = {
  title: "Returns & Exchanges Policy",
  description:
    "14-day unworn indoor carpet try-on returns, 100% free EU/US size exchanges via local hubs in the US, UK, AU, and EU, and Studio Pre-Patina Archive final sale terms.",
};

export default function ReturnsPolicyPage() {
  return <ReturnsPolicyClient />;
}
