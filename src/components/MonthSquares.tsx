/** Twelve squares for a year, drawn like the portrait: big where a month is written, a speck where it isn't. */
export function MonthSquares({ written }: { written: boolean[] }) {
  const count = written.filter(Boolean).length;
  return (
    <span className="squares" role="img" aria-label={`${count} of 12 months written`}>
      {written.map((isWritten, i) => (
        <span key={i} className={isWritten ? "is-written" : undefined} />
      ))}
    </span>
  );
}
