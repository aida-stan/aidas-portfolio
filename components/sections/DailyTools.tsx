import { ToolsLogoCarousel } from "@/components/ui/ToolsLogoCarousel";

export function DailyTools() {
  return (
    <section className="section-noise relative bg-gray-1000 py-10 pb-12">
      <div className="relative z-10 mx-auto w-full max-w-xl px-5 lg:max-w-6xl lg:px-10">
        <h2 className="text-center text-2xl font-bold text-gray-50">
          Tools I use on a daily basis
        </h2>
      </div>

      <div className="relative z-10 pt-8">
        <ToolsLogoCarousel />
      </div>
    </section>
  );
}
