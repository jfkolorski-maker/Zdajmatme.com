import Link from "next/link";

/** Visible breadcrumbs (the JSON-LD version comes from breadcrumbLd). */
export function Breadcrumbs({ items }: { items: { href?: string; name: string }[] }) {
  return (
    <nav className="crumbs shell" aria-label="Ścieżka">
      <ol>
        <li>
          <Link href="/">Strona główna</Link>
        </li>
        {items.map((i) => (
          <li key={i.name}>{i.href ? <Link href={i.href}>{i.name}</Link> : <span aria-current="page">{i.name}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}
