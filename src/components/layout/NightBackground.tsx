const SPARKS = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 61 + 7) % 100}%`,
  animationDelay: `${-(i % 9) * 0.45}s`,
  animationDuration: `${2 + (i % 5) * 0.6}s`,
}));

export function NightBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="aurora aurora-blue" />
      <div className="aurora aurora-violet" />
      <div className="aurora aurora-pink" />
      {SPARKS.map((style, i) => (
        <span key={i} className="spark" style={style} />
      ))}
      <div className="spotlight" />
    </div>
  );
}
