import type { Metadata } from "next";
import GlezolStore from "@/components/GlezolStore";

export const metadata: Metadata = {
  title: "Glezol Store | Household & Industrial Detergents — Samson Holdings",
  description:
    "Shop Glezol liquid laundry detergents, dishwash gels, floor disinfectants, and 20L commercial cleaning packs from Samson Holdings (Pvt) Ltd., Mawanella, Sri Lanka. Order instantly via WhatsApp.",
};

export default function GlezolPage() {
  return <GlezolStore />;
}
