import React from "react";
import Badge from "../elements/ui/Badge";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-white border-b border-Lightgray">
      <div className="
        max-w-full sm:max-w-3xl md:max-w-5xl lg:max-w-6xl
        mx-auto
        px-2 sm:px-4 md:px-6
        py-2 sm:py-3
        flex flex-raw             /* always row */
        items-center justify-center
        gap-2 sm:gap-3
      ">
        <Badge>Announcement</Badge>
        <p className="
          text-Neutral50 font-inter font-sms
          text-caption sm:text-b1 md:text-badge1
          text-left              
        ">
          We are happy to announce that we raised $2 Million in Seed Funding
        </p>
      </div>
    </div>
  );
}
