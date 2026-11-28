/**
 * YouDefine building blocks (from the SlideSpeak "Atlassian Style" motif): flat squares,
 * circles, half and quarter circles packed edge to edge. Decoration only — never put text on it.
 */
const BLUE = "#1463FF";
const ELECTRIC = "#0AA3FF";
const GOLD = "#FFC400";
const LIGHT = "#CFE1FD";
const NAVY = "#0A1B3A";

type Shape = "square" | "circle" | "quarter" | "half";

function cell(shape: Shape, x: number, y: number, fill: string, s: number) {
  const key = `${shape}-${x}-${y}`;
  if (shape === "square") return <rect key={key} x={x} y={y} width={s} height={s} fill={fill} />;
  if (shape === "circle") return <circle key={key} cx={x + s / 2} cy={y + s / 2} r={s / 2} fill={fill} />;
  if (shape === "quarter") return <path key={key} d={`M${x} ${y + s}V${y}A${s} ${s} 0 0 1 ${x + s} ${y + s}Z`} fill={fill} />;
  return <path key={key} d={`M${x} ${y + s}A${s / 2} ${s / 2} 0 0 1 ${x + s} ${y + s}Z`} fill={fill} />;
}

export function BrandBlocks({
  variant = "grid",
  onDark = false,
  className,
}: {
  variant?: "grid" | "cluster";
  onDark?: boolean;
  className?: string;
}) {
  const deep = onDark ? "#FFFFFF" : NAVY;
  if (variant === "cluster") {
    const s = 10;
    return (
      <svg viewBox="0 0 20 20" className={className} aria-hidden focusable="false">
        {cell("square", 0, 0, BLUE, s)}
        {cell("quarter", 10, 0, GOLD, s)}
        {cell("circle", 0, 10, ELECTRIC, s)}
        {cell("half", 10, 10, deep, s)}
      </svg>
    );
  }
  const s = 100;
  const layout: [Shape, string][] = [
    ["square", BLUE], ["quarter", GOLD], ["circle", ELECTRIC],
    ["half", deep], ["square", LIGHT], ["quarter", BLUE],
    ["circle", GOLD], ["square", deep], ["half", ELECTRIC],
  ];
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden focusable="false">
      {layout.map(([shape, fill], i) => cell(shape, (i % 3) * s, Math.floor(i / 3) * s, fill, s))}
    </svg>
  );
}
