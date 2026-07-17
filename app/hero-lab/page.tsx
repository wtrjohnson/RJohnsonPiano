import { HeroLab } from "@/components/hero-lab/hero-lab";
import { notFound } from "next/navigation";

export const metadata = {
  title: "Hero Lab | Piano Studio"
};

export default function HeroLabPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <HeroLab />;
}
