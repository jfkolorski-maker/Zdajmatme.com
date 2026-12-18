# CLAUDE.md – ZdajMatme.com

Strona korepetycji i kursów z matematyki online (ZDAJ TO sp. z o.o., założycielka Oliwia Siedlec). Odpowiadaj po polsku.

## Stack i komendy
- Next.js 16 (App Router, wszystkie strony SSG poza `/api/leads`), React 19, TypeScript, Tailwind 4, Motion, Zod.
- Sprawdzenia przed każdym commitem: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
- Hosting: Vercel (zespół `malowanie`, projekt `zdajmatme-com`), produkcja = `main`, domena `zdajmatme.com` (`www` → 308).

## Gdzie co jest
- Treści strony głównej: `src/data/content.ts`; quiz i terminy kursów: `src/data/quiz.ts`; dane firmy i kontakt: `src/config/brand.ts`.
- Podstrony: `src/app/<trasa>/page.tsx` + sekcje w `src/components/<obszar>/`.
- Metadane: `src/lib/seo.ts` (`pageMeta`), sitemap/robots: `src/app/sitemap.ts`, `src/app/robots.ts`, przekierowania starych `.php`: `next.config.ts`.
- Leady: `src/app/api/leads/route.ts` → `src/lib/lead/deliver.ts` → `LEAD_WEBHOOK_URL` (Google Apps Script → arkusz + e-mail).
- Analityka i zgody: `src/components/ads/AdsScripts.tsx` (GTM + Consent Mode v2, tryb zaawansowany), `src/lib/ads/track.ts` (zdarzenia `dataLayer`).
- Plan rozwoju i audyt: `docs/growth/`.
- Redesign 2027 (gałąź `redesign-2027`): `docs/2027/` – stan, zweryfikowane dane, decyzje. Podglądy (VERCEL_ENV≠production) są demo: noindex, bez tagów, formularz nic nie wysyła (`LEAD_DELIVERY=live` tylko do testu).

## Zasady pracy
- Przed pushem lub PR: pokaż zrzuty desktop + mobile i poczekaj na wyraźną zgodę Juliusza. Merge tylko po jego zgodzie.
- Nie zmieniaj cen, oferty, terminów ani nie dodawaj usług bez potwierdzenia właściciela. Nie wymyślaj opinii, wyników, dat ani liczby miejsc.
- Grafiki AI oznaczaj jako poglądowe. Żadnych danych osobowych w analityce. Sekretów nie wypisuj.
- Mobile-first: test na iPhone 13 i 320 px (brak poziomego przewijania).
- Z kontenera chmurowego zdajmatme.com bywa zablokowane – produkcję sprawdzaj przez Vercel (`web_fetch_vercel_url` na `zdajmatme-com.vercel.app`). Jeśli wygląda staro, porównaj SHA wdrożenia z `origin/main`.
