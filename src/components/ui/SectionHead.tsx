export function SectionHead({ kicker, title, lead, id, center = false }: { kicker?: string; title: React.ReactNode; lead?: React.ReactNode; id?: string; center?: boolean }) {
  return (
    <header className={`sec-head rv${center ? " sec-head--center" : ""}`}>
      {kicker ? <span className="kicker">{kicker}</span> : null}
      <h2 className="h2" id={id}>
        {title}
      </h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </header>
  );
}
