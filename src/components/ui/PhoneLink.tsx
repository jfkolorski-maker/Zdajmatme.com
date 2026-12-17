"use client";

import { BRAND, telHref } from "@/config/brand";
import { track } from "@/lib/ads/track";

/** Every phone link on the site: tel:+48…, tracked as phone_click (a micro-conversion, never a sale). */
export function PhoneLink({ placement, className, children }: { placement: string; className?: string; children?: React.ReactNode }) {
  return (
    <a href={telHref()} className={className} onClick={() => track({ name: "phone_click", placement })}>
      {children ?? BRAND.phone}
    </a>
  );
}
