"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { track } from "@/lib/ads/track";

/** Internal call to action (usually "#zapis"), tracked as cta_click with its placement. */
export function CtaLink({ href, placement, label, className, children, onClick: after }: { href: string; placement: string; label: string; className?: string; children: React.ReactNode; onClick?: () => void }) {
  const router = useRouter();
  const onClick = () => {
    track({ name: "cta_click", placement, label });
    after?.();
  };
  if (href.startsWith("#"))
    return (
      <a
        href={href}
        className={className}
        onClick={(e) => {
          onClick();
          // Pages without a form (regulamin, polityka, 404): "#zapis" would do nothing, so go to the contact form.
          if (!document.getElementById(href.slice(1))) {
            e.preventDefault();
            router.push(`/kontakt${href}`);
          }
        }}
      >
        {children}
      </a>
    );
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
