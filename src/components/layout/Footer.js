import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    // 'w-full mt-auto shrink-0' footer ko hamesha base bottom line par bound rakhega
    <footer className="w-full bg-char-deep border-t border-flour/10 h-[7vh] px-4 flex items-center justify-center gap-3  shrink-0 z-50">
      <Link href="/" className="flex items-center gap-2">
        <span className="stamp w-7 h-7 text-tomato text-[10px] font-display flex items-center justify-center">
          PV
        </span>
        <span className="font-display text-base tracking-wide text-flour">
          PIZAVIZA
        </span>
      </Link>
      <span className="text-xs text-flour-dim hidden sm:inline">
        |
      </span>
      <span className="text-xs text-flour-dim">
        Wood-fired in spirit
      </span>
    </footer>
  );
};

export default Footer;