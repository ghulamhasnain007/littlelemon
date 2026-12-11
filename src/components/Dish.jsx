// Small inline SVG illustrations so the app has no external image dependencies.
export default function Dish({ type = 'salad', title }) {
  const plate = (
    <>
      <circle cx="100" cy="100" r="86" fill="#fff" />
      <circle cx="100" cy="100" r="86" fill="none" stroke="#EDEFEE" strokeWidth="6" />
      <circle cx="100" cy="100" r="64" fill="none" stroke="#EDEFEE" strokeWidth="2" />
    </>
  );
  let food;
  if (type === 'bruschetta') {
    food = (
      <>
        {[[70, 78, -12], [118, 70, 10], [92, 122, 4]].map(([x, y, r], i) => (
          <g key={i} transform={`rotate(${r} ${x} ${y})`}>
            <rect x={x - 28} y={y - 22} width="56" height="44" rx="12" fill="#EE9972" />
            <rect x={x - 22} y={y - 16} width="44" height="32" rx="9" fill="#FBDABB" />
            <circle cx={x - 8} cy={y - 4} r="7" fill="#c8452f" />
            <circle cx={x + 8} cy={y + 5} r="6" fill="#d85a41" />
            <path d={`M${x - 2} ${y + 8}q8 -8 16 -2`} stroke="#495E57" strokeWidth="3" fill="none" />
          </g>
        ))}
      </>
    );
  } else if (type === 'dessert') {
    food = (
      <>
        <circle cx="100" cy="100" r="44" fill="#F4CE14" />
        <circle cx="100" cy="100" r="36" fill="#fbe66a" />
        {[0, 45, 90, 135].map((a) => (
          <line key={a} x1="100" y1="64" x2="100" y2="136" stroke="#F4CE14" strokeWidth="3" transform={`rotate(${a} 100 100)`} />
        ))}
        <path d="M128 60c8-12 22-14 28-10-2 12-16 18-28 10z" fill="#495E57" />
      </>
    );
  } else {
    food = (
      <>
        {[[78, 82], [116, 76], [96, 112], [128, 112], [70, 118]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="26" ry="16" fill={i % 2 ? '#6f9a52' : '#8cb369'} transform={`rotate(${i * 38} ${x} ${y})`} />
        ))}
        <circle cx="98" cy="92" r="9" fill="#c8452f" />
        <circle cx="122" cy="98" r="8" fill="#d85a41" />
        <circle cx="80" cy="104" r="7" fill="#3b3b3b" />
        <circle cx="110" cy="124" r="7" fill="#3b3b3b" />
        <rect x="124" y="78" width="16" height="12" rx="3" fill="#f6f3e8" />
      </>
    );
  }
  return (
    <svg viewBox="0 0 200 200" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} className="dish">
      {plate}
      {food}
    </svg>
  );
}
