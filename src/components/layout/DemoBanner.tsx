import { IS_PRODUCTION } from "@/config/brand";

/** Shown on every preview / local build (FORTUNAT W-07, S-01): this is a demo, the form sends nothing. */
export function DemoBanner() {
  if (IS_PRODUCTION) return null;
  return (
    <aside className="demo" aria-label="Informacja o wersji demonstracyjnej">
      Wersja demonstracyjna nowej strony ZdajMatme 2027. Formularz nic nie wysyła, strona nie jest indeksowana i nie mierzy ruchu.
    </aside>
  );
}
