/**
 * SVG-иконки планировок кухни (вид сверху) и логотип-марка.
 * Используют currentColor, поэтому корректно работают в любом состоянии.
 */

const WALL = { stroke: "currentColor", strokeWidth: 2, fill: "none", strokeLinecap: "round" };

function Counter({ x, y, w, h }) {
  return <rect x={x} y={y} width={w} height={h} rx={2.5} fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="2" />;
}

export function LayoutIcon({ type, className = "h-14 w-14" }) {
  return (
    <svg viewBox="0 0 56 48" className={className} role="img" aria-hidden="true" fill="none">
      {type === "straight" && (
        <>
          <Counter x={6} y={6} w={44} h={12} />
          <circle cx={20} cy={12} r={3.4} stroke="currentColor" strokeWidth="1.8" />
          <rect x={34} y={8.5} width={12} height={7} rx={1.6} stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 30h44M10 30v8M46 30v8" {...WALL} strokeOpacity="0.35" />
        </>
      )}

      {type === "corner" && (
        <>
          <Counter x={6} y={6} w={44} h={12} />
          <Counter x={38} y={18} w={12} h={24} />
          <circle cx={22} cy={12} r={3.4} stroke="currentColor" strokeWidth="1.8" />
          <rect x={41.5} y={24} width={5} height={5} rx={1.2} stroke="currentColor" strokeWidth="1.8" />
          <path d="M6 30h20M10 30v0" {...WALL} strokeOpacity="0.35" />
        </>
      )}

      {type === "u-shape" && (
        <>
          <Counter x={6} y={6} w={44} h={12} />
          <Counter x={6} y={18} w={12} h={24} />
          <Counter x={38} y={18} w={12} h={24} />
          <circle cx={22} cy={12} r={3.4} stroke="currentColor" strokeWidth="1.8" />
          <rect x={41.5} y={26} width={5} height={5} rx={1.2} stroke="currentColor" strokeWidth="1.8" />
        </>
      )}

      {type === "island" && (
        <>
          <Counter x={6} y={6} w={44} h={12} />
          <circle cx={18} cy={12} r={3.4} stroke="currentColor" strokeWidth="1.8" />
          <rect x={34} y={8.5} width={12} height={7} rx={1.6} stroke="currentColor" strokeWidth="1.8" />
          <Counter x={17} y={28} w={22} h={11} />
        </>
      )}
    </svg>
  );
}

export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect x="1" y="1" width="34" height="34" rx="9" fill="#23211E" />
      <path d="M12 10.5 8.5 25.5" stroke="#B86B43" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M20 10.5 16.5 25.5" stroke="#B86B43" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="23.5" y="14" width="4" height="8" rx="1.4" fill="#FAF8F5" />
    </svg>
  );
}
