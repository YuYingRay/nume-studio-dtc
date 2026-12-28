import React from "react";
import type { Metadata } from "next";
import { WholesaleClient } from "@/components/WholesaleClient";

export const metadata: Metadata = {
  title: "Boutique Wholesale & Stockist Starter Pack ($88/Pair DDP)",
  description:
    "Partner with NUME STUDIO via our 12–15 Pairs Boutique Starter Pack ($88/pair wholesale, DDP door-to-door air express included) for menswear, selvedge denim, and concept stores.",
};

export default function WholesalePage() {
  return <WholesaleClient />;
}
