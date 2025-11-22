import React from "react";

/*
  Badge Component
  ----------------
  - A reusable badge for labels (like "Announcement")
  - Takes props so you can re-use anywhere
*/

export default function Badge({ children }) {
  return (
    <span
      className="
        border 1px Bordergray
        text-xs               /* small font */
        bg-Bordergray          /* light gray background */
        text-Darkgray        /* medium gray text */
        px-3                  /* left-right padding */
        py-1                  /* top-bottom padding */
        rounded-full          /* pill shaped */
        font-medium           /* medium weight text */
      "
    style={{
    backgroundColor: "#F1F1F2",   // custom background
  }}
    >
      {children}
    </span>
  );
}
