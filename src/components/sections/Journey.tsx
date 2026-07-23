"use client";

import { portfolioData } from "@/data/portfolio";
import { JourneyPath } from "@/components/ui/JourneyPath";

export function Journey() {
  return (
    <div id="journey" className="w-full">
      <JourneyPath journey={portfolioData.journey} />
    </div>
  );
}
