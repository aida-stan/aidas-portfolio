import type { Metadata } from "next";
import { NotFound } from "@/components/sections/NotFound";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFoundPage() {
  return (
    <main className="flex flex-1 flex-col">
      <NotFound />
    </main>
  );
}
