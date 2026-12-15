import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    // 'w-full mt-auto shrink-0' footer ko hamesha base bottom line par bound rakhega
    <footer className="z-50 flex min-h-14 w-full shrink-0 flex-wrap items-center justify-center gap-x-2 gap-y-1 border-t border-flour/10 bg-char-deep px-3 py-2 sm:gap-3 sm:px-4">
      <Link href="/" className="flex items-center gap-2">
        <span className="stamp flex h-7 w-7 items-center justify-center text-[10px] font-display text-tomato">
          PV
        </span>
        <span className="font-display text-base tracking-wide text-flour">
          PIZAVIZA
        </span>
      </Link>
      <span className="hidden text-xs text-flour-dim sm:inline">
        |
      </span>
      <span className="text-[11px] text-flour-dim sm:text-xs">
        Wood-fired in spirit
      </span>
    </footer>
  );
};

export default Footer;