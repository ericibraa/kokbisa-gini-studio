import React from "react";
import { ThumbnailFrame } from "../../shared/components/ThumbnailFrame";

export const Ep01Thumbnail: React.FC = () => {
  return (
    <ThumbnailFrame
      bgImage="branding/ep01-kue-putu-bg.jpg"
      badgeText="KOK BISA?"
      titleLine1="RAHASIA BUNYI"
      titleLine2="KUE PUTU!"
      subPillText="Cuma 4 Bahan • Kukus 2 Menit"
      handle="@kokbisa.gini"
    />
  );
};
