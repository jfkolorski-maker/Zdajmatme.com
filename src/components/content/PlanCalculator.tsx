"use client";

import { useEffect, useState } from "react";
import { EXAMS, PRICES, type ExamId } from "@/config/brand";
import { daysUntil } from "@/data/site";
import { track } from "@/lib/ads/track";

type Goal = "current" | ExamId;
/** Polish plural: 4 lekcje, 8 lekcji. */
const lessonWord = (n: number) => (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "lekcje" : n === 1 ? "lekcja" : "lekcji");
const GOALS: { id: Goal; label: string }[] = [
  { id: "current", label: "Szkoła, liceum, technikum" },
  { id: "e8", label: "Egzamin 8-klasisty" },
  { id: "maturaBasic", label: "Matura podstawowa" },
  { id: "maturaExtended", label: "Matura rozszerzona" },
];

/**
 * Transparent cost illustration (brief §36): lessons × the current price. Not a new price list.
 * Weeks to the exam are counted in the browser (no stale numbers in the static HTML).
 */
export function PlanCalculator({ initialGoal = "current", placement }: { initialGoal?: Goal; placement: string }) {
  const [goal, setGoal] = useState<Goal>(initialGoal);
  const [perWeek, setPerWeek] = useState<1 | 2>(1);
  const [ext, setExt] = useState(initialGoal === "maturaExtended");
  const [days, setDays] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the date is known only in the browser
    setDays(goal === "current" ? null : daysUntil(EXAMS[goal].date));
  }, [goal]);

  const touch = () => {
    if (!touched) track({ name: "calculator_use", placement });
    setTouched(true);
  };
  const price = goal === "maturaExtended" || ext ? PRICES.extended : PRICES.basic;
  const n = 4 * perWeek;
  const monthly = price * n;
  const pack = price === PRICES.extended ? PRICES.pack10.extended : PRICES.pack10.basic;
  const weeks = days === null ? null : Math.floor(days / 7);
  const lessons = weeks === null ? null : weeks * perWeek;

  return (
    <div className="calc">
      <div>
        <p className="calc__q" id="calc-goal">Cel</p>
        <div className="seg" role="group" aria-labelledby="calc-goal">
          {GOALS.map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={goal === g.id}
              onClick={() => {
                touch();
                setGoal(g.id);
                if (g.id === "maturaExtended") setExt(true);
                if (g.id === "e8" || g.id === "maturaBasic") setExt(false);
              }}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="calc__q" id="calc-week">Lekcje w tygodniu</p>
        <div className="seg" role="group" aria-labelledby="calc-week">
          {([1, 2] as const).map((n) => (
            <button key={n} type="button" aria-pressed={perWeek === n} onClick={() => (touch(), setPerWeek(n))}>
              {n} × 60 min
            </button>
          ))}
        </div>
      </div>
      {goal === "current" ? (
        <div>
          <p className="calc__q" id="calc-lvl">Poziom</p>
          <div className="seg" role="group" aria-labelledby="calc-lvl">
            <button type="button" aria-pressed={!ext} onClick={() => (touch(), setExt(false))}>
              Podstawowy · {PRICES.basic} zł
            </button>
            <button type="button" aria-pressed={ext} onClick={() => (touch(), setExt(true))}>
              Rozszerzony · {PRICES.extended} zł
            </button>
          </div>
          <p className="calc__hint">Nauka na bieżąco w ciągu roku. Rozszerzony = liceum lub technikum z rozszerzoną matematyką.</p>
        </div>
      ) : null}
      <div className="calc__sum" aria-live="polite">
        <p className="calc__eq">
          {n} {lessonWord(n)} × {price} zł = <b>{monthly.toLocaleString("pl-PL")} zł</b>
        </p>
        <small>miesięcznie przy {perWeek} {perWeek === 1 ? "lekcji" : "lekcjach"} w tygodniu (4 tygodnie)</small>
      </div>
      <div className="calc__res">
        {goal === "current" ? (
          <>
            <div>
              <b>{pack} zł</b>
              <small>pakiet 10 lekcji ({(pack / 10).toLocaleString("pl-PL", { maximumFractionDigits: 2, minimumFractionDigits: pack % 10 ? 2 : 0 })} zł za lekcję)</small>
            </div>
            <div>
              <b>0 zł</b>
              <small>bez wpisowego, rozmowa 15 min gratis</small>
            </div>
          </>
        ) : (
          <>
            <div>
              <b>{weeks === null ? EXAMS[goal].human : `${weeks} tyg.`}</b>
              <small>do egzaminu ({EXAMS[goal].human})</small>
            </div>
            <div>
              <b>{lessons === null ? "…" : `ok. ${lessons}`}</b>
              <small>lekcji do egzaminu w tym rytmie</small>
            </div>
          </>
        )}
      </div>
      <p className="calc__fine">
        To ilustracja kosztu, nie osobny cennik: liczba lekcji × aktualna cena za 60 minut. Lekcje indywidualne rozliczamy po każdym miesiącu za odbyte zajęcia. Rytm lekcji ustalamy razem na bezpłatnej rozmowie.
      </p>
    </div>
  );
}
