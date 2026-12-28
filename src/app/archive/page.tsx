import React from "react";
import type { Metadata } from "next";
import { ArchiveClient } from "@/components/ArchiveClient";

export const metadata: Metadata = {
  title: "Lookbook Stories & Studio Pre-Patina Archive ($95)",
  description:
    "Field wear journals of NUME STUDIO vegetable-tanned leather sneakers alongside our Studio Pre-Patina Archive—gently tried-on studio pairs offered at $95 final sale.",
};

export default function ArchivePage() {
  return <ArchiveClient />;
}
