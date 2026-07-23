import { ExpertiseCarousel } from "@/components/ui/ExpertiseCarousel";

export function AreasOfExpertise() {
  return (
    <section className="relative w-full overflow-hidden bg-transparent">
      <div className="container mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 relative z-10">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[1px] bg-white/50" />
              <span className="text-white/80 text-xs font-bold uppercase tracking-[0.3em]">
                Specializations
              </span>
            </div>
            <h2 className="text-white font-black text-4xl md:text-5xl tracking-tighter">
              Areas of Expertise
            </h2>
          </div>
        </div>
      </div>

      {/* The 3D Carousel spans full width, pulled up to reduce empty space */}
      <div className="-mt-20 md:-mt-32">
        <ExpertiseCarousel />
      </div>
    </section>
  );
}
