import { Icon } from "./Icon";

/** Native <details> accordion: works without JS, keyboard and screen readers included. */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q} className="rv">
          <summary>
            {f.q}
            <Icon name="plus" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
