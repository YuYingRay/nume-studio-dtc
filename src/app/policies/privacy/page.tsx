import React from "react";
import type { Metadata } from "next";
import { PrivacyPolicyClient } from "@/components/PolicyPagesClient";

export const metadata: Metadata = {
  title: "Privacy Policy (GDPR & CCPA)",
  description:
    "NUME STUDIO data protection, Stripe PCI-DSS payment security, EU/UK GDPR rights, and California CCPA compliance disclosures.",
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
