import React from "react";
import type { Metadata } from "next";
import { ShippingPolicyClient } from "@/components/PolicyPagesClient";

export const metadata: Metadata = {
  title: "Pre-Order & DDP Shipping Policy",
  description:
    "Transparent Founding Batch made-to-order production lead times and Delivered Duty Paid (DDP) shipping coverage across the US, UK (£134 duty-free), Australia, and European Union.",
};

export default function ShippingPolicyPage() {
  return <ShippingPolicyClient />;
}
