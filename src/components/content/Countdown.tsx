"use client";

import { useEffect, useState } from "react";
import { EXAMS, type ExamId } from "@/config/brand";
import { daysUntil } from "@/data/site";

/** Days to the official CKE date, computed in the browser. Without JS the date alone is shown. */
export function DaysTo({ exam }: { exam: ExamId }) {
  const [d, setD] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- today's date exists only in the browser
    setD(daysUntil(EXAMS[exam].date));
  }, [exam]);
  return d === null ? <>{EXAMS[exam].human}</> : <>{d} dni</>;
}

export function ExamCountdown({ main }: { main?: ExamId }) {
  const order: ExamId[] = ["maturaBasic", "maturaExtended", "e8"];
  return (
    <div className="cd">
      {order.map((id) => (
        <div key={id} className={`cd__item rv${id === main ? " is-main" : ""}`}>
          <p>
            <b>{EXAMS[id].short}</b>
            {EXAMS[id].human}, 9:00
          </p>
          <span className="cd__num">
            <DaysTo exam={id} />
          </span>
        </div>
      ))}
    </div>
  );
}
