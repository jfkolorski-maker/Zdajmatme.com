"use client";

import Link from "next/link";
import { track } from "@/lib/ads/track";

/** Internal call to action (usually "#zapis"), tracked as cta_click with its placement. */
export function CtaLink({ href, placement, label, className, children, onClick: after }: { href: string; placement: string; label: string; className?: string; children: React.ReactNode; onClick?: () => void }) {
  const onClick = () => {
    track({ name: "cta_click", placement, label });
    after?.();
  };
  if (href.startsWith("#"))
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
