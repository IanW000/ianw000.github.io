export default function Chevron({ previous = false }: { previous?: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d={previous ? 'M17 1 6 13l11 12' : 'M9 1l11 12L9 25'} />
    </svg>
  );
}
